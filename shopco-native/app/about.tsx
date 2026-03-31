import Footer from "@/components/footer";
import Navbar from "@/components/layout/header/navbar";
import React from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function About() {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Navbar />
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <Text style={styles.title}>{t("aboutPage.title")}</Text>
          <View style={styles.paragraphsContainer}>
            {Array.from({ length: 11 }, (_, i) => (
              <Text key={i} style={styles.paragraph}>
                {t(`aboutPage.paragraphs.p${i + 1}`)}
              </Text>
            ))}
          </View>
        </View>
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
  content: {
    maxWidth: 896,
    marginHorizontal: "auto",
    paddingHorizontal: 16,
    paddingVertical: 48,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 32,
    color: "#000",
    fontFamily: "IntegralCF-Bold",
  },
  paragraphsContainer: {
    gap: 24,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 28,
    color: "#6b7280",
    textAlign: "center",
    marginBottom: 24,
  },
});
