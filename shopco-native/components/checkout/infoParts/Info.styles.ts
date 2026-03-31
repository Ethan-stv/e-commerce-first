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
    marginTop: 16,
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
  section: {
    padding: 20,
    backgroundColor: "#FFF",
    marginTop: 8,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 20,
  },
  inputContainer: {
    position: "relative",
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 14,
    paddingLeft: 40,
    fontSize: 16,
    backgroundColor: "#FFF",
  },
  inputError: {
    borderColor: "#EF4444",
  },
  inputIcon: {
    position: "absolute",
    left: 12,
    top: 16,
    zIndex: 1,
  },
  inputIconRight: {
    position: "absolute",
    right: 12,
    top: 16,
    zIndex: 1,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
    marginTop: 10,
    gap: 12,
  },
  halfInputContainer: {
    flex: 1,
  },
  halfInput: {
    paddingLeft: 14,
  },
  errorText: {
    color: "#EF4444",
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  checkbox: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  checkboxBox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 4,
    marginRight: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxBoxChecked: {
    backgroundColor: "#10B981",
    borderColor: "#10B981",
  },
  checkboxLabel: {
    fontSize: 14,
    color: "#4B5563",
  },
  cartSection: {
    padding: 16,
    backgroundColor: "#FFF",
    marginTop: 8,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: "#FFF",
    marginTop: 8,
    marginBottom: 24,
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
});