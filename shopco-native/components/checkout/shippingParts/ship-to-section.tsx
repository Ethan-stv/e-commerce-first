import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ShippingFormData } from '@/types/shipping';
import { styles } from './shipping.styles';

interface ShipToSectionProps {
  formData: ShippingFormData;
}

export const ShipToSection: React.FC<ShipToSectionProps> = ({ formData }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Ship To</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.changeButton}>Change</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          {formData.firstName} {formData.lastName}
        </Text>
        <Text style={styles.infoText}>
          {formData.address}
          {formData.apartment && `, ${formData.apartment}`}
        </Text>
        <Text style={styles.infoText}>
          {formData.city}, {formData.postalCode}
        </Text>
        <Text style={styles.infoText}>
          {formData.country || "No country selected"}
        </Text>
        <Text style={[styles.infoText, styles.phoneText]}>
          {formData.phone}
        </Text>
      </View>
    </View>
  );
};