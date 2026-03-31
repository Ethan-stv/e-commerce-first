import { Feather } from "@expo/vector-icons";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Dimensions,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuthStore } from "@/store/auth";

interface Review {
  id: number;
  userId: number;
  userName: string;
  rating: number;
  reviewText: string;
  createdAt: string;
}

const { width } = Dimensions.get("window");

export default function HappyCustomers() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({
    userName: "",
    rating: 0,
    reviewText: "",
  });
  const [error, setError] = useState<string | null>(null);
  const accessToken = useAuthStore((state) => state.accessToken);

  const {
    data: allReviews = [],
    isLoading,
    error: fetchError,
  } = useQuery({
    queryKey: ["site-reviews"],
    queryFn: async () => {
      const response = await fetch("http://localhost:5155/SiteRatings/GetAll");
      if (!response.ok) throw new Error("Failed to fetch reviews");
      return response.json();
    },
  });

  const displayedReviews = React.useMemo(() => {
    if (allReviews.length === 0) return [];
    
    const reviews = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % allReviews.length;
      reviews.push(allReviews[index]);
    }
    return reviews;
  }, [allReviews, currentIndex]);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % allReviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + allReviews.length) % allReviews.length);
  };

  const handleOpenModal = () => {
    if (!accessToken) {
      setError("Please login to write a review");
      return;
    }
    setIsModalOpen(true);
  };

  const handleSubmitReview = async () => {
    try {
      const response = await fetch("http://localhost:5155/SiteRatings/Add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          userName: newReview.userName,
          rating: newReview.rating,
          reviewText: newReview.reviewText,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to submit review");
      }

      await queryClient.invalidateQueries({ queryKey: ["site-reviews"] });

      setNewReview({ rating: 0, userName: "", reviewText: "" });
      setIsModalOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed");
    }
  };

  const renderStars = (rating: number, size = 16) => {
    return Array(5)
      .fill(0)
      .map((_, i) => (
        <Feather
          key={i}
          name="star"
          size={size}
          color={i < rating ? "#facc15" : "#d1d5db"}
          style={{ marginRight: 4 }}
        />
      ));
  };

  const renderRatingStars = (rating: number, isInteractive = false) => {
    return (
      <View style={styles.starsRow}>
        {Array(5)
          .fill(0)
          .map((_, i) => (
            <TouchableOpacity
              key={i}
              onPress={
                isInteractive
                  ? () => setNewReview({ ...newReview, rating: i + 1 })
                  : undefined
              }
              disabled={!isInteractive}
            >
              <Feather
                name="star"
                size={32}
                color={i < rating ? "#facc15" : "#d1d5db"}
                style={{ marginRight: 8 }}
              />
            </TouchableOpacity>
          ))}
      </View>
    );
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  if (fetchError) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>
          {t("customers.error")}: {fetchError.message}
        </Text>
      </View>
    );
  }

  if (allReviews.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.noReviewText}>{t("customers.no_review")}</Text>
        <TouchableOpacity style={styles.writeButton} onPress={handleOpenModal}>
          <Text style={styles.writeButtonText}>Write Review</Text>
        </TouchableOpacity>

        <Modal
          visible={isModalOpen}
          transparent
          animationType="fade"
          onRequestClose={() => setIsModalOpen(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>
                  {t("review.writeReview")}
                </Text>
                <TouchableOpacity onPress={() => setIsModalOpen(false)}>
                  <Feather name="x" size={24} color="#6b7280" />
                </TouchableOpacity>
              </View>

              <View style={styles.modalBody}>
                <Text style={styles.label}>{t("review.modal.yourName")}</Text>
                <TextInput
                  style={styles.input}
                  value={newReview.userName}
                  onChangeText={(text) =>
                    setNewReview({ ...newReview, userName: text })
                  }
                  placeholder={t("review.modal.namePlaceholder")}
                />

                <Text style={styles.label}>{t("review.modal.yourRating")}</Text>
                {renderRatingStars(newReview.rating, true)}

                <Text style={styles.label}>{t("review.modal.yourReview")}</Text>
                <TextInput
                  style={styles.textArea}
                  value={newReview.reviewText}
                  onChangeText={(text) =>
                    setNewReview({ ...newReview, reviewText: text })
                  }
                  placeholder={t("review.modal.reviewPlaceholder")}
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                />
              </View>

              <View style={styles.modalFooter}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => setIsModalOpen(false)}
                >
                  <Text style={styles.cancelButtonText}>
                    {t("review.modal.cancel")}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.submitButton,
                    (!newReview.rating || !newReview.reviewText) &&
                      styles.submitButtonDisabled,
                  ]}
                  onPress={handleSubmitReview}
                  disabled={!newReview.rating || !newReview.reviewText}
                >
                  <Text style={styles.submitButtonText}>
                    {t("review.modal.submit")}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{t("customers.our_customers")}</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.writeButton}
            onPress={handleOpenModal}
          >
            <Text style={styles.writeButtonText}>Write Review</Text>
          </TouchableOpacity>

          {allReviews.length > 3 && (
            <View style={styles.navigationButtons}>
              <TouchableOpacity style={styles.navButton} onPress={prevReview}>
                <Feather name="chevron-left" size={20} color="#6b7280" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.navButton} onPress={nextReview}>
                <Feather name="chevron-right" size={20} color="#6b7280" />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.reviewsContainer}
      >
        {displayedReviews.map((review: Review) => (
          <View key={review.id} style={styles.reviewCard}>
            <View style={styles.starsRow}>{renderStars(review.rating)}</View>

            <View style={styles.userInfo}>
              <Text style={styles.userName}>
                {review.userName || `User ${review.userId}`}
              </Text>
              <View style={styles.verifiedBadge}>
                <Feather name="check" size={12} color="#fff" />
              </View>
            </View>

            <Text style={styles.reviewText}>{review.reviewText}</Text>
          </View>
        ))}
      </ScrollView>

      <Modal
        visible={isModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsModalOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{t("review.writeReview")}</Text>
              <TouchableOpacity onPress={() => setIsModalOpen(false)}>
                <Feather name="x" size={24} color="#6b7280" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              <Text style={styles.label}>{t("review.modal.yourName")}</Text>
              <TextInput
                style={styles.input}
                value={newReview.userName}
                onChangeText={(text) =>
                  setNewReview({ ...newReview, userName: text })
                }
                placeholder={t("review.modal.namePlaceholder")}
              />

              <Text style={styles.label}>{t("review.modal.yourRating")}</Text>
              {renderRatingStars(newReview.rating, true)}

              <Text style={styles.label}>{t("review.modal.yourReview")}</Text>
              <TextInput
                style={styles.textArea}
                value={newReview.reviewText}
                onChangeText={(text) =>
                  setNewReview({ ...newReview, reviewText: text })
                }
                placeholder={t("review.modal.reviewPlaceholder")}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setIsModalOpen(false)}
              >
                <Text style={styles.cancelButtonText}>
                  {t("review.modal.cancel")}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.submitButton,
                  (!newReview.rating || !newReview.reviewText) &&
                    styles.submitButtonDisabled,
                ]}
                onPress={handleSubmitReview}
                disabled={!newReview.rating || !newReview.reviewText}
              >
                <Text style={styles.submitButtonText}>
                  {t("review.modal.submit")}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    paddingVertical: 32,
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
    flexWrap: "wrap",
    gap: 12,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000",
    fontFamily: "IntegralCF-Bold",
  },
  writeButton: {
    backgroundColor: "#000",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  writeButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  navigationButtons: {
    flexDirection: "row",
    gap: 8,
  },
  navButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    justifyContent: "center",
    alignItems: "center",
  },
  reviewsContainer: {
    paddingRight: 16,
  },
  reviewCard: {
    width: width * 0.85,
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#f3f4f6",
    marginRight: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  starsRow: {
    flexDirection: "row",
    marginBottom: 16,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  userName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
  },
  verifiedBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#10b981",
    justifyContent: "center",
    alignItems: "center",
  },
  reviewText: {
    fontSize: 14,
    color: "#6b7280",
    lineHeight: 22,
  },
  noReviewText: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
    marginBottom: 24,
  },
  errorText: {
    fontSize: 16,
    color: "#ef4444",
    textAlign: "center",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 16,
    width: "100%",
    maxWidth: 500,
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
  },
  modalBody: {
    padding: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000",
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    borderWidth: 2,
    borderColor: "#e5e7eb",
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    marginBottom: 16,
  },
  textArea: {
    borderWidth: 2,
    borderColor: "#e5e7eb",
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    height: 100,
    marginBottom: 16,
  },
  modalFooter: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#f3f4f6",
  },
  cancelButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  cancelButtonText: {
    fontSize: 14,
    color: "#000",
    fontWeight: "600",
  },
  submitButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: "#000",
  },
  submitButtonDisabled: {
    backgroundColor: "#9ca3af",
  },
  submitButtonText: {
    fontSize: 14,
    color: "#fff",
    fontWeight: "600",
  },
});