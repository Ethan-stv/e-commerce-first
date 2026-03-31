import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useCartStore } from '@/store/carts';
import { DeliveryOption } from '@/types/shipping';
import { styles } from './shipping.styles';

interface ShippingCartProps {
  selectedOption?: DeliveryOption;
}

export const ShippingCart: React.FC<ShippingCartProps> = ({ selectedOption }) => {
  const { items, updateQuantity, removeItem } = useCartStore();

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.08;
  const shippingCost = selectedOption ? selectedOption.price : 0;
  const total = subtotal + tax + shippingCost;

  if (items.length === 0) {
    return (
      <View style={styles.emptyCart}>
        <Icon name="shopping-cart" size={48} color="#D1D5DB" />
        <Text style={styles.emptyCartText}>Your cart is empty</Text>
      </View>
    );
  }

  return (
    <View style={styles.cartSection}>
      <Text style={styles.cartTitle}>Your Cart</Text>

      {items.map((item) => (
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
            <Text style={styles.cartItemMeta}>
              Size: {item.size}
            </Text>
            <Text style={styles.cartItemMeta}>
              Color: {item.color}
            </Text>

            <View style={styles.quantityControl}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => updateQuantity(item.id, -1)}
              >
                <Text style={styles.quantityButtonText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.quantityText}>
                {item.quantity}
              </Text>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => updateQuantity(item.id, 1)}
              >
                <Text style={styles.quantityButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.cartItemRight}>
            <Text style={styles.cartItemPrice}>
              ${item.price.toFixed(2)}
            </Text>
            <TouchableOpacity
              onPress={() => removeItem(item.id)}
              style={styles.removeButton}
            >
              <Icon name="close" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
        </View>
      ))}

      <View style={styles.divider} />

      <View style={styles.totalsContainer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>
            Subtotal ({items.length} items)
          </Text>
          <Text style={styles.totalValue}>
            ${subtotal.toFixed(2)}
          </Text>
        </View>

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Tax</Text>
          <Text style={styles.totalValue}>${tax.toFixed(2)}</Text>
        </View>

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Shipping</Text>
          <Text style={styles.totalValue}>
            {shippingCost === 0
              ? "Free"
              : `$${shippingCost.toFixed(2)}`}
          </Text>
        </View>

        {selectedOption && (
          <Text style={styles.shippingDescription}>
            {selectedOption.name} ({selectedOption.description})
          </Text>
        )}

        <View style={styles.divider} />

        <View style={styles.totalRow}>
          <Text style={styles.totalLabelBold}>Total Orders:</Text>
          <Text style={styles.totalValueBold}>
            ${total.toFixed(2)}
          </Text>
        </View>
      </View>

      <Text style={styles.disclaimer}>
        The total amount you pay includes all applicable customs
        duties & taxes. We guarantee no additional charges on
        delivery.
      </Text>
    </View>
  );
};