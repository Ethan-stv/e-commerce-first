import React from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { PaymentFormData, ShippingInfo } from '@/types/payment';
import { styles } from './payment.styles';

interface BillingAddressSectionProps {
  useAlternativeAddress: boolean;
  formData: PaymentFormData;
  shippingInfo: ShippingInfo | null;
  onAddressToggle: (useAlt: boolean) => void;
  onInputChange: (name: string, value: string) => void;
}

export const BillingAddressSection: React.FC<BillingAddressSectionProps> = ({
  useAlternativeAddress,
  formData,
  shippingInfo,
  onAddressToggle,
  onInputChange,
}) => {
  const isAddressFieldDisabled = !useAlternativeAddress;

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Billing Address</Text>

      <View style={styles.checkboxGroup}>
        <TouchableOpacity
          style={styles.checkboxItem}
          onPress={() => onAddressToggle(false)}
        >
          <View
            style={[
              styles.checkbox,
              !useAlternativeAddress && styles.checkboxChecked,
            ]}
          >
            {!useAlternativeAddress && (
              <Icon name="check" size={16} color="#10B981" />
            )}
          </View>
          <Text style={styles.checkboxLabel}>
            Default (Same As Billing Address)
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.checkboxItem}
          onPress={() => onAddressToggle(true)}
        >
          <View
            style={[
              styles.checkbox,
              useAlternativeAddress && styles.checkboxChecked,
            ]}
          >
            {useAlternativeAddress && (
              <Icon name="check" size={16} color="#10B981" />
            )}
          </View>
          <Text style={styles.checkboxLabel}>
            Add An Alternative Delivery Address
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.form}>
        <View style={styles.inputContainer}>
          <Icon
            name="person"
            size={18}
            color="#9CA3AF"
            style={styles.inputIcon}
          />
          <TextInput
            style={[
              styles.input,
              isAddressFieldDisabled && styles.inputDisabled,
            ]}
            placeholder="Name"
            value={formData.name}
            onChangeText={(value) => onInputChange("name", value)}
            editable={!isAddressFieldDisabled}
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={styles.inputContainer}>
          <Icon
            name="email"
            size={18}
            color="#9CA3AF"
            style={styles.inputIcon}
          />
          <TextInput
            style={[
              styles.input,
              isAddressFieldDisabled && styles.inputDisabled,
            ]}
            placeholder="Email"
            value={formData.email}
            onChangeText={(value) => onInputChange("email", value)}
            editable={!isAddressFieldDisabled}
            keyboardType="email-address"
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={styles.inputContainer}>
          <Icon
            name="flag"
            size={18}
            color="#9CA3AF"
            style={styles.inputIcon}
          />
          <TextInput
            style={[
              styles.input,
              isAddressFieldDisabled && styles.inputDisabled,
            ]}
            placeholder="Country"
            value={formData.country}
            onChangeText={(value) => onInputChange("country", value)}
            editable={!isAddressFieldDisabled}
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={styles.inputContainer}>
          <Icon
            name="location-on"
            size={18}
            color="#9CA3AF"
            style={styles.inputIcon}
          />
          <TextInput
            style={[
              styles.input,
              isAddressFieldDisabled && styles.inputDisabled,
            ]}
            placeholder="Address Line 1"
            value={formData.addressLine1}
            onChangeText={(value) => onInputChange("addressLine1", value)}
            editable={!isAddressFieldDisabled}
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={styles.inputContainer}>
          <Icon
            name="location-on"
            size={18}
            color="#9CA3AF"
            style={styles.inputIcon}
          />
          <TextInput
            style={[
              styles.input,
              isAddressFieldDisabled && styles.inputDisabled,
            ]}
            placeholder="Address Line 2"
            value={formData.addressLine2}
            onChangeText={(value) => onInputChange("addressLine2", value)}
            editable={!isAddressFieldDisabled}
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={styles.inputContainer}>
          <Icon
            name="location-city"
            size={18}
            color="#9CA3AF"
            style={styles.inputIcon}
          />
          <TextInput
            style={[
              styles.input,
              isAddressFieldDisabled && styles.inputDisabled,
            ]}
            placeholder="City / Suburb"
            value={formData.citySuburb}
            onChangeText={(value) => onInputChange("citySuburb", value)}
            editable={!isAddressFieldDisabled}
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={styles.inputContainer}>
          <Icon
            name="markunread-mailbox"
            size={18}
            color="#9CA3AF"
            style={styles.inputIcon}
          />
          <TextInput
            style={[
              styles.input,
              isAddressFieldDisabled && styles.inputDisabled,
            ]}
            placeholder="Zip / Postcode"
            value={formData.zipPostcode}
            onChangeText={(value) => onInputChange("zipPostcode", value)}
            editable={!isAddressFieldDisabled}
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={styles.inputContainer}>
          <Icon
            name="phone"
            size={18}
            color="#9CA3AF"
            style={styles.inputIcon}
          />
          <TextInput
            style={[
              styles.input,
              isAddressFieldDisabled && styles.inputDisabled,
            ]}
            placeholder="Phone"
            value={formData.phone}
            onChangeText={(value) => onInputChange("phone", value)}
            editable={!isAddressFieldDisabled}
            keyboardType="phone-pad"
            placeholderTextColor="#9CA3AF"
          />
        </View>
      </View>
    </View>
  );
};