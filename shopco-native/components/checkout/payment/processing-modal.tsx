import React from 'react';
import { Modal, View, Text, Animated } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { styles } from './payment.styles';

interface ProcessingModalProps {
  visible: boolean;
  fadeAnim: Animated.Value;
  scaleAnim: Animated.Value;
}

export const ProcessingModal: React.FC<ProcessingModalProps> = ({
  visible,
  fadeAnim,
  scaleAnim,
}) => {
  return (
    <Modal visible={visible} transparent animationType="none">
      <Animated.View style={[styles.modalOverlay, { opacity: fadeAnim }]}>
        <Animated.View
          style={[
            styles.processingContent,
            { transform: [{ scale: scaleAnim }] },
          ]}
        >
          <View style={styles.processingSpinner}>
            <Icon name="refresh" size={48} color="#3B82F6" />
          </View>

          <Text style={styles.processingTitle}>Processing Payment</Text>
          <Text style={styles.processingText}>
            Please wait while we process your payment securely...
          </Text>

          <View style={styles.dotsContainer}>
            <View style={[styles.dot, styles.dot1]} />
            <View style={[styles.dot, styles.dot2]} />
            <View style={[styles.dot, styles.dot3]} />
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
};