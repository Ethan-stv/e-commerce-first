import React, { useState, useEffect } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

import { useCartStore } from '@/store/carts';
import { ShippingFormData, SavedFormData, DeliveryOption, EstimatedDates } from '@/types/shipping';
import { calculateDeliveryOptions } from '@/utils/shipping-calculations';
import { ContactSection } from './shippingParts/contact-section';
import { ShipToSection } from './shippingParts/ship-to-section';
import { DeliveryOptionsSection } from './shippingParts/delivery-options-section';
import { ShippingCart } from './shippingParts/shipping-cart';
import { styles } from './shippingParts/shipping.styles';
import { router } from 'expo-router';

export default function ShippingPage() {
  const navigation = useNavigation();
  const { items } = useCartStore();

  const [formData, setFormData] = useState<ShippingFormData>({
    country: "",
    firstName: "",
    lastName: "",
    company: "",
    address: "",
    apartment: "",
    postalCode: "",
    city: "",
    phone: "",
  });

  const [email, setEmail] = useState("");
  const [selectedDelivery, setSelectedDelivery] = useState("");
  const [deliveryOptions, setDeliveryOptions] = useState<DeliveryOption[]>([]);
  const [estimatedDates, setEstimatedDates] = useState<EstimatedDates>({
    standard: [],
    express: [],
  });

  useEffect(() => {
    const loadShippingInfo = async () => {
      try {
        const savedData = await AsyncStorage.getItem("shippingInfo");
        if (savedData) {
          const parsedData: SavedFormData = JSON.parse(savedData);
          setEmail(parsedData.email);
          setFormData(parsedData.formData);
        }
      } catch (error) {
        console.error("Error loading shipping data:", error);
      }
    };

    loadShippingInfo();
  }, []);

  useEffect(() => {
    if (formData.country) {
      const { options, estimatedDates: dates } = calculateDeliveryOptions(formData.country);
      setDeliveryOptions(options);
      setEstimatedDates(dates);
    }
  }, [formData.country]);

  const selectedOption = deliveryOptions.find(
    (opt) => opt.id === selectedDelivery
  );

  const isFormValid =
    formData.firstName &&
    formData.lastName &&
    formData.address &&
    formData.city &&
    formData.postalCode &&
    email &&
    selectedDelivery;

  const handleContinue = async () => {
    if (isFormValid) {
      try {
        await AsyncStorage.setItem(
          "selectedShipping",
          JSON.stringify({
            option: selectedOption,
            total: calculateTotal(),
          })
        );
        router.push("/payment");
      } catch (error) {
        console.error("Error saving shipping option:", error);
      }
    }
  };

  const calculateTotal = () => {
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const tax = subtotal * 0.08;
    const shippingCost = selectedOption ? selectedOption.price : 0;
    return subtotal + tax + shippingCost;
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.logo}>shopco</Text>
          <View style={styles.breadcrumb}>
            <Text style={styles.breadcrumbText}>Cart / Info / </Text>
            <Text style={[styles.breadcrumbText, styles.breadcrumbActive]}>
              Shipping
            </Text>
            <Text style={styles.breadcrumbText}> / Payment</Text>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.leftColumn}>
            <ContactSection email={email} />
            <ShipToSection formData={formData} />
            
            <DeliveryOptionsSection
              deliveryOptions={deliveryOptions}
              selectedDelivery={selectedDelivery}
              estimatedDates={estimatedDates}
              formData={formData}
              onSelectDelivery={setSelectedDelivery}
            />

            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => navigation.goBack()}
              >
                <Icon name="arrow-back" size={20} color="#4B5563" />
                <Text style={styles.backButtonText}>Return To Information</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.continueButton,
                  !isFormValid && styles.continueButtonDisabled,
                ]}
                onPress={handleContinue}
                disabled={!isFormValid}
              >
                <Text style={styles.continueButtonText}>
                  Continue To Payment
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.rightColumn}>
            <ShippingCart selectedOption={selectedOption} />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}