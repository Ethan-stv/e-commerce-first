import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Footer() {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");

  const companyLinks = ["about", "features", "works", "career"];
  const helpLinks = ["support", "delivery", "terms", "privacy"];
  const faqLinks = ["account", "deliveries", "orders", "payments"];
  const resourcesLinks = ["ebooks", "tutorial", "blog", "youtube"];

  const handleSubscribe = () => {
    console.log("Subscribe email:", email);
  };

  const handleSocialPress = (platform: string) => {
    console.log(`${platform} pressed`);
  };

  const handleLinkPress = (link: string) => {
    console.log(`Link pressed: ${link}`);
  };

  return (
    <View style={styles.footer}>
      <View style={styles.newsletterWrapper}>
        <View style={styles.newsletterCard}>
          <View style={styles.newsletterContent}>
            <View style={styles.newsletterText}>
              <Text style={styles.newsletterTitle}>
                {t("footer.newsletter.titleLine1")}
              </Text>
              <Text style={styles.newsletterTitle}>
                {t("footer.newsletter.titleLine2")}
              </Text>
            </View>

            <View style={styles.newsletterForm}>
              <View style={styles.inputWrapper}>
                <Feather
                  name="mail"
                  size={20}
                  color="#999"
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder={t("footer.newsletter.placeholder")}
                  placeholderTextColor="#999"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
              <TouchableOpacity
                style={styles.subscribeButton}
                onPress={handleSubscribe}
              >
                <Text style={styles.subscribeButtonText}>
                  {t("footer.newsletter.button")}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.mainContent}>
        <View style={styles.aboutSection}>
          <Text style={styles.brandTitle}>
            {t("footer.aboutSection.title")}
          </Text>
          <Text style={styles.aboutText}>
            {t("footer.aboutSection.description")}
          </Text>
          <View style={styles.socialIcons}>
            <TouchableOpacity
              style={[styles.socialButton, styles.socialButtonWhite]}
              onPress={() => handleSocialPress("Twitter")}
              accessibilityLabel={t("footer.social.twitter")}
            >
              <Feather name="twitter" size={20} color="#000" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.socialButton, styles.socialButtonBlack]}
              onPress={() => handleSocialPress("Facebook")}
              accessibilityLabel={t("footer.social.facebook")}
            >
              <Feather name="facebook" size={20} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.socialButton, styles.socialButtonWhite]}
              onPress={() => handleSocialPress("Instagram")}
              accessibilityLabel={t("footer.social.instagram")}
            >
              <Feather name="instagram" size={20} color="#000" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.socialButton, styles.socialButtonWhite]}
              onPress={() => handleSocialPress("Github")}
              accessibilityLabel={t("footer.social.github")}
            >
              <Feather name="github" size={20} color="#000" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.linksContainer}>
          <View style={styles.linkColumn}>
            <Text style={styles.linkTitle}>
              {t("footer.links.company.title")}
            </Text>
            {companyLinks.map((link) => (
              <TouchableOpacity
                key={link}
                style={styles.linkItem}
                onPress={() => handleLinkPress(link)}
              >
                <Text style={styles.linkText}>
                  {t(`footer.links.company.${link}`)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.linkColumn}>
            <Text style={styles.linkTitle}>{t("footer.links.help.title")}</Text>
            {helpLinks.map((link) => (
              <TouchableOpacity
                key={link}
                style={styles.linkItem}
                onPress={() => handleLinkPress(link)}
              >
                <Text style={styles.linkText}>
                  {t(`footer.links.help.${link}`)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.linkColumn}>
            <Text style={styles.linkTitle}>{t("footer.links.faq.title")}</Text>
            {faqLinks.map((link) => (
              <TouchableOpacity
                key={link}
                style={styles.linkItem}
                onPress={() => handleLinkPress(link)}
              >
                <Text style={styles.linkText}>
                  {t(`footer.links.faq.${link}`)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.linkColumn}>
            <Text style={styles.linkTitle}>
              {t("footer.links.resources.title")}
            </Text>
            {resourcesLinks.map((link) => (
              <TouchableOpacity
                key={link}
                style={styles.linkItem}
                onPress={() => handleLinkPress(link)}
              >
                <Text style={styles.linkText}>
                  {t(`footer.links.resources.${link}`)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      <View style={styles.copyrightSection}>
        <View style={styles.divider} />
        <Text style={styles.copyrightText}>{t("footer.copyright")}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    marginTop: 80,
  },
  newsletterWrapper: {
    position: "relative",
    zIndex: 10,
    paddingHorizontal: 16,
    marginBottom: -80,
  },
  newsletterCard: {
    backgroundColor: "#000",
    borderRadius: 20,
    padding: 32,
  },
  newsletterContent: {
    gap: 24,
  },
  newsletterText: {
    gap: 8,
  },
  newsletterTitle: {
    color: "#fff",
    fontSize: 28,
    fontFamily: "IntegralCF-Bold",
    textAlign: "center",
    lineHeight: 36,
  },
  newsletterForm: {
    gap: 16,
  },
  inputWrapper: {
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingHorizontal: 16,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 14,
    color: "#000",
    fontFamily: "Satoshi-Regular",
  },
  subscribeButton: {
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingVertical: 14,
    alignItems: "center",
  },
  subscribeButtonText: {
    color: "#000",
    fontSize: 14,
    fontFamily: "Satoshi-Medium",
  },
  mainContent: {
    backgroundColor: "#F0F0F0",
    paddingTop: 120,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  aboutSection: {
    marginBottom: 32,
    gap: 24,
  },
  brandTitle: {
    fontSize: 32,
    fontFamily: "IntegralCF-Bold",
    color: "#000",
  },
  aboutText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 22,
    fontFamily: "Satoshi-Regular",
  },
  socialIcons: {
    flexDirection: "row",
    gap: 12,
  },
  socialButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  socialButtonWhite: {
    backgroundColor: "#fff",
  },
  socialButtonBlack: {
    backgroundColor: "#000",
  },
  linksContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 24,
  },
  linkColumn: {
    minWidth: "45%",
    gap: 16,
  },
  linkTitle: {
    fontSize: 14,
    fontFamily: "Satoshi-Bold",
    color: "#000",
    marginBottom: 8,
  },
  linkItem: {
    marginBottom: 8,
  },
  linkText: {
    fontSize: 14,
    color: "#666",
    fontFamily: "Satoshi-Regular",
  },
  copyrightSection: {
    backgroundColor: "#F0F0F0",
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  divider: {
    height: 1,
    backgroundColor: "#D1D1D1",
    marginBottom: 24,
  },
  copyrightText: {
    fontSize: 12,
    color: "#999",
    textAlign: "center",
    fontFamily: "Satoshi-Regular",
  },
});
