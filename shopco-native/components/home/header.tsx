import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Animated,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Header() {
  const { t } = useTranslation();
  const [fadeAnims] = useState({
    title1: new Animated.Value(0),
    title2: new Animated.Value(0),
    title3: new Animated.Value(0),
    description: new Animated.Value(0),
    button: new Animated.Value(0),
    stats: new Animated.Value(0),
    image: new Animated.Value(0),
  });

  const [translateAnims] = useState({
    title1: new Animated.Value(24),
    title2: new Animated.Value(24),
    title3: new Animated.Value(24),
    description: new Animated.Value(24),
    button: new Animated.Value(24),
    stats: new Animated.Value(24),
    image: new Animated.Value(32),
  });

  useEffect(() => {
    const animations = [
      { fade: fadeAnims.title1, translate: translateAnims.title1, delay: 0 },
      { fade: fadeAnims.title2, translate: translateAnims.title2, delay: 200 },
      { fade: fadeAnims.title3, translate: translateAnims.title3, delay: 400 },
      {
        fade: fadeAnims.description,
        translate: translateAnims.description,
        delay: 600,
      },
      { fade: fadeAnims.button, translate: translateAnims.button, delay: 800 },
      { fade: fadeAnims.stats, translate: translateAnims.stats, delay: 1000 },
      { fade: fadeAnims.image, translate: translateAnims.image, delay: 1200 },
    ];

    const animationSequence = animations.map(({ fade, translate, delay }) =>
      Animated.parallel([
        Animated.timing(fade, {
          toValue: 1,
          duration: 800,
          delay,
          useNativeDriver: true,
        }),
        Animated.timing(translate, {
          toValue: 0,
          duration: 800,
          delay,
          useNativeDriver: true,
        }),
      ])
    );

    Animated.stagger(0, animationSequence).start();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.textSection}>
          <Animated.View
            style={[
              {
                opacity: fadeAnims.title1,
                transform: [{ translateY: translateAnims.title1 }],
              },
            ]}
          >
            <Text style={styles.title}>{t("header.title_line1")}</Text>
          </Animated.View>

          {t("header.title_line2") && (
            <Animated.View
              style={[
                styles.titleSpacing,
                {
                  opacity: fadeAnims.title2,
                  transform: [{ translateY: translateAnims.title2 }],
                },
              ]}
            >
              <Text style={styles.title}>{t("header.title_line2")}</Text>
            </Animated.View>
          )}

          {t("header.title_line3") && (
            <Animated.View
              style={[
                styles.titleSpacingSmall,
                {
                  opacity: fadeAnims.title3,
                  transform: [{ translateY: translateAnims.title3 }],
                },
              ]}
            >
              <Text style={styles.title}>{t("header.title_line3")}</Text>
            </Animated.View>
          )}

          <Animated.View
            style={[
              styles.descriptionContainer,
              {
                opacity: fadeAnims.description,
                transform: [{ translateY: translateAnims.description }],
              },
            ]}
          >
            <Text style={styles.description}>{t("header.description")}</Text>
          </Animated.View>

          <Animated.View
            style={[
              styles.buttonContainer,
              {
                opacity: fadeAnims.button,
                transform: [{ translateY: translateAnims.button }],
              },
            ]}
          >
            <TouchableOpacity
              style={styles.button}
              onPress={() => router.push("/shop")}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>{t("header.shop_now")}</Text>
            </TouchableOpacity>
          </Animated.View>

          <Animated.View
            style={[
              styles.statsWrapper,
              {
                opacity: fadeAnims.stats,
                transform: [{ translateY: translateAnims.stats }],
              },
            ]}
          >
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>
                  {t("header.stats.brands_number")}
                </Text>
                <Text style={styles.statLabel}>
                  {t("header.stats.brands_label")}
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>
                  {t("header.stats.products_number")}
                </Text>
                <Text style={styles.statLabel}>
                  {t("header.stats.products_label")}
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>
                  {t("header.stats.customers_number")}
                </Text>
                <Text style={styles.statLabel}>
                  {t("header.stats.customers_label")}
                </Text>
              </View>
            </View>
          </Animated.View>
        </View>

        <Animated.View
          style={[
            styles.imageContainer,
            {
              opacity: fadeAnims.image,
              transform: [{ translateY: translateAnims.image }],
            },
          ]}
        >
          <Image
            source={require("../../assets/images/man.png")}
            style={styles.image}
            resizeMode="contain"
          />
        </Animated.View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 48,
  },
  textSection: {
    width: "100%",
  },
  title: {
    fontSize: 36,
    fontFamily: "IntegralCF-Bold",
    color: "#000000",
    textAlign: "center",
    lineHeight: 44,
  },
  titleSpacing: {
    marginTop: 16,
  },
  titleSpacingSmall: {
    marginTop: 12,
  },
  descriptionContainer: {
    marginTop: 24,
  },
  description: {
    fontSize: 16,
    fontFamily: "Satoshi-Regular",
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 24,
  },
  buttonContainer: {
    marginTop: 24,
    alignItems: "center",
  },
  button: {
    backgroundColor: "#000000",
    paddingHorizontal: 48,
    paddingVertical: 12,
    borderRadius: 25,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontFamily: "Satoshi-Medium",
  },
  statsWrapper: {
    marginTop: 32,
  },
  statsContainer: {
    paddingTop: 32,
  },
  statItem: {
    alignItems: "center",
    marginBottom: 24,
  },
  statNumber: {
    fontSize: 28,
    fontFamily: "Satoshi-Bold",
    color: "#000000",
  },
  statLabel: {
    fontSize: 14,
    fontFamily: "Satoshi-Regular",
    color: "#6B7280",
    marginTop: 4,
  },
  imageContainer: {
    marginTop: 22,
    marginBottom: -48,
    alignItems: "center",
  },
  image: {
    width: 300,
    height: 400,
  },
});
