import Navbar from "@/components/layout/header/navbar";
import { useProductsStore } from "@/store/products";
import { Product } from "@/types/product";
import { Feather } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SvgUri } from "react-native-svg";

export default function Main() {
  const { t } = useTranslation();
  const router = useRouter();
  const { products, isLoading } = useProductsStore();
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("popular");
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const categories = ["T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"];
  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

  const allColors = [
    { name: "Red", color: "#ef4444" },
    { name: "Blue", color: "#3b82f6" },
    { name: "Green", color: "#10b981" },
    { name: "Black", color: "#000000" },
    { name: "White", color: "#ffffff" },
    { name: "Yellow", color: "#facc15" },
    { name: "Orange", color: "#f97316" },
    { name: "Purple", color: "#a855f7" },
    { name: "Pink", color: "#ec4899" },
    { name: "Brown", color: "#A52A2A" },
    { name: "Gray", color: "#6b7280" },
    { name: "Cyan", color: "#22d3ee" },
  ];

  const getProductColors = (product: Product): string[] => {
    if (product.variants && product.variants.length > 0) {
      return [...new Set(product.variants.map((v) => v.colorName))];
    }
    return product.colors?.map((c) => c.colorName) || [];
  };

  const getProductSizes = (product: Product): string[] => {
    if (product.variants && product.variants.length > 0) {
      return [
        ...new Set(product.variants.map((v) => v.sizeName.toUpperCase())),
      ];
    }
    return product.sizes?.map((s) => s.sizeName.toUpperCase()) || [];
  };

  const filteredProducts = products.filter((product) => {
    const priceMatch =
      product.price >= priceRange[0] && product.price <= priceRange[1];

    const productColors = getProductColors(product);
    const colorMatch =
      selectedColors.length === 0 ||
      productColors.some((pc) => selectedColors.includes(pc));

    const productSizes = getProductSizes(product);
    const sizeMatch =
      selectedSizes.length === 0 ||
      selectedSizes.some((size) => productSizes.includes(size));

    const categoryMatch =
      selectedCategories.length === 0 ||
      selectedCategories.some(
        (cat) => product.category?.toLowerCase() === cat.toLowerCase()
      );

    return priceMatch && colorMatch && sizeMatch && categoryMatch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "priceLow":
        return a.price - b.price;
      case "priceHigh":
        return b.price - a.price;
      default:
        return 0;
    }
  });

  const totalPages = Math.max(
    1,
    Math.ceil(sortedProducts.length / itemsPerPage)
  );

  const currentProducts = sortedProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const resetFilters = () => {
    setSelectedColors([]);
    setSelectedSizes([]);
    setSelectedCategories([]);
    setPriceRange([0, 500]);
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const toggleColor = (colorName: string) => {
    setSelectedColors((prev) =>
      prev.includes(colorName)
        ? prev.filter((c) => c !== colorName)
        : [...prev, colorName]
    );
  };

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>{t("shopPage.loading")}</Text>
      </View>
    );
  }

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
              {t("shopPage.breadcrumbs.home")}
            </Text>
          </TouchableOpacity>
          <Feather name="chevron-right" size={16} color="#6b7280" />
          <Text style={styles.breadcrumbActive}>
            {t("shopPage.breadcrumbs.shop")}
          </Text>
        </View>

        <View style={styles.header}>
          <Text style={styles.title}>{t("shopPage.title")}</Text>
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.filterButton}
              onPress={() => setIsFiltersOpen(true)}
            >
              <Feather name="sliders" size={18} color="#000" />
              <Text style={styles.filterButtonText}>
                {t("shopPage.filters.showFilters")}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.sortButton}
              onPress={() => setIsSortOpen(true)}
            >
              <Text style={styles.sortButtonText}>
                {t("shopPage.sort.label")}
              </Text>
              <Feather name="chevron-down" size={16} color="#6b7280" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.productsGrid}>
          {currentProducts.map((product) => {
            const isSvg = product.photoUrl?.toLowerCase().endsWith(".svg");
            return (
              <TouchableOpacity
                key={product.id}
                style={styles.productCard}
                onPress={() => router.push(`/products/${product.id}` as any)}
              >
                <View style={styles.productImage}>
                  {product.photoUrl ? (
                    isSvg ? (
                      <SvgUri
                        width="100%"
                        height="100%"
                        uri={product.photoUrl}
                      />
                    ) : (
                      <View style={styles.noImage}>
                        <Text style={styles.noImageText}>No image</Text>
                      </View>
                    )
                  ) : (
                    <View style={styles.noImage}>
                      <Text style={styles.noImageText}>No image</Text>
                    </View>
                  )}
                </View>

                <Text style={styles.productName} numberOfLines={2}>
                  {product.name}
                </Text>
                <Text style={styles.productPrice}>${product.price}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {totalPages > 1 && (
          <View style={styles.pagination}>
            {Array.from({ length: totalPages }, (_, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => setCurrentPage(index + 1)}
                style={[
                  styles.pageButton,
                  currentPage === index + 1 && styles.pageButtonActive,
                ]}
              >
                <Text
                  style={[
                    styles.pageButtonText,
                    currentPage === index + 1 && styles.pageButtonTextActive,
                  ]}
                >
                  {index + 1}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {filteredProducts.length === 0 && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>{t("shopPage.noProducts")}</Text>
          </View>
        )}
      </ScrollView>

      <Modal
        visible={isFiltersOpen}
        animationType="slide"
        transparent
        onRequestClose={() => setIsFiltersOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {t("shopPage.filters.title")}
              </Text>
              <TouchableOpacity onPress={() => setIsFiltersOpen(false)}>
                <Feather name="x" size={24} color="#374151" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              <View style={styles.filterSection}>
                <Text style={styles.filterTitle}>
                  {t("shopPage.filters.categories")}
                </Text>
                {categories.map((category) => (
                  <TouchableOpacity
                    key={category}
                    style={styles.checkboxRow}
                    onPress={() => toggleCategory(category)}
                  >
                    <View
                      style={[
                        styles.checkbox,
                        selectedCategories.includes(category) &&
                          styles.checkboxActive,
                      ]}
                    >
                      {selectedCategories.includes(category) && (
                        <Feather name="check" size={16} color="#fff" />
                      )}
                    </View>
                    <Text style={styles.checkboxLabel}>{category}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.filterSection}>
                <Text style={styles.filterTitle}>
                  {t("shopPage.filters.priceRange")}
                </Text>
                <View style={styles.priceRangeRow}>
                  <Text style={styles.priceText}>${priceRange[0]}</Text>
                  <Text style={styles.priceText}>${priceRange[1]}</Text>
                </View>
                <Slider
                  style={styles.slider}
                  minimumValue={0}
                  maximumValue={500}
                  step={10}
                  value={priceRange[1]}
                  onValueChange={(value) => setPriceRange([0, value])}
                  minimumTrackTintColor="#000"
                  maximumTrackTintColor="#e5e7eb"
                />
              </View>

              <View style={styles.filterSection}>
                <Text style={styles.filterTitle}>
                  {t("shopPage.filters.colors")}
                </Text>
                <View style={styles.colorsGrid}>
                  {allColors.map((color) => (
                    <TouchableOpacity
                      key={color.name}
                      onPress={() => toggleColor(color.name)}
                      style={[
                        styles.colorButton,
                        { backgroundColor: color.color },
                        color.name === "White" && styles.colorButtonWhite,
                        selectedColors.includes(color.name) &&
                          styles.colorButtonActive,
                      ]}
                    />
                  ))}
                </View>
              </View>

              <View style={styles.filterSection}>
                <Text style={styles.filterTitle}>
                  {t("shopPage.filters.sizes")}
                </Text>
                <View style={styles.sizesGrid}>
                  {sizes.map((size) => (
                    <TouchableOpacity
                      key={size}
                      onPress={() => toggleSize(size)}
                      style={[
                        styles.sizeButton,
                        selectedSizes.includes(size) && styles.sizeButtonActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.sizeButtonText,
                          selectedSizes.includes(size) &&
                            styles.sizeButtonTextActive,
                        ]}
                      >
                        {size}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={styles.resetButton}
                onPress={resetFilters}
              >
                <Text style={styles.resetButtonText}>
                  {t("shopPage.filters.reset")}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.applyButton}
                onPress={() => setIsFiltersOpen(false)}
              >
                <Text style={styles.applyButtonText}>
                  {t("shopPage.filters.apply")}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        visible={isSortOpen}
        animationType="slide"
        transparent
        onRequestClose={() => setIsSortOpen(false)}
      >
        <TouchableOpacity
          style={styles.sortModalOverlay}
          activeOpacity={1}
          onPress={() => setIsSortOpen(false)}
        >
          <View style={styles.sortModalContent}>
            <Text style={styles.sortModalTitle}>
              {t("shopPage.sort.label")}
            </Text>
            {["popular", "priceLow", "priceHigh"].map((option) => (
              <TouchableOpacity
                key={option}
                style={styles.sortOption}
                onPress={() => {
                  setSortBy(option);
                  setIsSortOpen(false);
                }}
              >
                <Text style={styles.sortOptionText}>
                  {t(`shopPage.sort.${option}`)}
                </Text>
                {sortBy === option && (
                  <Feather name="check" size={20} color="#000" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  scrollView: {
    flex: 1,
  },
  breadcrumbs: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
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
  header: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  headerActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  filterButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 8,
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: "500",
  },
  sortButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 8,
  },
  sortButtonText: {
    fontSize: 14,
    fontWeight: "500",
  },
  productCount: {
    paddingHorizontal: 16,
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 16,
  },
  productsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 8,
  },
  productCard: {
    width: "50%",
    padding: 8,
  },
  productImage: {
    aspectRatio: 1,
    backgroundColor: "#F0EEED",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  noImage: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  noImageText: {
    color: "#9ca3af",
    fontSize: 12,
  },
  productName: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: "bold",
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 24,
  },
  pageButton: {
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 8,
  },
  pageButtonActive: {
    backgroundColor: "#000",
    borderColor: "#000",
  },
  pageButtonText: {
    fontSize: 14,
  },
  pageButtonTextActive: {
    color: "#fff",
    fontWeight: "600",
  },
  emptyContainer: {
    paddingVertical: 48,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#6b7280",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "90%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  modalBody: {
    padding: 20,
  },
  filterSection: {
    marginBottom: 24,
  },
  filterTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: "#e5e7eb",
    borderRadius: 4,
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxActive: {
    backgroundColor: "#000",
    borderColor: "#000",
  },
  checkboxLabel: {
    fontSize: 14,
  },
  priceRangeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  priceText: {
    fontSize: 14,
    fontWeight: "600",
  },
  slider: {
    width: "100%",
    height: 40,
  },
  colorsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  colorButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  colorButtonWhite: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  colorButtonActive: {
    borderWidth: 3,
    borderColor: "#000",
  },
  sizesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  sizeButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 20,
    backgroundColor: "#f3f4f6",
  },
  sizeButtonActive: {
    backgroundColor: "#000",
    borderColor: "#000",
  },
  sizeButtonText: {
    fontSize: 14,
    color: "#374151",
  },
  sizeButtonTextActive: {
    color: "#fff",
  },
  modalFooter: {
    flexDirection: "row",
    padding: 20,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
  },
  resetButton: {
    flex: 1,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 25,
    alignItems: "center",
  },
  resetButtonText: {
    fontSize: 14,
    fontWeight: "600",
  },
  applyButton: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: "#000",
    borderRadius: 25,
    alignItems: "center",
  },
  applyButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },
  sortModalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  sortModalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  sortModalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
  },
  sortOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  sortOptionText: {
    fontSize: 16,
  },
});
