import { fetchProducts } from "@/lib/api/products";
import { Product } from "@/types/product";
import { Feather } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Image,
  LayoutAnimation,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  UIManager,
  View,
} from "react-native";
import { SvgUri } from "react-native-svg";

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function Arrivals() {
  const { t } = useTranslation();
  const router = useRouter();
  const [showAll, setShowAll] = useState(false);

  const {
    data: products,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
    staleTime: 1000 * 60 * 5,
  });

  const handleShowAll = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setShowAll(true);
  };

  const handleShowLess = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setShowAll(false);
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Feather
          key={i}
          name="star"
          size={16}
          color="#facc15"
          style={{ marginRight: 2 }}
        />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Feather
          key="half"
          name="star"
          size={16}
          color="#d1d5db"
          style={{ marginRight: 2 }}
        />
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <Feather
          key={`empty-${i}`}
          name="star"
          size={16}
          color="#d1d5db"
          style={{ marginRight: 2 }}
        />
      );
    }

    return stars;
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>{t("arrivals.new_arrivals")}</Text>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#000" />
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>{t("arrivals.new_arrivals")}</Text>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{t("arrivals.load_error")}</Text>
        </View>
      </View>
    );
  }

  const displayedProducts = showAll ? products : products?.slice(0, 4);

  const renderProduct = ({ item }: { item: Product }) => {
    const isSvg = item.photoUrl?.toLowerCase().endsWith(".svg");
    return (
      <TouchableOpacity
        style={styles.productCard}
        onPress={() => router.push(`/products/${item.id}` as any)}
        activeOpacity={0.7}
      >
        <View style={styles.imageContainer}>
          {item.photoUrl ? (
            isSvg ? (
              <View style={styles.svgWrapper}>
                <SvgUri width="100%" height="100%" uri={item.photoUrl} />
              </View>
            ) : (
              <Image
                source={{ uri: item.photoUrl }}
                style={styles.productImage}
                resizeMode="contain"
              />
            )
          ) : (
            <View style={styles.noImageContainer}>
              <Text style={styles.noImageText}>{t("arrivals.no_image")}</Text>
            </View>
          )}
        </View>

        <View style={styles.productInfo}>
          <Text style={styles.productName} numberOfLines={2}>
            {item.name}
          </Text>

          <View style={styles.ratingContainer}>{renderStars(4.5)}</View>

          <Text style={styles.productPrice}>${item.price}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t("arrivals.new_arrivals")}</Text>

      <View style={styles.productsGrid}>
        {displayedProducts?.map((item: Product) => (
          <View key={item.id.toString()} style={styles.productWrapper}>
            {renderProduct({ item })}
          </View>
        ))}
      </View>

      {!showAll && products && products.length > 4 && (
        <TouchableOpacity style={styles.viewAllButton} onPress={handleShowAll}>
          <Text style={styles.viewAllText}>{t("arrivals.view_all")}</Text>
        </TouchableOpacity>
      )}

      {showAll && (
        <TouchableOpacity
          style={styles.showLessButton}
          onPress={handleShowLess}
        >
          <Text style={styles.showLessText}>{t("arrivals.show_less")}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    paddingVertical: 32,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 24,
    color: "#000",
    fontFamily: "IntegralCF-Bold",
  },
  loadingContainer: {
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 60,
  },
  errorContainer: {
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 60,
  },
  errorText: {
    color: "#ef4444",
    fontSize: 16,
  },
  productsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  productWrapper: {
    width: "48%",
    marginBottom: 20,
  },
  productCard: {
    width: "100%",
  },
  imageContainer: {
    backgroundColor: "#F0EEED",
    borderRadius: 16,
    aspectRatio: 1,
    overflow: "hidden",
    marginBottom: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  svgWrapper: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    padding: 8,
  },
  productImage: {
    width: "100%",
    height: "100%",
  },
  noImageContainer: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e5e7eb",
  },
  noImageText: {
    color: "#6b7280",
    fontSize: 14,
  },
  productInfo: {
    gap: 8,
  },
  productName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  productPrice: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
  },
  viewAllButton: {
    backgroundColor: "#000",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 24,
    alignSelf: "center",
    marginTop: 16,
  },
  viewAllText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  showLessButton: {
    backgroundColor: "#f3f4f6",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 24,
    alignSelf: "center",
    marginTop: 16,
    borderWidth: 1,
    borderColor: "#000",
  },
  showLessText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "600",
  },
});
