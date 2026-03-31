import Footer from "@/components/footer";
import Navbar from "@/components/layout/header/navbar";
import { useAuthStore } from "@/store/auth";
import { useCartStore } from "@/store/carts";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SvgUri } from "react-native-svg";

export default function ShoppingCart() {
  const { t } = useTranslation();
  const router = useRouter();
  const { items, updateQuantity, removeItem, clearCart } = useCartStore();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const [promoCode, setPromoCode] = useState("");
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee = items.length > 0 ? 15 : 0;
  const total = subtotal + deliveryFee;

  const handleApplyPromo = () => {
    if (!promoCode.trim()) return;

    setIsApplyingPromo(true);
    setTimeout(() => {
      setIsApplyingPromo(false);
      Alert.alert(
        t("cartPage.alerts.promoApplied"),
        `Promo code "${promoCode}" applied!`
      );
    }, 1000);
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      Alert.alert(
        "Authentication Required",
        "Please sign in to proceed to checkout",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Sign In",
            onPress: () => router.push("/(auth)/sign-in"),
          },
        ]
      );
      return;
    }
    router.push("/checkout");
  };

  const handleClearCart = () => {
    Alert.alert("Clear Cart", "Are you sure you want to remove all items?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Clear",
        style: "destructive",
        onPress: () => clearCart(),
      },
    ]);
  };

  const handleRemoveItem = (id: string, name: string) => {
    Alert.alert("Remove Item", `Remove ${name} from cart?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove",
        style: "destructive",
        onPress: () => removeItem(id),
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Navbar />
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.breadcrumbs}>
          <TouchableOpacity onPress={() => router.push("/")}>
            <Text style={styles.breadcrumbText}>
              {t("cartPage.breadcrumbs.home")}
            </Text>
          </TouchableOpacity>
          <Feather name="chevron-right" size={16} color="#6b7280" />
          <Text style={styles.breadcrumbActive}>
            {t("cartPage.breadcrumbs.cart")}
          </Text>
        </View>

        <Text style={styles.title}>{t("cartPage.title")}</Text>

        {items.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Feather name="shopping-bag" size={64} color="#d1d5db" />
            <Text style={styles.emptyText}>{t("cartPage.empty.message")}</Text>
            <TouchableOpacity
              style={styles.continueButton}
              onPress={() => router.push("/shop")}
            >
              <Text style={styles.continueButtonText}>
                {t("cartPage.empty.continueShopping")}
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.content}>
            <View style={styles.itemsContainer}>
              {items.map((item) => {
                const isSvg = item.image?.toLowerCase().endsWith(".svg");
                return (
                  <View key={item.id} style={styles.cartItem}>
                    <View style={styles.itemContent}>
                      <View style={styles.itemImage}>
                        {item.image ? (
                          isSvg ? (
                            <SvgUri
                              width="100%"
                              height="100%"
                              uri={item.image}
                            />
                          ) : (
                            <View style={styles.noImage}>
                              <Text style={styles.noImageText}>No img</Text>
                            </View>
                          )
                        ) : (
                          <View style={styles.noImage}>
                            <Text style={styles.noImageText}>No Image</Text>
                          </View>
                        )}
                      </View>

                      <View style={styles.itemDetails}>
                        <View style={styles.itemHeader}>
                          <Text style={styles.itemName} numberOfLines={2}>
                            {item.name}
                          </Text>
                          <TouchableOpacity
                            onPress={() =>
                              handleRemoveItem(item.id.toString(), item.name)
                            }
                          >
                            <Feather name="trash-2" size={20} color="#ef4444" />
                          </TouchableOpacity>
                        </View>

                        <Text style={styles.itemAttribute}>
                          {t("cartPage.item.size")}: {item.size}
                        </Text>
                        <Text style={styles.itemAttribute}>
                          {t("cartPage.item.color")}: {item.color}
                        </Text>

                        <View style={styles.itemFooter}>
                          <Text style={styles.itemPrice}>
                            ${item.price.toFixed(2)}
                          </Text>

                          <View style={styles.quantityContainer}>
                            <TouchableOpacity
                              style={styles.quantityButton}
                              onPress={() => updateQuantity(item.id, -1)}
                              disabled={item.quantity <= 1}
                            >
                              <Feather name="minus" size={16} color="#000" />
                            </TouchableOpacity>
                            <Text style={styles.quantityText}>
                              {item.quantity}
                            </Text>
                            <TouchableOpacity
                              style={styles.quantityButton}
                              onPress={() => updateQuantity(item.id, 1)}
                            >
                              <Feather name="plus" size={16} color="#000" />
                            </TouchableOpacity>
                          </View>
                        </View>
                      </View>
                    </View>
                  </View>
                );
              })}

              <TouchableOpacity
                style={styles.clearCartButton}
                onPress={handleClearCart}
              >
                <Feather name="trash-2" size={20} color="#ef4444" />
                <Text style={styles.clearCartText}>
                  {t("cartPage.actions.clearCart")}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>
                {t("cartPage.summary.title")}
              </Text>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>
                  {t("cartPage.summary.subtotal")}
                </Text>
                <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>
                  {t("cartPage.summary.deliveryFee")}
                </Text>
                <Text style={styles.summaryValue}>
                  ${deliveryFee.toFixed(2)}
                </Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.summaryRow}>
                <Text style={styles.summaryTotal}>
                  {t("cartPage.summary.total")}
                </Text>
                <Text style={styles.summaryTotal}>${total.toFixed(2)}</Text>
              </View>

              <View style={styles.promoContainer}>
                <Text style={styles.promoLabel}>
                  {t("cartPage.summary.promoCode")}
                </Text>
                <View style={styles.promoInputContainer}>
                  <TextInput
                    style={styles.promoInput}
                    placeholder={t("cartPage.summary.promoPlaceholder")}
                    value={promoCode}
                    onChangeText={setPromoCode}
                  />
                  <TouchableOpacity
                    style={[
                      styles.applyButton,
                      (!promoCode.trim() || isApplyingPromo) &&
                        styles.applyButtonDisabled,
                    ]}
                    onPress={handleApplyPromo}
                    disabled={!promoCode.trim() || isApplyingPromo}
                  >
                    <Text style={styles.applyButtonText}>
                      {t("cartPage.summary.apply")}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              <TouchableOpacity
                style={styles.checkoutButton}
                onPress={handleCheckout}
              >
                <Text style={styles.checkoutButtonText}>
                  {t("cartPage.summary.checkout")}
                </Text>
                <Feather name="chevron-right" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        )}
        <Footer />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollView: {
    flex: 1,
  },
  breadcrumbs: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  breadcrumbText: {
    fontSize: 14,
    color: "#6b7280",
  },
  breadcrumbActive: {
    fontSize: 14,
    color: "#000",
    fontWeight: "600",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: 48,
    paddingHorizontal: 16,
  },
  emptyText: {
    fontSize: 18,
    color: "#6b7280",
    marginTop: 16,
    marginBottom: 24,
    fontWeight: "600",
  },
  continueButton: {
    backgroundColor: "#000",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
  },
  continueButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  itemsContainer: {
    marginBottom: 24,
  },
  cartItem: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  itemContent: {
    flexDirection: "row",
    gap: 12,
  },
  itemImage: {
    width: 80,
    height: 80,
    backgroundColor: "#f3f4f6",
    borderRadius: 8,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  noImage: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  noImageText: {
    fontSize: 10,
    color: "#9ca3af",
  },
  itemDetails: {
    flex: 1,
  },
  itemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "bold",
    flex: 1,
    marginRight: 8,
  },
  itemAttribute: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 4,
  },
  itemFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: "bold",
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f3f4f6",
    borderRadius: 25,
  },
  quantityButton: {
    padding: 8,
  },
  quantityText: {
    paddingHorizontal: 16,
    fontSize: 16,
    fontWeight: "600",
  },
  clearCartButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 16,
  },
  clearCartText: {
    color: "#ef4444",
    fontSize: 16,
    fontWeight: "600",
  },
  summaryCard: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    padding: 20,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 16,
    color: "#6b7280",
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: "600",
  },
  divider: {
    height: 1,
    backgroundColor: "#e5e7eb",
    marginVertical: 16,
  },
  summaryTotal: {
    fontSize: 18,
    fontWeight: "bold",
  },
  promoContainer: {
    marginTop: 20,
    marginBottom: 20,
  },
  promoLabel: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  promoInputContainer: {
    flexDirection: "row",
    gap: 8,
  },
  promoInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  applyButton: {
    backgroundColor: "#000",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    justifyContent: "center",
  },
  applyButtonDisabled: {
    backgroundColor: "#9ca3af",
  },
  applyButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  checkoutButton: {
    backgroundColor: "#000",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 8,
    gap: 8,
  },
  checkoutButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
