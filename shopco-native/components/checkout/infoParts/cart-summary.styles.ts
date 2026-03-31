import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  emptyCart: {
    alignItems: 'center',
    padding: 40,
  },
  emptyCartText: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 16,
  },
  cartItem: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  cartItemImageContainer: {
    position: 'relative',
  },
  cartItemImage: {
    width: 64,
    height: 80,
    borderRadius: 8,
  },
  badge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#6B7280',
    borderRadius: 12,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  cartItemDetails: {
    flex: 1,
    marginLeft: 12,
  },
  cartItemName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  cartItemMeta: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 2,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  quantityButton: {
    width: 24,
    height: 24,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButtonText: {
    fontSize: 16,
    color: '#374151',
  },
  quantityText: {
    marginHorizontal: 12,
    fontSize: 14,
    fontWeight: '600',
  },
  cartItemPrice: {
    fontSize: 16,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 16,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  totalLabel: {
    fontSize: 14,
    color: '#4B5563',
  },
  totalValue: {
    fontSize: 14,
    color: '#111827',
  },
  totalLabelBold: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  totalValueBold: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  disclaimer: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 12,
    lineHeight: 16,
  },
});