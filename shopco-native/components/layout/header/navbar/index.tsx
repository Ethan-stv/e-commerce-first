import { useAuthStore } from "@/store/auth";
import { useCartStore } from "@/store/carts";
import { useProductsStore } from "@/store/products";
import { Product } from "@/types/product";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SvgUri } from "react-native-svg";

interface Locale {
  code: string;
  label: string;
  flag: string;
}

const locales: Locale[] = [
  { code: "en", label: "EN", flag: "🇺🇸" },
  { code: "ru", label: "RU", flag: "🇷🇺" },
  { code: "ja", label: "JP", flag: "🇯🇵" },
];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [currentLocale, setCurrentLocale] = useState<Locale>(locales[0]);

  const { products, fetchProducts } = useProductsStore();
  const { items } = useCartStore();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    const locale = locales.find((l) => l.code === i18n.language) || locales[0];
    setCurrentLocale(locale);
  }, [i18n.language]);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults([]);
      return;
    }

    const results = products.filter((product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    setSearchResults(results);
  }, [searchQuery, products]);

  const handleProductSelect = (productId: number) => {
    setShowResults(false);
    setSearchQuery("");
    router.push(`/products/${productId}` as any);
  };

  const switchLocale = (locale: Locale) => {
    i18n.changeLanguage(locale.code);
    setCurrentLocale(locale);
    setDropdownOpen(false);
  };

  const navigateTo = (route: string) => {
    setMenuOpen(false);
    router.push(route as any);
  };

  const handleLogout = () => {
    Alert.alert(
      t("Exit?") || "Выход",
      t("Do you want to go out?") || "Вы уверены, что хотите выйти?",
      [
        {
          text: t("cancel") || "Отмена",
          style: "cancel",
        },
        {
          text: t("navbar.logout") || "Выйти",
          style: "destructive",
          onPress: () => {
            logout();
            router.replace("/");
          },
        },
      ]
    );
  };

  return (
    <>
      <View style={styles.navbar}>
        <View style={styles.topRow}>
          <TouchableOpacity onPress={() => router.push("/")}>
            <Text style={styles.logo}>STORE</Text>
          </TouchableOpacity>

          <View style={styles.rightIcons}>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => router.push("/cart" as any)}
            >
              <Feather name="shopping-cart" size={24} color="#374151" />
              {items.length > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{items.length}</Text>
                </View>
              )}
            </TouchableOpacity>

            {isAuthenticated ? (
              <TouchableOpacity
                style={styles.iconButton}
                onPress={handleLogout}
              >
                <Feather name="log-out" size={24} color="#374151" />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.iconButton}
                onPress={() => router.push("/(auth)/sign-in" as any)}
              >
                <Feather name="user" size={24} color="#374151" />
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? (
                <Feather name="x" size={24} color="#374151" />
              ) : (
                <Feather name="menu" size={24} color="#374151" />
              )}
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.searchContainer}>
          <Feather
            name="search"
            size={20}
            color="#000"
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder={t("navbar.search_placeholder")}
            placeholderTextColor="#9ca3af"
            value={searchQuery}
            onChangeText={(text) => {
              setSearchQuery(text);
              setShowResults(true);
            }}
            onFocus={() => setShowResults(true)}
            onBlur={() => setTimeout(() => setShowResults(false), 200)}
          />
        </View>
      </View>

      {showResults && searchResults.length > 0 && (
        <View style={styles.searchResultsContainer}>
          <ScrollView style={styles.searchResults} nestedScrollEnabled>
            {searchResults.map((item) => {
              const isSvg = item.photoUrl?.toLowerCase().endsWith(".svg");
              return (
                <TouchableOpacity
                  key={item.id}
                  style={styles.searchResultItem}
                  onPress={() => handleProductSelect(item.id)}
                >
                  {item.photoUrl ? (
                    <View style={styles.productImageContainer}>
                      {isSvg ? (
                        <SvgUri width={40} height={40} uri={item.photoUrl} />
                      ) : (
                        <View style={styles.noImageSmall}>
                          <Text style={styles.noImageTextSmall}>No img</Text>
                        </View>
                      )}
                    </View>
                  ) : (
                    <View style={styles.noImageSmall}>
                      <Text style={styles.noImageTextSmall}>No img</Text>
                    </View>
                  )}
                  <View style={styles.productInfo}>
                    <Text style={styles.productName} numberOfLines={1}>
                      {item.name}
                    </Text>
                    <Text style={styles.productPrice}>${item.price}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      )}

      <Modal
        visible={menuOpen}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setMenuOpen(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setMenuOpen(false)}
        >
          <TouchableOpacity
            activeOpacity={1}
            style={styles.sideMenu}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={styles.menuHeader}>
              <Text style={styles.menuTitle}>Menu</Text>
              <TouchableOpacity onPress={() => setMenuOpen(false)}>
                <Feather name="x" size={24} color="#374151" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.menuContent}>
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => navigateTo("/shop")}
              >
                <Text style={styles.menuItemText}>{t("navbar.shop")}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => navigateTo("/about")}
              >
                <Text style={styles.menuItemText}>{t("navbar.on_sale")}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => navigateTo("/contacts")}
              >
                <Text style={styles.menuItemText}>
                  {t("navbar.new_arrivals")}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => navigateTo("/delivery")}
              >
                <Text style={styles.menuItemText}>{t("navbar.brands")}</Text>
              </TouchableOpacity>

              <View style={styles.divider} />

              {isAuthenticated && (
                <>
                  <TouchableOpacity
                    style={styles.logoutMenuItem}
                    onPress={handleLogout}
                  >
                    <Feather name="log-out" size={20} color="#ef4444" />
                    <Text style={styles.logoutMenuItemText}>
                      Do you want to go out?
                    </Text>
                  </TouchableOpacity>

                  <View style={styles.divider} />
                </>
              )}

              <TouchableOpacity
                style={styles.localeButton}
                onPress={() => setDropdownOpen(!dropdownOpen)}
              >
                <Text style={styles.localeText}>
                  {currentLocale.flag} {currentLocale.label}
                </Text>
                <Feather name="chevron-down" size={20} color="#374151" />
              </TouchableOpacity>

              {dropdownOpen && (
                <View style={styles.localeDropdown}>
                  {locales.map((locale) => (
                    <TouchableOpacity
                      key={locale.code}
                      style={[
                        styles.localeOption,
                        currentLocale.code === locale.code &&
                          styles.localeOptionSelected,
                      ]}
                      onPress={() => switchLocale(locale)}
                    >
                      <Text style={styles.localeOptionText}>
                        {locale.flag} {locale.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </ScrollView>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  navbar: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    paddingHorizontal: 20,
    paddingVertical: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
    marginTop: 30,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  logo: {
    fontSize: 24,
    fontWeight: "bold",
    fontFamily: "IntegralCF-Bold",
    color: "#000",
  },
  rightIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  iconButton: {
    padding: 8,
    position: "relative",
  },
  searchResultsContainer: {
    position: "absolute",
    marginTop: 15,
    top: 120,
    left: 20,
    right: 20,
    zIndex: 9999,
    elevation: 10,
  },
  searchResults: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    maxHeight: 300,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  badge: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: "#000",
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f3f4f6",
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#000",
  },
  searchResultsList: {
    borderRadius: 12,
  },
  productInfo: {
    flex: 1,
    marginLeft: 12,
  },
  searchResultItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  productImageContainer: {
    width: 40,
    height: 40,
    borderRadius: 4,
    marginRight: 12,
    overflow: "hidden",
  },
  noImageSmall: {
    width: 40,
    height: 40,
    backgroundColor: "#e5e7eb",
    justifyContent: "center",
    alignItems: "center",
  },
  noImageTextSmall: {
    fontSize: 10,
    color: "#6b7280",
  },
  productName: {
    fontSize: 16,
    fontWeight: "500",
    color: "#000",
  },
  productPrice: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  sideMenu: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "80%",
    paddingTop: 20,
    paddingBottom: 40,
  },
  menuHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  menuTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
  },
  menuContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  menuItem: {
    paddingVertical: 16,
  },
  menuItemText: {
    fontSize: 18,
    color: "#000",
  },
  logoutMenuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    gap: 12,
  },
  logoutMenuItemText: {
    fontSize: 18,
    color: "#ef4444",
    fontWeight: "500",
  },
  divider: {
    height: 1,
    backgroundColor: "#e5e7eb",
    marginVertical: 16,
  },
  localeButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "#f3f4f6",
    borderRadius: 8,
    marginBottom: 8,
  },
  localeText: {
    fontSize: 16,
    color: "#000",
  },
  localeDropdown: {
    marginTop: 8,
    marginBottom: 16,
  },
  localeOption: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "#f9fafb",
    borderRadius: 8,
    marginBottom: 4,
  },
  localeOptionSelected: {
    backgroundColor: "#e5e7eb",
  },
  localeOptionText: {
    fontSize: 16,
    color: "#000",
  },
});
