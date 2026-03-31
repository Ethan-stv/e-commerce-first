import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
  Linking,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import Navbar from "@/components/layout/header/navbar";
import Footer from "@/components/footer";

export default function Contacts() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }
    Alert.alert("Success", t("ContactPage.form.success_message"));
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const openSocial = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <Navbar />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>{t("ContactPage.title")}</Text>
            <Text style={styles.subtitle}>{t("ContactPage.subtitle")}</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              {t("ContactPage.info_section.title")}
            </Text>

            <View style={styles.infoItem}>
              <Feather name="map-pin" size={20} color="#2563eb" style={styles.icon} />
              <View style={styles.infoText}>
                <Text style={styles.infoLabel}>
                  {t("ContactPage.info_section.address_label")}
                </Text>
                <Text style={styles.infoValue}>
                  {t("ContactPage.info_section.address")}
                </Text>
              </View>
            </View>

            <View style={styles.infoItem}>
              <Feather name="phone" size={20} color="#2563eb" style={styles.icon} />
              <View style={styles.infoText}>
                <Text style={styles.infoLabel}>
                  {t("ContactPage.info_section.phones_label")}
                </Text>
                <Text style={styles.infoValue}>+994 12 345 67 89</Text>
                <Text style={styles.infoValue}>+994 50 123 45 67</Text>
              </View>
            </View>

            <View style={styles.infoItem}>
              <Feather name="mail" size={20} color="#2563eb" style={styles.icon} />
              <View style={styles.infoText}>
                <Text style={styles.infoLabel}>
                  {t("ContactPage.info_section.email_label")}
                </Text>
                <Text style={styles.infoValue}>support@ecommerce.az</Text>
              </View>
            </View>

            <View style={styles.infoItem}>
              <Feather name="clock" size={20} color="#2563eb" style={styles.icon} />
              <View style={styles.infoText}>
                <Text style={styles.infoLabel}>
                  {t("ContactPage.info_section.hours_label")}
                </Text>
                <Text style={styles.infoValue}>
                  {t("ContactPage.info_section.hours.weekdays")}
                </Text>
                <Text style={styles.infoValue}>
                  {t("ContactPage.info_section.hours.saturday")}
                </Text>
                <Text style={styles.infoValue}>
                  {t("ContactPage.info_section.hours.sunday")}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              {t("ContactPage.social_section.title")}
            </Text>
            <View style={styles.socialContainer}>
              <TouchableOpacity onPress={() => openSocial("https://facebook.com")}>
                <Feather name="facebook" size={24} color="#1877F2" />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => openSocial("https://instagram.com")}>
                <Feather name="instagram" size={24} color="#E4405F" />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => openSocial("https://twitter.com")}>
                <Feather name="twitter" size={24} color="#1DA1F2" />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => openSocial("https://linkedin.com")}>
                <Feather name="linkedin" size={24} color="#0A66C2" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>{t("ContactPage.form.title")}</Text>

            <View style={styles.formGroup}>
              <Text style={styles.label}>{t("ContactPage.form.name_label")}</Text>
              <TextInput
                style={styles.input}
                value={formData.name}
                onChangeText={(text) => setFormData({ ...formData, name: text })}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>{t("ContactPage.form.email_label")}</Text>
              <TextInput
                style={styles.input}
                value={formData.email}
                onChangeText={(text) => setFormData({ ...formData, email: text })}
                keyboardType="email-address"
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>{t("ContactPage.form.subject_label")}</Text>
              <TextInput
                style={styles.input}
                value={formData.subject}
                onChangeText={(text) => setFormData({ ...formData, subject: text })}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>{t("ContactPage.form.message_label")}</Text>
              <TextInput
                style={styles.textArea}
                value={formData.message}
                onChangeText={(text) => setFormData({ ...formData, message: text })}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>

            <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
              <Feather name="send" size={16} color="#fff" style={{ marginRight: 8 }} />
              <Text style={styles.submitButtonText}>
                {t("ContactPage.form.submit_button")}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              {t("ContactPage.additional_info.title")}
            </Text>
            <View style={styles.additionalInfo}>
              <Text style={styles.additionalInfoText}>
                {t("ContactPage.additional_info.point1")}
              </Text>
              <Text style={styles.additionalInfoText}>
                {t("ContactPage.additional_info.point2")}
              </Text>
              <Text style={styles.additionalInfoText}>
                {t("ContactPage.additional_info.point3")}
              </Text>
            </View>
          </View>
        </View>
        <Footer/>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 48,
  },
  header: {
    marginBottom: 64,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
    color: "#111827",
    fontFamily: "IntegralCF-Bold",
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "#6b7280",
  },
  card: {
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: 24,
  },
  infoItem: {
    flexDirection: "row",
    marginBottom: 20,
  },
  icon: {
    marginRight: 16,
    marginTop: 4,
  },
  infoText: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: "#111827",
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 2,
  },
  socialContainer: {
    flexDirection: "row",
    gap: 24,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },
  textArea: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    height: 120,
  },
  submitButton: {
    flexDirection: "row",
    backgroundColor: "#2563eb",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  additionalInfo: {
    gap: 16,
  },
  additionalInfoText: {
    fontSize: 14,
    color: "#6b7280",
    lineHeight: 22,
  },
});