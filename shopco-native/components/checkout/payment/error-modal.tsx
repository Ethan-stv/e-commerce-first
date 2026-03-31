import React from 'react';
import { Modal, View, Text, TouchableOpacity, Animated } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { styles } from './payment.styles';

interface ErrorModalProps {
  visible: boolean;
  fadeAnim: Animated.Value;
  scaleAnim: Animated.Value;
  onRetry: () => void;
  onBack: () => void;
}

export const ErrorModal: React.FC<ErrorModalProps> = ({
  visible,
  fadeAnim,
  scaleAnim,
  onRetry,
  onBack,
}) => {
  return (
    <Modal visible={visible} transparent animationType="none">
      <Animated.View style={[styles.modalOverlay, { opacity: fadeAnim }]}>
        <Animated.View
          style={[
            styles.modalContent,
            { transform: [{ scale: scaleAnim }] },
          ]}
        >
          <View style={styles.errorIcon}>
            <Icon name="close" size={40} color="#FFF" />
          </View>

          <Text style={styles.modalTitleError}>Payment Failed</Text>
          <Text style={styles.errorSubtitle}>
            Unfortunately, your order cannot be completed.
          </Text>

          <View style={styles.errorBox}>
            <Icon name="warning" size={24} color="#DC2626" />
            <Text style={styles.errorText}>
              Please ensure that the billing address you provided matches the
              one where your debit/credit card is registered. Alternatively,
              please try a different payment method.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={onRetry}
          >
            <Text style={styles.retryButtonText}>Try Again</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.backButton}
            onPress={onBack}
          >
            <Text style={styles.backButtonText}>Back To My Orders</Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
};