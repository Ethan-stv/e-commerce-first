import React from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import { PaymentFormData } from '@/types/payment';
import { styles } from './payment.styles';

interface PaymentSectionProps {
  formData: PaymentFormData;
  isFormComplete: boolean;
  onInputChange: (name: string, value: string) => void;
  onSubmit: () => void;
}

export const PaymentSection: React.FC<PaymentSectionProps> = ({
  formData,
  isFormComplete,
  onInputChange,
  onSubmit,
}) => {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Payment</Text>
      <Text style={styles.sectionSubtitle}>
        Please Choose Your Payment Method
      </Text>

      <View style={styles.paymentMethods}>
        <View style={styles.paymentMethod}>
          <Text style={styles.paymentMethodText}>💳 AMEX</Text>
        </View>
        <View style={styles.paymentMethod}>
          <Text style={styles.paymentMethodText}>💳 VISA</Text>
        </View>
        <View style={styles.paymentMethod}>
          <Text style={styles.paymentMethodText}>💳 Master</Text>
        </View>
        <View style={styles.paymentMethod}>
          <Text style={styles.paymentMethodText}>💰 PayPal</Text>
        </View>
      </View>

      <View style={styles.form}>
        <View>
          <Text style={styles.label}>Card Number*</Text>
          <TextInput
            style={styles.inputCard}
            placeholder="1234 5678 9012 3456"
            value={formData.cardNumber}
            onChangeText={(value) => onInputChange("cardNumber", value)}
            keyboardType="numeric"
            maxLength={19}
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={styles.row}>
          <View style={styles.halfWidth}>
            <Text style={styles.label}>Expiry Date*</Text>
            <View style={styles.expiryRow}>
              <TextInput
                style={[styles.inputCard, styles.expiryInput]}
                placeholder="MM"
                value={formData.expiryMonth}
                onChangeText={(value) => onInputChange("expiryMonth", value)}
                keyboardType="numeric"
                maxLength={2}
                placeholderTextColor="#9CA3AF"
              />
              <TextInput
                style={[styles.inputCard, styles.expiryInput]}
                placeholder="YYYY"
                value={formData.expiryYear}
                onChangeText={(value) => onInputChange("expiryYear", value)}
                keyboardType="numeric"
                maxLength={4}
                placeholderTextColor="#9CA3AF"
              />
            </View>
          </View>

          <View style={styles.halfWidth}>
            <Text style={styles.label}>Security Code*</Text>
            <TextInput
              style={styles.inputCard}
              placeholder="•••"
              value={formData.securityCode}
              onChangeText={(value) => onInputChange("securityCode", value)}
              keyboardType="numeric"
              maxLength={3}
              secureTextEntry
              placeholderTextColor="#9CA3AF"
            />
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={[
          styles.submitButton,
          !isFormComplete && styles.submitButtonDisabled,
        ]}
        onPress={onSubmit}
        disabled={!isFormComplete}
      >
        <Text style={styles.submitButtonText}>Pay And Place Order</Text>
      </TouchableOpacity>

      <Text style={styles.disclaimer}>
        By Clicking On 'Pay And Place Order' You Agree (I) To Make Your
        Purchase From Global-E As Merchant Of Record For This
        Transaction, Subject To Global-E's Terms Of Sale; (II) That Your
        Information Will Be Handled By Global-E In Accordance With The
        Global-E Privacy Policy And (III) That Global-E Will Share Your
        Information (Excluding The Payment Details) With Shopco.
      </Text>
    </View>
  );
};