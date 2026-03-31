"use client";
import { useState, useEffect } from "react";
import { useCartStore } from "../../../store/carts";
import { CartItem } from "@/types/cart-item";
import { getUserIdFromToken } from "../../../utils/jwt";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../../../store/auth";
import {
  orderService,
  AddOrderRequest,
  OrderItemRequest,
} from "../../../services/order-service";

interface ShippingFormData {
  country: string;
  firstName: string;
  lastName: string;
  company: string;
  address: string;
  apartment: string;
  postalCode: string;
  city: string;
  phone: string;
}

interface ShippingInfo {
  email: string;
  formData: ShippingFormData;
  saveInfo: boolean;
}

export default function PaymentPage() {
  const [useAlternativeAddress, setUseAlternativeAddress] = useState(false);
  const [isFormComplete, setIsFormComplete] = useState(false);
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo | null>(null);
  const [paymentStatus, setPaymentStatus] = useState<
    "idle" | "processing" | "success" | "error"
  >("idle");
  const [formData, setFormData] = useState({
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

  const router = useRouter();
  const { accessToken, isAuthenticated } = useAuthStore();
  const { items, clearCart } = useCartStore();

  useEffect(() => {
    if (!isAuthenticated || !accessToken) {
      router.push("/auth/sign-in");
      return;
    }
  }, [isAuthenticated, accessToken, router]);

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

  useEffect(() => {
    const savedShippingInfo = localStorage.getItem("shippingInfo");
    if (savedShippingInfo) {
      try {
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
      } catch (error) {
        console.error("Error parsing shipping info:", error);
      }
    }
  }, [useAlternativeAddress]);

  useEffect(() => {
    const isCardComplete =
      formData.cardNumber.replace(/\s/g, "").length >= 16 &&
      formData.expiryMonth !== "" &&
      formData.expiryYear !== "" &&
      formData.securityCode.length === 3;

    setIsFormComplete(isCardComplete);
  }, [formData]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (name === "securityCode") {
      const numericValue = value.replace(/\D/g, "");
      if (numericValue.length <= 3) {
        setFormData((prev) => ({
          ...prev,
          [name]: numericValue,
        }));
      }
      return;
    }

    if (name === "cardNumber") {
      const formattedValue = value
        .replace(/\s/g, "")
        .replace(/(\d{4})/g, "$1 ")
        .trim();
      if (formattedValue.length <= 19) {
        setFormData((prev) => ({
          ...prev,
          [name]: formattedValue,
        }));
      }
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    if (!accessToken) {
      alert("Please login to continue");
      router.push("/auth/sign-in");
      return;
    }

    const userId = getUserIdFromToken(accessToken);
    if (!userId) {
      console.error("User ID not found in token");
      setPaymentStatus("error");
      return;
    }

    setPaymentStatus("processing");

    try {
      const savedShippingInfo = localStorage.getItem("shippingInfo");
      const cartItems = items;

      if (!savedShippingInfo) {
        throw new Error("Shipping information not found");
      }

      const shippingInfo: ShippingInfo = JSON.parse(savedShippingInfo);

      // Проверка данных корзины
      console.log("=== CART ITEMS VALIDATION ===");
      cartItems.forEach((item, index) => {
        console.log(`Cart Item ${index}:`, {
          id: item.id,
          idType: typeof item.id,
          variantId: item.variantId,
          variantIdType: typeof item.variantId,
          price: item.price,
          quantity: item.quantity,
        });
      });

      const subtotal = cartItems.reduce(
        (sum: number, item: CartItem) => sum + item.price * item.quantity,
        0
      );
      const tax = subtotal * 0.1;
      const shipping = 15;
      const total = subtotal + tax + shipping;

      const ordersNumber = Date.now();

      const orderItems: OrderItemRequest[] = cartItems.map((item: CartItem) => {
        const productId =
          typeof item.id === "number" ? item.id : item.id;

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
        userId: userId,
        ordersNumber: ordersNumber,
        totalAmount: subtotal,
        country: shippingInfo.formData.country,
        firstName: shippingInfo.formData.firstName,
        lastName: shippingInfo.formData.lastName,
        company: shippingInfo.formData.company || "",
        deliveryOption: "standard",
        address: shippingInfo.formData.address,
        appartment: shippingInfo.formData.apartment || "",
        postalCode: shippingInfo.formData.postalCode,
        city: shippingInfo.formData.city,
        phone: shippingInfo.formData.phone,
        taxAmout: tax,
        shippingAmount: shipping,
        discountAmount: 0,
        finalAmount: total,
        statusId: 1,
        promoCode: "",
        orderItems: orderItems,
      };

      console.log("=== FINAL ORDER DATA ===");
      console.log("Order data to send:", JSON.stringify(orderData, null, 2));

      const order = await orderService.addOrder(orderData, accessToken);

      if (order.userId === 0) {
        throw new Error("Failed to create order");
      }

      clearCart();
      localStorage.removeItem("shippingInfo");

      setPaymentStatus("success");
    } catch (error) {
      console.error("Order creation failed:", error);
      setPaymentStatus("error");
    }
  };

  const isAddressFieldDisabled = !useAlternativeAddress;

  const SuccessPayment = () => (
    <div className="fixed inset-0 bg-white flex items-center justify-center z-50 animate-fade-in">
      <div className="bg-white max-w-lg w-full p-1 text-center transform animate-scale-in">
        <div className="relative mb-6">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-lg">
            <div className="text-white text-3xl animate-bounce-in">✓</div>
          </div>
          <div className="absolute -inset-4 bg-gradient-to-r rounded-full blur-lg animate-pulse"></div>
        </div>

        <h2 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-green-700 bg-clip-text text-transparent mb-3">
          Payment Successful!
        </h2>

        <div className="space-y-3 mb-8">
          <p className="text-gray-700 text-lg leading-relaxed">
            Thank you for choosing{" "}
            <span className="font-semibold text-green-700">Shopco</span>! Your
            order will be processed based on your delivery request.
          </p>
          <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
            <p className="text-green-800 font-medium">
              Receipt sent to your email
            </p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-100">
          <p className="text-gray-700 mb-3 font-medium">
            Need help? Contact us:
          </p>
          <div className="space-y-2">
            <p className="text-gray-900 font-semibold flex items-center justify-center gap-2">
              +1929/460-3208
            </p>
            <p className="text-gray-900 font-semibold flex items-center justify-center gap-2">
              shopco@gmail.com
            </p>
          </div>
        </div>

        <button
          onClick={() => setPaymentStatus("idle")}
          className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:from-green-700 hover:to-green-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );

  const ErrorPayment = () => (
    <div className="fixed inset-0 bg-white backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white max-w-lg w-full p-8 transform animate-scale-in">
        <div className="text-center mb-8">
          <div className="relative mb-6">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-lg">
              <div className="text-white text-3xl animate-shake">✗</div>
            </div>
            <div className="absolute -inset-4 bg-gradient-to-r rounded-full blur-lg animate-pulse"></div>
          </div>

          <h2 className="text-3xl font-bold bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent mb-3">
            Payment Failed
          </h2>
          <p className="text-gray-700 text-lg">
            Unfortunately, your order cannot be completed.
          </p>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-8">
          <div className="flex items-start gap-3">
            <div className="text-red-500 text-xl mt-1">⚠️</div>
            <p className="text-red-800 text-sm leading-relaxed">
              Please ensure that the billing address you provided matches the
              one where your debit/credit card is registered. Alternatively,
              please try a different payment method.
            </p>
          </div>
        </div>

        <div className="flex flex-col space-y-4">
          <button
            onClick={() => setPaymentStatus("idle")}
            className="w-full bg-gradient-to-r from-gray-800 to-gray-900 text-white px-6 py-4 rounded-2xl font-semibold text-lg hover:from-gray-900 hover:to-black transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Try Again
          </button>
          <button
            onClick={() => setPaymentStatus("idle")}
            className="w-full border-2 border-gray-300 text-gray-800 px-6 py-4 rounded-2xl font-semibold text-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-300"
          >
            Back To My Orders
          </button>
        </div>
      </div>
    </div>
  );

  const ProcessingPayment = () => (
    <div className="fixed inset-0 bg-white bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
      <div className="bg-white rounded-3xl p-10 text-center shadow-2xl transform animate-scale-in border border-blue-100 max-w-sm w-full mx-4">
        <div className="space-y-3">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
            Processing Payment
          </h3>
          <p className="text-gray-700 font-medium">
            Please wait while we process your payment securely...
          </p>

          <div className="flex justify-center gap-1 pt-4">
            <div
              className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
              style={{ animationDelay: "0ms" }}
            ></div>
            <div
              className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
              style={{ animationDelay: "150ms" }}
            ></div>
            <div
              className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
              style={{ animationDelay: "300ms" }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8 font-satoshi relative">
      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-scale-in {
          animation: scaleIn 0.4s ease-out;
        }
        .animate-bounce-in {
          animation: bounceIn 0.6s ease-out;
        }
        .animate-shake {
          animation: shake 0.6s ease-out;
        }
        .animation-reverse {
          animation-direction: reverse;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes bounceIn {
          0% {
            transform: scale(0.3);
            opacity: 0;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.8;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        @keyframes shake {
          0%,
          100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-5px);
          }
          75% {
            transform: translateX(5px);
          }
        }
      `}</style>
      {paymentStatus === "processing" && <ProcessingPayment />}
      {paymentStatus === "success" && <SuccessPayment />}
      {paymentStatus === "error" && <ErrorPayment />}

      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-2xl font-sans mb-6">shopco</h1>

          <div className="flex items-center space-x-2 text-gray-500 text-sm">
            <span>Cart</span>
            <span>/</span>
            <span>Info</span>
            <span>/</span>
            <span>Shipping</span>
            <span>/</span>
            <span className="text-black font-medium">Payment</span>
          </div>
        </div>

        <div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-lg font-medium mb-6">Billing Address</h2>

              <div className="space-y-3 mb-6">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={!useAlternativeAddress}
                    onChange={() => handleAddressToggle(false)}
                    className="w-4 h-4 text-green-600"
                  />
                  <span className="text-sm">
                    Default (Same As Billing Address)
                  </span>
                </label>

                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={useAlternativeAddress}
                    onChange={() => handleAddressToggle(true)}
                    className="w-4 h-4 text-green-600"
                  />
                  <span className="text-sm">
                    Add An Alternative Delivery Address
                  </span>
                </label>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    disabled={isAddressFieldDisabled}
                    className={`w-full px-3 py-3 border border-gray-300 focus:outline-none focus:border-gray-500 pl-10 ${
                      isAddressFieldDisabled ? "bg-gray-100 text-gray-500" : ""
                    }`}
                    placeholder="Name"
                  />
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    <svg
                      className="w-4 h-4 text-gray-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>

                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    disabled={isAddressFieldDisabled}
                    className={`w-full px-3 py-3 border border-gray-300 focus:outline-none focus:border-gray-500 pl-10 ${
                      isAddressFieldDisabled ? "bg-gray-100 text-gray-500" : ""
                    }`}
                    placeholder="Email"
                  />
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    <svg
                      className="w-4 h-4 text-gray-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                </div>

                <div className="relative">
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    disabled={isAddressFieldDisabled}
                    className={`w-full px-3 py-3 border border-gray-300 focus:outline-none focus:border-gray-500 pl-10 ${
                      isAddressFieldDisabled ? "bg-gray-100 text-gray-500" : ""
                    }`}
                    placeholder="Country"
                  />
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    <svg
                      className="w-4 h-4 text-gray-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M3 6a3 3 0 013-3h10a1 1 0 01.8 1.6L14.25 8l2.55 3.4A1 1 0 0116 13H6a1 1 0 00-1 1v3a1 1 0 11-2 0V6z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>

                <div className="relative">
                  <input
                    type="text"
                    name="addressLine1"
                    value={formData.addressLine1}
                    onChange={handleInputChange}
                    disabled={isAddressFieldDisabled}
                    className={`w-full px-3 py-3 border border-gray-300 focus:outline-none focus:border-gray-500 pl-10 ${
                      isAddressFieldDisabled ? "bg-gray-100 text-gray-500" : ""
                    }`}
                    placeholder="Address Line1"
                  />
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    <svg
                      className="w-4 h-4 text-gray-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>

                <div className="relative">
                  <input
                    type="text"
                    name="addressLine2"
                    value={formData.addressLine2}
                    onChange={handleInputChange}
                    disabled={isAddressFieldDisabled}
                    className={`w-full px-3 py-3 border focus:outline-none focus:border-gray-500 pl-10 ${
                      isAddressFieldDisabled ? "bg-gray-100 text-gray-500" : ""
                    }`}
                    placeholder="Address Line2"
                  />
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    <svg
                      className="w-4 h-4 text-gray-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>

                <div className="relative">
                  <input
                    type="text"
                    name="citySuburb"
                    value={formData.citySuburb}
                    onChange={handleInputChange}
                    disabled={isAddressFieldDisabled}
                    className={`w-full px-3 py-3 border border-gray-300 focus:outline-none focus:border-gray-500 pl-10 ${
                      isAddressFieldDisabled ? "bg-gray-100 text-gray-500" : ""
                    }`}
                    placeholder="City / Suburb"
                  />
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    <svg
                      className="w-4 h-4 text-gray-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm3 5a1 1 0 011-1h4a1 1 0 110 2H8a1 1 0 01-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>

                <div className="relative">
                  <input
                    type="text"
                    name="zipPostcode"
                    value={formData.zipPostcode}
                    onChange={handleInputChange}
                    disabled={isAddressFieldDisabled}
                    className={`w-full px-3 py-3 border border-gray-300 focus:outline-none focus:border-gray-500 pl-10 ${
                      isAddressFieldDisabled ? "bg-gray-100 text-gray-500" : ""
                    }`}
                    placeholder="Zip / Postcode"
                  />
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    <svg
                      className="w-4 h-4 text-gray-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 极 01-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>

                <div className="relative">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    disabled={isAddressFieldDisabled}
                    className={`w-full px-3 py-3 border border-gray-300 focus:outline-none focus:border-gray-500 pl-10 ${
                      isAddressFieldDisabled ? "bg-gray-100 text-gray-500" : ""
                    }`}
                    placeholder="Phone"
                  />
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    <svg
                      className="w-4 h-4 text-gray-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-medium mb-6">Payment</h2>

              <p className="text-sm text-gray-600 mb-6">
                Please Choose Your Payment Method
              </p>

              <div className="flex space-x-4 mb-8">
                <div className="text-white px-2 py-1 text-xs rounded flex items-center justify-center h-10 w-20">
                  <img
                    src="/amex.svg"
                    alt="American Express"
                    className="h-6 w-full object-contain"
                  />
                </div>
                <div className="text-white px-2 py-1 text-xs rounded font-bold flex items-center justify-center h-10 w-20">
                  <img
                    src="/visa.svg"
                    alt="Visa"
                    className="h-6 w-full object-contain"
                  />
                </div>
                <div className="bg-gray-100 px-2 py-1 rounded flex items-center justify-center h-10 w-20">
                  <img
                    src="/master.svg"
                    alt="Mastercard"
                    className="h-6 w-full object-contain"
                  />
                </div>
                <div className="text-white px-2 py-1 text-xs rounded flex items-center justify-center h-10 w-20">
                  <img
                    src="/paypal.svg"
                    alt="PayPal"
                    className="h-6 w-full object-contain"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Card Number*
                  </label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    className="w-full px-3 py-3 border border-gray-300 focus:outline-none focus:border-gray-500"
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Expiry Date*
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        name="expiryMonth"
                        value={formData.expiryMonth}
                        onChange={handleInputChange}
                        className="px-3 py-3 border border-gray-300 focus:outline-none focus:border-gray-500"
                      >
                        <option value="">Month</option>
                        {Array.from({ length: 12 }, (_, i) => (
                          <option
                            key={i + 1}
                            value={String(i + 1).padStart(2, "0")}
                          >
                            {String(i + 1).padStart(2, "0")}
                          </option>
                        ))}
                      </select>
                      <select
                        name="expiryYear"
                        value={formData.expiryYear}
                        onChange={handleInputChange}
                        className="px-3 py-3 border border-gray-300 focus:outline-none focus:border-gray-500"
                      >
                        <option value="">Year</option>
                        {Array.from({ length: 10 }, (_, i) => (
                          <option key={i} value={2024 + i}>
                            {2024 + i}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Security Code*
                      </label>
                      <div className="relative group">
                        <svg
                          className="w-4 h-4 text-gray-400 cursor-help"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <div className="absolute bottom-6 left-0 hidden group-hover:block bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                          What Is This?
                        </div>
                      </div>
                    </div>
                    <input
                      type="password"
                      name="securityCode"
                      value={formData.securityCode}
                      onChange={handleInputChange}
                      className="w-full px-3 py-3 border border-gray-300 focus:outline-none focus:border-gray-500"
                      placeholder="•••"
                      maxLength={3}
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={!isFormComplete}
                className={`w-full py-4 px-6 mt-8 transition-colors duration-200 ${
                  isFormComplete
                    ? "bg-green-600 hover:bg-green-700 text-white cursor-pointer"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                Pay And Place Order
              </button>

              <div className="text-xs text-gray-500 mt-4 leading-relaxed">
                By Clicking On 'pay And Place Order' You Agree (I) To Make Your
                Purchase From Global -E As Merchant Of Record For This
                Transaction, Subject To Global-E's{" "}
                <a href="#" className="underline">
                  Terms Of Sale
                </a>
                ;(II) That Your Information Will Be Handled By Global-E In
                Accordance With The Global-E{" "}
                <a href="#" className="underline">
                  Privacy Policy
                </a>{" "}
                And (III) That Global-E Will Share Your Information (Excluding
                The Payment Details)With Modimal.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
