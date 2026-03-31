import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Animated,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/store/auth";

export default function SignUp() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const [activeNav, setActiveNav] = useState("register");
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

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("http://localhost/Auth/Register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error(t("register.registrationError"));
      }

      router.push("/(auth)/sign-in");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : t("register.registrationError")
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleNavClick = (id: string) => {
    setActiveNav(id);
    if (id === "login") {
      router.replace("/(auth)/sign-in");
    }
  };

  const switchLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
  };

  const navItems = [
    { id: "login", label: t("login.login") },
    { id: "register", label: t("register.register") },
  ];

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
            <Text style={styles.heroTitle}>{t("register.title")}</Text>
            <Text style={styles.heroSubtitle}>
              {t("register.welcomeMessage")}
            </Text>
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
              <Text style={styles.formTitle}>{t("register.title")}</Text>
              <Text style={styles.formSubtitle}>{t("register.subtitle")}</Text>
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
              <Animated.View
                style={[
                  styles.errorContainer,
                  {
                    opacity: fadeAnim,
                    transform: [{ scale: fadeAnim }],
                  },
                ]}
              >
                <Text style={styles.errorText}>{error}</Text>
              </Animated.View>
            )}

            <View style={styles.inputGroup}>
              <Text style={styles.label}>{t("register.emailLabel")}</Text>
              <View style={styles.inputWrapper}>
                <View style={styles.inputContainer}>
                  <Feather
                    name="mail"
                    size={20}
                    color="#9ca3af"
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder={t("register.emailPlaceholder")}
                    placeholderTextColor="#6b7280"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>{t("register.passwordLabel")}</Text>
              <View style={styles.inputWrapper}>
                <View style={styles.inputContainer}>
                  <Feather
                    name="lock"
                    size={20}
                    color="#9ca3af"
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder={t("register.passwordPlaceholder")}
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
                      name={showPassword ? "eye-off" : "eye"}
                      size={20}
                      color="#9ca3af"
                    />
                  </TouchableOpacity>
                </View>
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
              <View style={styles.submitButtonGradient}>
                {isLoading ? (
                  <View style={styles.loadingContainer}>
                    <ActivityIndicator color="#fff" size="small" />
                    <Text style={styles.submitButtonText}>
                      {t("register.registering")}
                    </Text>
                  </View>
                ) : (
                  <Text style={styles.submitButtonText}>
                    {t("register.registerButton")}
                  </Text>
                )}
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.push("/")}
            >
              <Feather name="arrow-left" size={20} color="#9ca3af" />
              <Text style={styles.backButtonText}>
                {t("register.backToHome")}
              </Text>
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
  navTabActive: {
    backgroundColor: "#000",
  },
  navTabText: {
    fontSize: 14,
    color: "#9ca3af",
    fontWeight: "600",
  },
  navTabTextActive: {
    color: "#ef4444",
  },
  activeIndicator: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: "#ef4444",
    borderRadius: 2,
  },
  errorContainer: {
    backgroundColor: "#7f1d1d",
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#991b1b",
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
  inputWrapper: {
    position: "relative",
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
    borderRadius: 8,
    overflow: "hidden",
    marginTop: 8,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonGradient: {
    backgroundColor: "#ef4444",
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    marginTop: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: "#374151",
    borderRadius: 8,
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
    backgroundColor: "#ef4444",
  },
  langButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});