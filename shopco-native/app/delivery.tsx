import React from "react";
import { useTranslation } from "react-i18next";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Navbar from "@/components/layout/header/navbar";
import Footer from "@/components/footer";

export default function Delivery() {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Navbar />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>{t("delivery.title")}</Text>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>{t("delivery.howItWorks.title")}</Text>
            <View style={styles.stepsContainer}>
              {[1, 2, 3, 4].map((item) => (
                <View key={item} style={styles.stepItem}>
                  <View style={styles.stepNumber}>
                    <Text style={styles.stepNumberText}>{item}</Text>
                  </View>
                  <Text style={styles.stepText}>
                    {t(`delivery.howItWorks.steps.${item}`)}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              {t("delivery.shippingOptions.title")}
            </Text>
            <View style={styles.optionsContainer}>
              {["standard", "express", "international"].map((option) => (
                <View key={option} style={styles.optionItem}>
                  <Text style={styles.optionTitle}>
                    {t(`delivery.shippingOptions.${option}.title`)}
                  </Text>
                  <Text style={styles.optionDescription}>
                    {t(`delivery.shippingOptions.${option}.description`)}
                  </Text>
                  <Text style={styles.optionDetail}>
                    {t("delivery.deliveryTime")}:{" "}
                    {t(`delivery.shippingOptions.${option}.time`)}
                  </Text>
                  <Text style={styles.optionDetail}>
                    {t("delivery.cost")}:{" "}
                    {t(`delivery.shippingOptions.${option}.cost`)}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>{t("delivery.returns.title")}</Text>
            <Text style={styles.policyText}>{t("delivery.returns.policy")}</Text>
            <View style={styles.listContainer}>
              {[1, 2, 3].map((item) => (
                <View key={item} style={styles.listItem}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.listText}>
                    {t(`delivery.returns.items.${item}`)}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>{t("delivery.faq.title")}</Text>
            <View style={styles.faqContainer}>
              {[1, 2, 3, 4].map((item) => (
                <View key={item} style={styles.faqItem}>
                  <Text style={styles.faqQuestion}>
                    {t(`delivery.faq.questions.${item}.question`)}
                  </Text>
                  <Text style={styles.faqAnswer}>
                    {t(`delivery.faq.questions.${item}.answer`)}
                  </Text>
                </View>
              ))}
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
    backgroundColor: "#fff",
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 32,
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 24,
    color: "#000",
    fontFamily: "IntegralCF-Bold",
  },
  card: {
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#f3f4f6",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 16,
    color: "#000",
  },
  stepsContainer: {
    gap: 16,
  },
  stepItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 16,
  },
  stepNumber: {
    backgroundColor: "#000",
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
  },
  stepNumberText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  stepText: {
    flex: 1,
    fontSize: 16,
    color: "#374151",
    lineHeight: 24,
  },
  optionsContainer: {
    gap: 16,
  },
  optionItem: {
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: "500",
    marginBottom: 8,
    color: "#000",
  },
  optionDescription: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 8,
  },
  optionDetail: {
    fontSize: 13,
    color: "#9ca3af",
    marginTop: 4,
  },
  policyText: {
    fontSize: 16,
    color: "#374151",
    marginBottom: 16,
  },
  listContainer: {
    gap: 8,
  },
  listItem: {
    flexDirection: "row",
    gap: 8,
  },
  bullet: {
    fontSize: 16,
    color: "#000",
  },
  listText: {
    flex: 1,
    fontSize: 16,
    color: "#374151",
  },
  faqContainer: {
    gap: 16,
  },
  faqItem: {
    marginBottom: 8,
  },
  faqQuestion: {
    fontSize: 16,
    fontWeight: "500",
    color: "#000",
    marginBottom: 8,
  },
  faqAnswer: {
    fontSize: 14,
    color: "#6b7280",
    lineHeight: 22,
  },
});