import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";

import {
  AddOrderRequest,
  OrderItemRequest,
  orderService,
} from "@/services/order-service";
import { useAuthStore } from "@/store/auth";
import { useCartStore } from "@/store/carts";
import {
  CartItem,
  PaymentFormData,
  PaymentStatus,
  ShippingInfo,
} from "@/types/payment";
import { router } from "expo-router";
import { BillingAddressSection } from "./payment/billing-address-section";
import { ErrorModal } from "./payment/error-modal";
import { PaymentSection } from "./payment/payment-section";
import { styles } from "./payment/payment.styles";
import { ProcessingModal } from "./payment/processing-modal";
import { SuccessModal } from "./payment/success-modal";

// ✅ Исправленные JWT утилиты
export interface DecodedToken {
  id: string;
  email: string;
  role: string;
  iat: number;
  exp: number;
  iss: string;
  aud: string;
}

export const decodeJWT = (token: string): DecodedToken | null => {
  try {
    const cleanToken = token.replace("Bearer ", "");
    const payload = cleanToken.split(".")[1];
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(
      base64.length + ((4 - (base64.length % 4)) % 4),
      "="
    );
    const decoded = JSON.parse(atob(padded));
    return decoded;
  } catch (error) {
    console.error("Error decoding JWT:", error);
    return null;
  }
};

export const getUserIdFromToken = (token: string): number | null => {
  const decoded = decodeJWT(token);
  if (decoded && decoded.id) {
    return parseInt(decoded.id, 10);
  }
  return null;
};

export default function PaymentPage() {
  const navigation = useNavigation();
  const { items, clearCart } = useCartStore();
  const { accessToken, isAuthenticated } = useAuthStore();

  const [useAlternativeAddress, setUseAlternativeAddress] = useState(false);
  const [isFormComplete, setIsFormComplete] = useState(false);
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo | null>(null);
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>("idle");

  const [formData, setFormData] = useState<PaymentFormData>({
    name: "",
    email: "",
    country: "",
    addressLine1: "",
    addressLine2: "",
    citySuburb: "",
    zipPostcode: "",
    phone: "",
    cardNumber: "",
    expiryMonth: "",
    expiryYear: "",
    securityCode: "",
  });

  // Animation values
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Check authentication
  useEffect(() => {
    if (!isAuthenticated || !accessToken) {
      Alert.alert("Authentication Required", "Please login to continue", [
        { text: "OK", onPress: () => navigation.navigate("Login" as never) },
      ]);
      return;
    }
  }, [isAuthenticated, accessToken, navigation]);

  // Load shipping info
  useEffect(() => {
    const loadShippingInfo = async () => {
      try {
        const savedShippingInfo = await AsyncStorage.getItem("shippingInfo");
        if (savedShippingInfo) {
          const parsedInfo = JSON.parse(savedShippingInfo) as ShippingInfo;
          setShippingInfo(parsedInfo);

          if (!useAlternativeAddress) {
            setFormData((prev) => ({
              ...prev,
              name: `${parsedInfo.formData.firstName} ${parsedInfo.formData.lastName}`,
              email: parsedInfo.email,
              country: parsedInfo.formData.country,
              addressLine1: parsedInfo.formData.address,
              addressLine2: parsedInfo.formData.apartment,
              citySuburb: parsedInfo.formData.city,
              zipPostcode: parsedInfo.formData.postalCode,
              phone: parsedInfo.formData.phone,
            }));
          }
        }
      } catch (error) {
        console.error("Error loading shipping info:", error);
      }
    };

    loadShippingInfo();
  }, [useAlternativeAddress]);

  // Validate form
  useEffect(() => {
    const isCardComplete =
      formData.cardNumber.replace(/\s/g, "").length >= 16 &&
      formData.expiryMonth !== "" &&
      formData.expiryYear !== "" &&
      formData.securityCode.length === 3;

    setIsFormComplete(isCardComplete);
  }, [formData]);

  // Animate modal
  useEffect(() => {
    if (paymentStatus !== "idle") {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 8,
          tension: 40,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      scaleAnim.setValue(0);
      fadeAnim.setValue(0);
    }
  }, [paymentStatus]);

  const handleInputChange = (name: string, value: string) => {
    if (name === "securityCode") {
      const numericValue = value.replace(/\D/g, "");
      if (numericValue.length <= 3) {
        setFormData((prev) => ({ ...prev, [name]: numericValue }));
      }
      return;
    }

    if (name === "cardNumber") {
      const formattedValue = value
        .replace(/\s/g, "")
        .replace(/(\d{4})/g, "$1 ")
        .trim();
      if (formattedValue.length <= 19) {
        setFormData((prev) => ({ ...prev, [name]: formattedValue }));
      }
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    if (!accessToken) {
      Alert.alert("Authentication Required", "Please login to continue", [
        { text: "OK", onPress: () => navigation.navigate("Login" as never) },
      ]);
      return;
    }

    // ✅ Исправленный userId
    const userId = getUserIdFromToken(accessToken);
    if (!userId) {
      console.error("User ID not found in token");
      Alert.alert("Error", "User authentication failed");
      setPaymentStatus("error");
      return;
    }

    setPaymentStatus("processing");

    try {
      const savedShippingInfo = await AsyncStorage.getItem("shippingInfo");
      const savedShippingOption = await AsyncStorage.getItem(
        "selectedShipping"
      );

      if (!savedShippingInfo) {
        throw new Error("Shipping information not found");
      }

      const shippingInfo: ShippingInfo = JSON.parse(savedShippingInfo);
      const shippingOption = savedShippingOption
        ? JSON.parse(savedShippingOption)
        : null;

      // Calculate order totals
      const subtotal = items.reduce(
        (sum: number, item: CartItem) => sum + item.price * item.quantity,
        0
      );
      const tax = subtotal * 0.1;
      const shipping = shippingOption?.option?.price || 15;
      const total = subtotal + tax + shipping;

      const ordersNumber = Date.now();

      // ✅ Исправленные orderItems
      const orderItems: OrderItemRequest[] = items.map((item: CartItem) => {
        console.log("Processing cart item:", item);

        // Извлекаем productId из item.id
        let productId = item.id;

        // Если ID составной (например, "product-name-123-size-M"), извлекаем числовую часть
        const productIdMatch = item.id.match(/(\d+)/);
        if (productIdMatch) {
          productId = productIdMatch[1];
        }

        // Если у вас есть отдельное поле productId в данных продукта, используйте его
        // productId = (item as any).productId || productId;

        return {
          productId: productId,
          variantId: item.variantId,
          quantity: item.quantity,
          unitPrice: item.price,
          totalPrice: item.price * item.quantity,
          sizeName: item.size || undefined,
          colorName: item.color || undefined,
          colorHex: undefined,
        };
      });

      const orderData: AddOrderRequest = {
        userId: userId, // ✅ Теперь правильный userId
        ordersNumber: ordersNumber,
        totalAmount: subtotal,
        country: shippingInfo.formData.country,
        firstName: shippingInfo.formData.firstName,
        lastName: shippingInfo.formData.lastName,
        company: shippingInfo.formData.company || "",
        deliveryOption: shippingOption?.option?.type || "standard",
        address: shippingInfo.formData.address,
        appartment: shippingInfo.formData.apartment || "",
        postalCode: shippingInfo.formData.postalCode,
        city: shippingInfo.formData.city,
        phone: shippingInfo.formData.phone,
        taxAmout: tax,
        shippingAmount: shipping,
        discountAmount: 0,
        finalAmount: total,
        statusId: 1, // Pending status
        promoCode: "",
        orderItems: orderItems, // ✅ Теперь правильные productId
      };

      console.log("=== CREATING ORDER ===");
      console.log("User ID:", userId);
      console.log("Cart items:", items);
      console.log("Order items:", orderItems);
      console.log("Order data:", JSON.stringify(orderData, null, 2));

      // Send order to backend
      const order = await orderService.addOrder(orderData, accessToken);

      if (order.userId === 0) {
        throw new Error("Failed to create order");
      }

      // Clear cart and local storage
      clearCart();
      await AsyncStorage.multiRemove(["shippingInfo", "selectedShipping"]);

      setPaymentStatus("success");
    } catch (error) {
      console.error("Order creation failed:", error);
      setPaymentStatus("error");
    }
  };

  const handleAddressToggle = (useAlt: boolean) => {
    setUseAlternativeAddress(useAlt);

    if (!useAlt && shippingInfo) {
      setFormData((prev) => ({
        ...prev,
        name: `${shippingInfo.formData.firstName} ${shippingInfo.formData.lastName}`,
        email: shippingInfo.email,
        country: shippingInfo.formData.country,
        addressLine1: shippingInfo.formData.address,
        addressLine2: shippingInfo.formData.apartment,
        citySuburb: shippingInfo.formData.city,
        zipPostcode: shippingInfo.formData.postalCode,
        phone: shippingInfo.formData.phone,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        name: "",
        email: "",
        country: "",
        addressLine1: "",
        addressLine2: "",
        citySuburb: "",
        zipPostcode: "",
        phone: "",
      }));
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ProcessingModal
        visible={paymentStatus === "processing"}
        fadeAnim={fadeAnim}
        scaleAnim={scaleAnim}
      />

      <SuccessModal
        visible={paymentStatus === "success"}
        fadeAnim={fadeAnim}
        scaleAnim={scaleAnim}
        onClose={() => {
          setPaymentStatus("idle");
          router.navigate("/shop");
        }}
      />

      <ErrorModal
        visible={paymentStatus === "error"}
        fadeAnim={fadeAnim}
        scaleAnim={scaleAnim}
        onRetry={() => setPaymentStatus("idle")}
        onBack={() => {
          setPaymentStatus("idle");
          navigation.goBack();
        }}
      />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.logo}>shopco</Text>
          <View style={styles.breadcrumb}>
            <Text style={styles.breadcrumbText}>Cart / Info / Shipping / </Text>
            <Text style={[styles.breadcrumbText, styles.breadcrumbActive]}>
              Payment
            </Text>
          </View>
        </View>

        <View style={styles.content}>
          <BillingAddressSection
            useAlternativeAddress={useAlternativeAddress}
            formData={formData}
            shippingInfo={shippingInfo}
            onAddressToggle={handleAddressToggle}
            onInputChange={handleInputChange}
          />

          <PaymentSection
            formData={formData}
            isFormComplete={isFormComplete}
            onInputChange={handleInputChange}
            onSubmit={handleSubmit}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
