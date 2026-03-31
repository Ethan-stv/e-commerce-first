import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { styles } from './shipping.styles';

interface ContactSectionProps {
  email: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ email }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Contact</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.changeButton}>Change</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          {email || "No email provided"}
        </Text>
      </View>
    </View>
  );
};