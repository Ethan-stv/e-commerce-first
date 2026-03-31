import { useCartStore } from "@/store/carts";
import { Product, ProductColor, ProductSize } from "@/types/product";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SvgUri } from "react-native-svg";

interface ProductDetailsProps {
  product: Product;
}

const { width } = Dimensions.get("window");

export default function Details({ product }: ProductDetailsProps) {
  const { t } = useTranslation();
  const router = useRouter();

  const availableColors: ProductColor[] = product.variants
    ? Array.from(
        new Map(
          product.variants.map((v) => [
            v.colorId,
            {
              colorId: v.colorId,
              colorName: v.colorName,
              hexCode: v.colorHex,
            },
          ])
        ).values()
      )
    : [{ colorId: 0, colorName: "Default", hexCode: "#808080" }];

  const availableSizes: ProductSize[] = product.variants
    ? Array.from(
        new Map(
          product.variants.map((v) => [
            v.sizeId,
            {
              sizeId: v.sizeId,
              sizeName: v.sizeName,
              quantity: v.quantity,
            },
          ])
        ).values()
      )
    : [
        { sizeId: 1, sizeName: "S", quantity: 0 },
        { sizeId: 2, sizeName: "M", quantity: 0 },
        { sizeId: 3, sizeName: "L", quantity: 0 },
        { sizeId: 4, sizeName: "XL", quantity: 0 },
      ];

  const [selectedColor, setSelectedColor] = useState<number>(0);
  const [selectedSize, setSelectedSize] = useState<ProductSize>(
    availableSizes[0]
  );
  const [quantity, setQuantity] = useState<number>(1);
  const addItem = useCartStore((state) => state.addItem);

  // Next.js - Product Details
  const handleAddToCart = () => {
    const selectedVariant = product.variants?.find(
      (v) =>
        v.colorId === availableColors[selectedColor].colorId &&
        v.sizeId === selectedSize.sizeId
    );

    if (selectedVariant) {
      addItem({
        variantId: selectedVariant.id, // ⚠️ ЭТО ВАЖНО!
        name: product.name,
        size: selectedVariant.sizeName,
        color: selectedVariant.colorName,
        price: product.price,
        image: product.photoUrl || "",
        sku: selectedVariant.sku,
        quantity: quantity, // ⚠️ Это количество ДОБАВЛЯЕТСЯ в корзину, а не вычитается из запасов!
      });
    }
  };

  const getContrastColor = (hexColor: string) => {
    const r = parseInt(hexColor.substr(1, 2), 16);
    const g = parseInt(hexColor.substr(3, 2), 16);
    const b = parseInt(hexColor.substr(5, 2), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 128 ? "#000000" : "#ffffff";
  };

  const isSvg = product.photoUrl?.toLowerCase().endsWith(".svg");

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.breadcrumbs}>
        <TouchableOpacity onPress={() => router.push("/")}>
          <Text style={styles.breadcrumbText}>
            {t("productDetails.breadcrumbs.home")}
          </Text>
        </TouchableOpacity>
        <Feather name="chevron-right" size={16} color="#6b7280" />
        <TouchableOpacity onPress={() => router.push("/shop")}>
          <Text style={styles.breadcrumbText}>
            {t("productDetails.breadcrumbs.shop")}
          </Text>
        </TouchableOpacity>
        <Feather name="chevron-right" size={16} color="#6b7280" />
        <Text style={styles.breadcrumbActive}>
          {product.category || t("productDetails.breadcrumbs.category")}
        </Text>
      </View>

      <View style={styles.imageContainer}>
        {product.photoUrl ? (
          isSvg ? (
            <SvgUri width="100%" height="100%" uri={product.photoUrl} />
          ) : (
            <View style={styles.noImageContainer}>
              <Text style={styles.noImageText}>
                {t("productDetails.noImage")}
              </Text>
            </View>
          )
        ) : (
          <View style={styles.noImageContainer}>
            <Text style={styles.noImageText}>
              {t("productDetails.noImage")}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.detailsContainer}>
        <Text style={styles.productName}>{product.name}</Text>

        <Text style={styles.productPrice}>${product.price}</Text>

        <Text style={styles.productDescription}>
          {product.description || t("productDetails.noDescription")}
        </Text>

        {availableColors.length > 0 && (
          <>
            <View style={styles.divider} />
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                {t("productDetails.selectColors")}
              </Text>
              <View style={styles.colorsContainer}>
                {availableColors.map((color: ProductColor, index: number) => {
                  const contrastColor = getContrastColor(color.hexCode);
                  const isLightColor = contrastColor === "#000000";

                  return (
                    <TouchableOpacity
                      key={color.colorId}
                      onPress={() => setSelectedColor(index)}
                      style={[
                        styles.colorButton,
                        { backgroundColor: color.hexCode },
                        isLightColor && styles.colorButtonLight,
                      ]}
                    >
                      {selectedColor === index && (
                        <Feather name="check" size={20} color={contrastColor} />
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </>
        )}

        <View style={styles.divider} />
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {t("productDetails.chooseSize")}
          </Text>
          <View style={styles.sizesContainer}>
            {availableSizes.map((size: ProductSize) => (
              <TouchableOpacity
                key={size.sizeId}
                onPress={() => setSelectedSize(size)}
                style={[
                  styles.sizeButton,
                  selectedSize.sizeId === size.sizeId &&
                    styles.sizeButtonActive,
                ]}
              >
                <Text
                  style={[
                    styles.sizeButtonText,
                    selectedSize.sizeId === size.sizeId &&
                      styles.sizeButtonTextActive,
                  ]}
                >
                  {size.sizeName}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.divider} />
        <View style={styles.actionsContainer}>
          <View style={styles.quantityContainer}>
            <TouchableOpacity
              onPress={() => setQuantity(Math.max(1, quantity - 1))}
              style={styles.quantityButton}
            >
              <Feather name="minus" size={20} color="#000" />
            </TouchableOpacity>
            <Text style={styles.quantityText}>{quantity}</Text>
            <TouchableOpacity
              onPress={() => setQuantity(quantity + 1)}
              style={styles.quantityButton}
            >
              <Feather name="plus" size={20} color="#000" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            onPress={handleAddToCart}
            style={styles.addToCartButton}
          >
            <Text style={styles.addToCartText}>
              {t("productDetails.addToCart")}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  breadcrumbs: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 8,
    flexWrap: "wrap",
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
  imageContainer: {
    backgroundColor: "#F0EEED",
    aspectRatio: 1,
    marginHorizontal: 16,
    borderRadius: 16,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  noImageContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e5e7eb",
  },
  noImageText: {
    color: "#6b7280",
    fontSize: 14,
  },
  detailsContainer: {
    padding: 16,
  },
  productName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 16,
  },
  productPrice: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 16,
  },
  productDescription: {
    fontSize: 16,
    color: "#6b7280",
    lineHeight: 24,
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: "#e5e7eb",
    marginVertical: 20,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    color: "#6b7280",
    marginBottom: 12,
  },
  colorsContainer: {
    flexDirection: "row",
    gap: 12,
  },
  colorButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  colorButtonLight: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  sizesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  sizeButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: "#f3f4f6",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  sizeButtonActive: {
    backgroundColor: "#000",
    borderColor: "#000",
  },
  sizeButtonText: {
    fontSize: 16,
    color: "#374151",
  },
  sizeButtonTextActive: {
    color: "#fff",
  },
  actionsContainer: {
    flexDirection: "row",
    gap: 16,
    marginTop: 16,
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f3f4f6",
    borderRadius: 25,
    paddingHorizontal: 8,
  },
  quantityButton: {
    padding: 12,
  },
  quantityText: {
    fontSize: 18,
    fontWeight: "600",
    paddingHorizontal: 16,
  },
  addToCartButton: {
    flex: 1,
    backgroundColor: "#000",
    paddingVertical: 16,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  addToCartText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
