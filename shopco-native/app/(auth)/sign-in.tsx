import { authService } from "@/services/auth";
import { useAuthStore } from "@/store/auth";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Animated,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function SignIn() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const [activeNav, setActiveNav] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(50));

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/");
    }
  }, [isAuthenticated]);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleSubmit = async () => {
    setError("");

    if (!email || !password) {
      setError(t("register.fillAllFields"));
      return;
    }

    setIsLoading(true);

    try {
      if (activeNav === "login") {
        const data = await authService.login(email, password);

        login({
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
        });

        router.replace("/");
      } else {
        await authService.register(email, password);

        const loginData = await authService.login(email, password);
        login({
          accessToken: loginData.accessToken,
          refreshToken: loginData.refreshToken,
        });

        router.replace("/");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : t("login.invalidCredentials")
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleNavClick = (id: string) => {
    setActiveNav(id);
    if (id === "register") {
      router.replace("/(auth)/sign-up");
    }
  };

  const navItems = [
    { id: "login", label: t("login.login") },
    { id: "register", label: t("register.register") },
  ];

  const switchLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={[
            styles.heroSection,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Image
            source={require("../../assets/images/login_photo.jpg")}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <View style={styles.heroOverlay}>
            <Text style={styles.heroTitle}>{t("login.title")}</Text>
            <Text style={styles.heroSubtitle}>{t("login.welcomeMessage")}</Text>
          </View>
        </Animated.View>

        <Animated.View
          style={[
            styles.formContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.formCard}>
            <View style={styles.formHeader}>
              <Text style={styles.formTitle}>{t("login.title")}</Text>
              <Text style={styles.formSubtitle}>{t("login.subtitle")}</Text>
            </View>

            <View style={styles.navTabs}>
              {navItems.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.navTab,
                    activeNav === item.id && styles.navTabActive,
                  ]}
                  onPress={() => handleNavClick(item.id)}
                >
                  <Text
                    style={[
                      styles.navTabText,
                      activeNav === item.id && styles.navTabTextActive,
                    ]}
                  >
                    {item.label}
                  </Text>
                  {activeNav === item.id && (
                    <View style={styles.activeIndicator} />
                  )}
                </TouchableOpacity>
              ))}
            </View>

            {error && (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            )}

            <View style={styles.inputGroup}>
              <Text style={styles.label}>{t("login.emailLabel")}</Text>
              <View style={styles.inputContainer}>
                <Feather
                  name="mail"
                  size={20}
                  color="#9ca3af"
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder={t("login.emailPlaceholder")}
                  placeholderTextColor="#6b7280"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>{t("login.passwordLabel")}</Text>
              <View style={styles.inputContainer}>
                <Feather
                  name="lock"
                  size={20}
                  color="#9ca3af"
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder={t("login.passwordPlaceholder")}
                  placeholderTextColor="#6b7280"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeIcon}
                >
                  <Feather
                    name={showPassword ? "eye" : "eye-off"}
                    size={20}
                    color="#9ca3af"
                  />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              style={[
                styles.submitButton,
                isLoading && styles.submitButtonDisabled,
              ]}
              onPress={handleSubmit}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.submitButtonText}>
                  {activeNav === "login"
                    ? t("login.signInButton")
                    : t("register.registerButton")}
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Feather name="arrow-left" size={20} color="#9ca3af" />
              <Text style={styles.backButtonText}>{t("login.backToHome")}</Text>
            </TouchableOpacity>

            <View style={styles.languageSwitcher}>
              <TouchableOpacity
                style={[
                  styles.langButton,
                  i18n.language === "en" && styles.langButtonActive,
                ]}
                onPress={() => switchLanguage("en")}
              >
                <Text style={styles.langButtonText}>🇺🇸 EN</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.langButton,
                  i18n.language === "ru" && styles.langButtonActive,
                ]}
                onPress={() => switchLanguage("ru")}
              >
                <Text style={styles.langButtonText}>🇷🇺 RU</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.langButton,
                  i18n.language === "ja" && styles.langButtonActive,
                ]}
                onPress={() => switchLanguage("ja")}
              >
                <Text style={styles.langButtonText}>🇯🇵 JP</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  heroSection: {
    height: 300,
    position: "relative",
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 12,
  },
  heroSubtitle: {
    fontSize: 16,
    color: "#fff",
    textAlign: "center",
    maxWidth: 300,
  },
  formContainer: {
    padding: 20,
  },
  formCard: {
    backgroundColor: "#111",
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: "#374151",
  },
  formHeader: {
    marginBottom: 24,
  },
  formTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 8,
  },
  formSubtitle: {
    fontSize: 14,
    color: "#9ca3af",
    textAlign: "center",
  },
  navTabs: {
    flexDirection: "row",
    marginBottom: 24,
    backgroundColor: "#1f2937",
    borderRadius: 8,
    padding: 4,
  },
  navTab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 6,
    position: "relative",
  },
  activeIndicator: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: "#c32419ff",
    borderRadius: 2,
  },
  navTabActive: {
    backgroundColor: "#000",
  },
  navTabText: {
    fontSize: 14,
    color: "#9ca3af",
    fontWeight: "600",
  },
  navTabTextActive: {
    color: "#c32419ff",
  },
  errorContainer: {
    backgroundColor: "#7f1d1d",
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  errorText: {
    color: "#fca5a5",
    fontSize: 14,
    textAlign: "center",
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: "#e5e7eb",
    marginBottom: 8,
    fontWeight: "500",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1f2937",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#374151",
    paddingHorizontal: 12,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    color: "#fff",
    fontSize: 16,
  },
  eyeIcon: {
    padding: 8,
  },
  submitButton: {
    backgroundColor: "#c32419ff",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    marginTop: 16,
    gap: 8,
  },
  backButtonText: {
    color: "#9ca3af",
    fontSize: 14,
  },
  languageSwitcher: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginTop: 24,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: "#374151",
  },
  langButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: "#1f2937",
  },
  langButtonActive: {
    backgroundColor: "#c32419ff",
  },
  langButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});
