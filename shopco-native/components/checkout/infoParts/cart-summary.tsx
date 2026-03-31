import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useCartStore } from '@/store/carts';
import { styles } from './cart-summary.styles';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  size: string;
  color: string;
  image?: string;
}

interface CartSummaryProps {
  items: CartItem[];
  updateQuantity: (id: string, quantity: number) => void;
}

export const CartSummary: React.FC<CartSummaryProps> = ({ items, updateQuantity }) => {
  const subtotal = items.reduce(
    (sum: number, item: CartItem) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1;
  const shipping = subtotal > 0 ? 15 : 0;
  const total = subtotal + tax + shipping;

  if (items.length === 0) {
    return (
      <View style={styles.emptyCart}>
        <Icon name="shopping-bag" size={48} color="#D1D5DB" />
        <Text style={styles.emptyCartText}>Your cart is empty</Text>
      </View>
    );
  }

  return (
    <>
      {items.map((item: CartItem) => (
        <View key={item.id} style={styles.cartItem}>
          <View style={styles.cartItemImageContainer}>
            <Image
              source={{
                uri: item.image
                  ? item.image.replace(".svg", ".png")
                  : "https://via.placeholder.com/100",
              }}
              style={styles.cartItemImage}
            />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{item.quantity}</Text>
            </View>
          </View>

          <View style={styles.cartItemDetails}>
            <Text style={styles.cartItemName}>{item.name}</Text>
            <Text style={styles.cartItemMeta}>Size: {item.size}</Text>
            <Text style={styles.cartItemMeta}>Color: {item.color}</Text>

            <View style={styles.quantityControl}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => updateQuantity(item.id, -1)}
              >
                <Text style={styles.quantityButtonText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.quantityText}>{item.quantity}</Text>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => updateQuantity(item.id, 1)}
              >
                <Text style={styles.quantityButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.cartItemPrice}>
            ${item.price.toFixed(2)}
          </Text>
        </View>
      ))}

      <View style={styles.divider} />
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Subtotal ({items.length})</Text>
        <Text style={styles.totalValue}>${subtotal.toFixed(2)}</Text>
      </View>
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Tax</Text>
        <Text style={styles.totalValue}>${tax.toFixed(2)}</Text>
      </View>
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Shipping</Text>
        <Text style={styles.totalValue}>
          {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
        </Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.totalRow}>
        <Text style={styles.totalLabelBold}>Total Orders:</Text>
        <Text style={styles.totalValueBold}>${total.toFixed(2)}</Text>
      </View>
      <Text style={styles.disclaimer}>
        The total amount you pay includes all applicable customs duties
        & taxes. We guarantee no additional charges on delivery
      </Text>
    </>
  );
};