import React from 'react';
import { Modal, View, Text, TouchableOpacity, Animated } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { router } from 'expo-router';
import { useCartStore } from '@/store/carts';
import { styles } from './payment.styles';

interface SuccessModalProps {
  visible: boolean;
  fadeAnim: Animated.Value;
  scaleAnim: Animated.Value;
  onClose: () => void;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({
  visible,
  fadeAnim,
  scaleAnim,
  onClose,
}) => {
  const { clearCart } = useCartStore();

  const handleContinueShopping = () => {
    clearCart();
    onClose();
    router.push("/");
  };

  return (
    <Modal visible={visible} transparent animationType="none">
      <Animated.View style={[styles.modalOverlay, { opacity: fadeAnim }]}>
        <Animated.View
          style={[
            styles.modalContent,
            { transform: [{ scale: scaleAnim }] },
          ]}
        >
          <View style={styles.successIcon}>
            <Icon name="check" size={40} color="#FFF" />
          </View>

          <Text style={styles.modalTitle}>Payment Successful!</Text>

          <View style={styles.successMessage}>
            <Text style={styles.successText}>
              Thank you for choosing <Text style={styles.brandText}>Shopco</Text>! Your
              order will be processed based on your delivery request.
            </Text>
          </View>

          <View style={styles.receiptBox}>
            <Text style={styles.receiptText}>Receipt sent to your email</Text>
          </View>

          <View style={styles.contactBox}>
            <Text style={styles.contactTitle}>Need help? Contact us:</Text>
            <Text style={styles.contactInfo}>+1929/460-3208</Text>
            <Text style={styles.contactInfo}>shopco@gmail.com</Text>
          </View>

          <TouchableOpacity
            style={styles.successButton}
            onPress={handleContinueShopping}
          >
            <Text style={styles.successButtonText}>Continue Shopping</Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
};