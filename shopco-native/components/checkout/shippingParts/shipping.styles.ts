import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 16,
    paddingTop: 30,
    backgroundColor: "#FFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  logo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  breadcrumb: {
    flexDirection: "row",
  },
  breadcrumbText: {
    fontSize: 14,
    color: "#6B7280",
  },
  breadcrumbActive: {
    color: "#000",
    fontWeight: "600",
  },
  content: {
    flex: 1,
  },
  leftColumn: {
    backgroundColor: "#FFF",
    marginTop: 8,
    padding: 20,
  },
  rightColumn: {
    backgroundColor: "#FFF",
    marginTop: 8,
    padding: 20,
  },
  section: {
    marginBottom: 24,
    gap: 10,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  changeButton: {
    fontSize: 14,
    color: "#6B7280",
  },
  infoBox: {
    backgroundColor: "#F3F4F6",
    padding: 16,
    borderRadius: 8,
  },
  infoText: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 4,
  },
  phoneText: {
    marginTop: 8,
    marginBottom: 0,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    marginTop: 16,
    paddingHorizontal: 20,
  },
  deliveryOption: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  deliveryOptionSelected: {
    borderColor: "#10B981",
    borderWidth: 2,
    backgroundColor: "#F0FDF4",
  },
  deliveryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  deliveryLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  radioSelected: {
    borderColor: "#10B981",
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#10B981",
  },
  deliveryName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
  },
  deliveryDescription: {
    fontSize: 14,
    color: "#6B7280",
  },
  deliveryPrice: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  deliveryDetails: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#D1FAE5",
  },
  detailsTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#047857",
    marginBottom: 12,
  },
  datesContainer: {
    gap: 8,
  },
  dateBox: {
    backgroundColor: "#ECFDF5",
    padding: 12,
    borderRadius: 6,
  },
  dateLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#047857",
    marginBottom: 4,
  },
  dateText: {
    fontSize: 13,
    color: "#065F46",
  },
  expressBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#D1FAE5",
    padding: 10,
    borderRadius: 6,
    marginTop: 8,
  },
  expressText: {
    fontSize: 12,
    color: "#047857",
    marginLeft: 6,
    flex: 1,
  },
  infoAlert: {
    flexDirection: "row",
    backgroundColor: "#EFF6FF",
    borderRadius: 8,
    padding: 12,
    marginTop: 16,
  },
  infoAlertContent: {
    flex: 1,
    marginLeft: 8,
  },
  infoAlertTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1E40AF",
    marginBottom: 4,
  },
  infoAlertText: {
    fontSize: 13,
    color: "#1E3A8A",
    lineHeight: 18,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 24,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
  },
  backButtonText: {
    marginLeft: 8,
    fontSize: 14,
    color: "#4B5563",
  },
  continueButton: {
    backgroundColor: "#15803D",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  continueButtonDisabled: {
    backgroundColor: "#D1D5DB",
  },
  continueButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },
  cartSection: {
    flex: 1,
  },
  cartTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 20,
  },
  emptyCart: {
    alignItems: "center",
    paddingVertical: 60,
  },
  emptyCartText: {
    fontSize: 16,
    color: "#6B7280",
    marginTop: 16,
  },
  cartItem: {
    flexDirection: "row",
    marginBottom: 20,
  },
  cartItemImageContainer: {
    position: "relative",
  },
  cartItemImage: {
    width: 64,
    height: 80,
    borderRadius: 8,
  },
  badge: {
    position: "absolute",
    top: -8,
    right: -8,
    backgroundColor: "#6B7280",
    borderRadius: 12,
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    color: "#FFF",
    fontSize: 12,
    fontWeight: "600",
  },
  cartItemDetails: {
    flex: 1,
    marginLeft: 12,
  },
  cartItemName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
  },
  cartItemMeta: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 2,
  },
  quantityControl: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  quantityButton: {
    width: 24,
    height: 24,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  quantityButtonText: {
    fontSize: 16,
    color: "#374151",
  },
  quantityText: {
    marginHorizontal: 12,
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  cartItemRight: {
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  cartItemPrice: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  removeButton: {
    padding: 4,
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 16,
  },
  totalsContainer: {
    marginBottom: 16,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  totalLabel: {
    fontSize: 14,
    color: "#6B7280",
  },
  totalValue: {
    fontSize: 14,
    color: "#111827",
  },
  totalLabelBold: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  totalValueBold: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  shippingDescription: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: -8,
    marginBottom: 8,
  },
  disclaimer: {
    fontSize: 12,
    color: "#6B7280",
    lineHeight: 16,
  },
});