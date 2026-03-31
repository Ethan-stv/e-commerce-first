import { useAuthStore } from "@/store/auth";
import { Feather } from "@expo/vector-icons";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  FlatList,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface Review {
  id: number;
  productId: number;
  userId: number;
  userName: string;
  rating: number;
  reviewText: string;
  createdAt: string;
}

interface ReviewsProps {
  productId: number;
}

export default function Reviews({ productId }: ReviewsProps) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [sortBy, setSortBy] = useState("latest");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSortModalOpen, setIsSortModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({
    userName: "",
    rating: 0,
    reviewText: "",
  });
  const [error, setError] = useState<string | null>(null);
  const accessToken = useAuthStore((state) => state.accessToken);

  const {
    data: reviews = [],
    isLoading,
    error: fetchError,
  } = useQuery({
    queryKey: ["product-reviews", productId],
    queryFn: async () => {
      const response = await fetch(
        `http://localhost:5155/ProductRatings/GetAll?productId=${productId}`
      );
      if (!response.ok) throw new Error("Failed to fetch reviews");
      return response.json();
    },
  });

  const handleOpenModal = () => {
    if (!accessToken) {
      setError("Please login to write a review");
      return;
    }
    setIsModalOpen(true);
  };

  const handleSubmitReview = async () => {
    try {
      const response = await fetch("http://localhost:5155/ProductRatings/Add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          productId,
          userName: newReview.userName,
          rating: newReview.rating,
          reviewText: newReview.reviewText,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to submit review");
      }

      await queryClient.invalidateQueries({
        queryKey: ["product-reviews", productId],
      });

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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const sortOptions = [
    { value: "latest", label: t("reviews.sortOptions.latest") },
    { value: "oldest", label: t("reviews.sortOptions.oldest") },
    { value: "highest", label: t("reviews.sortOptions.highest") },
    { value: "lowest", label: t("reviews.sortOptions.lowest") },
  ];

  const sortReviews = (reviewsToSort: Review[]) => {
    const sorted = [...reviewsToSort];
    switch (sortBy) {
      case "latest":
        return sorted.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      case "oldest":
        return sorted.sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
      case "highest":
        return sorted.sort((a, b) => b.rating - a.rating);
      case "lowest":
        return sorted.sort((a, b) => a.rating - b.rating);
      default:
        return sorted;
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  if (fetchError) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{t("reviews.error")}</Text>
      </View>
    );
  }

  const renderReviewItem = ({ item }: { item: Review }) => (
    <View style={styles.reviewCard}>
      <View style={styles.reviewHeader}>
        <View style={styles.starsRow}>{renderStars(item.rating)}</View>
        <TouchableOpacity>
          <Feather name="more-horizontal" size={20} color="#9ca3af" />
        </TouchableOpacity>
      </View>

      <View style={styles.userInfo}>
        <Text style={styles.userName}>{item.userName}</Text>
        <Feather name="check-circle" size={16} color="#10b981" />
      </View>

      <Text style={styles.reviewText}>"{item.reviewText}"</Text>

      <Text style={styles.reviewDate}>
        {t("reviews.postedOn", { date: formatDate(item.createdAt) })}
      </Text>
    </View>
  );

  const renderListHeader = () => (
    <View>
      <Text style={styles.mainTitle}>{t("reviews.title")}</Text>

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.allReviewsText}>{t("reviews.allReviews")}</Text>
          <Text style={styles.reviewCount}>({reviews.length})</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.sortButton}
            onPress={() => setIsSortModalOpen(true)}
          >
            <Text style={styles.sortButtonText}>
              {sortOptions.find((opt) => opt.value === sortBy)?.label}
            </Text>
            <Feather name="chevron-down" size={16} color="#6b7280" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const renderListFooter = () => (
    <TouchableOpacity style={styles.loadMoreButton}>
      <Text style={styles.loadMoreText}>{t("reviews.loadMore")}</Text>
    </TouchableOpacity>
  );

  const renderEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>{t("reviews.noReviews")}</Text>
      <TouchableOpacity
        style={styles.writeButtonLarge}
        onPress={handleOpenModal}
      >
        <Text style={styles.writeButtonText}>{t("reviews.writeReview")}</Text>
      </TouchableOpacity>
    </View>
  );

  const sortedReviews = sortReviews(reviews);

  return (
    <View style={styles.container}>
      <FlatList
        data={sortedReviews}
        renderItem={renderReviewItem}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={renderListHeader}
        ListFooterComponent={reviews.length > 0 ? renderListFooter : null}
        ListEmptyComponent={renderEmptyComponent}
        contentContainerStyle={styles.listContentContainer}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
        nestedScrollEnabled={true}
      />

      <Modal
        visible={isModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsModalOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{t("reviews.writeReview")}</Text>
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

      <Modal
        visible={isSortModalOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setIsSortModalOpen(false)}
      >
        <View style={styles.sortModalOverlay}>
          <View style={styles.sortModalContent}>
            <View style={styles.sortModalHeader}>
              <Text style={styles.sortModalTitle}>Sort By</Text>
              <TouchableOpacity onPress={() => setIsSortModalOpen(false)}>
                <Feather name="x" size={24} color="#6b7280" />
              </TouchableOpacity>
            </View>

            {sortOptions.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={styles.sortOption}
                onPress={() => {
                  setSortBy(option.value);
                  setIsSortModalOpen(false);
                }}
              >
                <Text
                  style={[
                    styles.sortOptionText,
                    sortBy === option.value && styles.sortOptionTextActive,
                  ]}
                >
                  {option.label}
                </Text>
                {sortBy === option.value && (
                  <Feather name="check" size={20} color="#000" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  listContentContainer: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    flexGrow: 1,
  },
  mainTitle: {
    fontSize: 20,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 24,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    color: "#ef4444",
    fontSize: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
    flexWrap: "wrap",
    gap: 12,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  allReviewsText: {
    fontSize: 20,
    fontWeight: "bold",
  },
  reviewCount: {
    fontSize: 16,
    color: "#6b7280",
  },
  headerRight: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
  sortButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 8,
  },
  sortButtonText: {
    fontSize: 14,
    color: "#374151",
  },
  writeButton: {
    backgroundColor: "#000",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  writeButtonLarge: {
    backgroundColor: "#000",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
  },
  writeButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: 32,
  },
  emptyText: {
    fontSize: 16,
    color: "#6b7280",
    marginBottom: 16,
  },
  reviewCard: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  reviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  starsRow: {
    flexDirection: "row",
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
  },
  reviewText: {
    fontSize: 14,
    color: "#6b7280",
    lineHeight: 22,
    marginBottom: 12,
  },
  reviewDate: {
    fontSize: 12,
    color: "#9ca3af",
  },
  loadMoreButton: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: "center",
    marginTop: 16,
  },
  loadMoreText: {
    fontSize: 14,
    fontWeight: "600",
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
  },
  modalBody: {
    padding: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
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
  sortModalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  sortModalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 32,
  },
  sortModalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  sortModalTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  sortOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  sortOptionText: {
    fontSize: 16,
    color: "#374151",
  },
  sortOptionTextActive: {
    fontWeight: "600",
    color: "#000",
  },
});
