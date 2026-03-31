import React, { useState, useEffect } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

import { useCartStore } from '@/store/carts';
import { FormData } from '@/types/info';
import { countries } from '@/data/countries';
import { CountryPickerModal } from './infoParts/country-picker-modal';
import { CartSummary } from './infoParts/cart-summary';
import { useFormValidation } from '@/hooks/use-form-validation';
import { styles } from './infoParts/Info.styles';
import { router } from 'expo-router';

export default function Info() {
  const navigation = useNavigation();
  const { items, updateQuantity } = useCartStore();

  const [email, setEmail] = useState("");
  const [saveInfo, setSaveInfo] = useState(false);
  const [formData, setFormData] = useState<FormData>({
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

  const [phoneCode, setPhoneCode] = useState<string>("");
  const { errors, isFormValid, touched, handleBlur, shouldShowError, setTouched } = useFormValidation(email, formData);

  // Phone code effect
  useEffect(() => {
    if (formData.country) {
      const selectedCountry = countries.find(
        (c) => c.code === formData.country
      );
      if (selectedCountry) {
        setPhoneCode(selectedCountry.phoneCode);

        if (
          formData.phone &&
          !formData.phone.startsWith(selectedCountry.phoneCode)
        ) {
          const phoneWithoutCode = formData.phone.replace(/^\+\d+\s?/, "");
          setFormData((prev) => ({
            ...prev,
            phone: `${selectedCountry.phoneCode} ${phoneWithoutCode}`,
          }));
        } else if (!formData.phone) {
          setFormData((prev) => ({
            ...prev,
            phone: `${selectedCountry.phoneCode} `,
          }));
        }
      }
    }
  }, [formData.country]);

  // Handle phone input
  const handlePhoneChange = (value: string) => {
    const numbersAndPlusOnly = value.replace(/[^\d+\s]/g, "");

    if (!phoneCode) {
      setFormData((prev) => ({ ...prev, phone: numbersAndPlusOnly }));
      return;
    }

    if (
      numbersAndPlusOnly.startsWith("+") &&
      !numbersAndPlusOnly.startsWith(phoneCode)
    ) {
      setFormData((prev) => ({ ...prev, phone: numbersAndPlusOnly }));
      return;
    }

    if (!numbersAndPlusOnly.startsWith(phoneCode)) {
      const numbersOnly = numbersAndPlusOnly.replace(/^\+?\d*\s?/, "");
      const cleanNumbers = numbersOnly.replace(/\D/g, "");

      if (cleanNumbers) {
        setFormData((prev) => ({
          ...prev,
          phone: `${phoneCode} ${cleanNumbers}`,
        }));
      } else {
        setFormData((prev) => ({
          ...prev,
          phone: `${phoneCode} `,
        }));
      }
    } else {
      setFormData((prev) => ({ ...prev, phone: numbersAndPlusOnly }));
    }
  };

  // Handle continue button
  const handleContinue = async (): Promise<void> => {
    // Mark all fields as touched to show all errors
    const allFields = [
      "email",
      "country",
      "firstName",
      "lastName",
      "address",
      "postalCode",
      "city",
      "phone",
    ];
    const newTouched: { [key: string]: boolean } = {};
    allFields.forEach((field) => {
      newTouched[field] = true;
    });
    setTouched(newTouched);

    if (isFormValid) {
      try {
        const dataToSave = { email, formData, saveInfo };
        await AsyncStorage.setItem("shippingInfo", JSON.stringify(dataToSave));
        router.push("/shipping");
      } catch (error) {
        Alert.alert("Error", "Failed to save shipping information");
      }
    } else {
      Alert.alert("Validation Error", "Please check all required fields");
    }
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
            <Text style={styles.breadcrumbText}>Cart / </Text>
            <Text style={[styles.breadcrumbText, styles.breadcrumbActive]}>
              Info
            </Text>
            <Text style={styles.breadcrumbText}> / Shipping / Payment</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact</Text>
          <View style={styles.inputContainer}>
            <Icon
              name="email"
              size={20}
              color="#9CA3AF"
              style={styles.inputIcon}
            />
            <TextInput
              style={[
                styles.input,
                shouldShowError("email") && styles.inputError,
              ]}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              onBlur={() => handleBlur("email")}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor="#9CA3AF"
            />
          </View>
          {shouldShowError("email") && (
            <Text style={styles.errorText}>{errors.email}</Text>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shipping Address</Text>

          <View>
            <CountryPickerModal
              countries={countries}
              selectedCountry={formData.country}
              onSelect={(code) => setFormData({ ...formData, country: code })}
            />
            {shouldShowError("country") && (
              <Text style={styles.errorText}>{errors.country}</Text>
            )}
          </View>

          <View style={styles.row}>
            <View style={styles.halfInputContainer}>
              <TextInput
                style={[
                  styles.input,
                  styles.halfInput,
                  shouldShowError("firstName") && styles.inputError,
                ]}
                placeholder="First Name"
                value={formData.firstName}
                onChangeText={(value) =>
                  setFormData({ ...formData, firstName: value })
                }
                onBlur={() => handleBlur("firstName")}
                placeholderTextColor="#9CA3AF"
              />
              {shouldShowError("firstName") && (
                <Text style={styles.errorText}>{errors.firstName}</Text>
              )}
            </View>
            <View style={styles.halfInputContainer}>
              <TextInput
                style={[
                  styles.input,
                  styles.halfInput,
                  shouldShowError("lastName") && styles.inputError,
                ]}
                placeholder="Last Name"
                value={formData.lastName}
                onChangeText={(value) =>
                  setFormData({ ...formData, lastName: value })
                }
                onBlur={() => handleBlur("lastName")}
                placeholderTextColor="#9CA3AF"
              />
              {shouldShowError("lastName") && (
                <Text style={styles.errorText}>{errors.lastName}</Text>
              )}
            </View>
          </View>

          <View style={{ flex: 1, gap: 15 }}>
            <TextInput
              style={styles.input}
              placeholder="Company (Optional)"
              value={formData.company}
              onChangeText={(value) =>
                setFormData({ ...formData, company: value })
              }
              placeholderTextColor="#9CA3AF"
            />

            <View style={styles.inputContainer}>
              <TextInput
                style={[
                  styles.input,
                  shouldShowError("address") && styles.inputError,
                ]}
                placeholder="Address"
                value={formData.address}
                onChangeText={(value) =>
                  setFormData({ ...formData, address: value })
                }
                onBlur={() => handleBlur("address")}
                placeholderTextColor="#9CA3AF"
              />
              <Icon
                name="search"
                size={20}
                color="#9CA3AF"
                style={styles.inputIconRight}
              />
            </View>
            {shouldShowError("address") && (
              <Text style={styles.errorText}>{errors.address}</Text>
            )}
          </View>

          <TextInput
            style={styles.input}
            placeholder="Apartment, Suite, Etc. (Optional)"
            value={formData.apartment}
            onChangeText={(value) =>
              setFormData({ ...formData, apartment: value })
            }
            placeholderTextColor="#9CA3AF"
          />

          <View style={styles.row}>
            <View style={styles.halfInputContainer}>
              <TextInput
                style={[
                  styles.input,
                  styles.halfInput,
                  shouldShowError("postalCode") && styles.inputError,
                ]}
                placeholder="Postal Code"
                value={formData.postalCode}
                onChangeText={(value) =>
                  setFormData({ ...formData, postalCode: value })
                }
                onBlur={() => handleBlur("postalCode")}
                placeholderTextColor="#9CA3AF"
              />
              {shouldShowError("postalCode") && (
                <Text style={styles.errorText}>{errors.postalCode}</Text>
              )}
            </View>
            <View style={styles.halfInputContainer}>
              <TextInput
                style={[
                  styles.input,
                  styles.halfInput,
                  shouldShowError("city") && styles.inputError,
                ]}
                placeholder="City"
                value={formData.city}
                onChangeText={(value) =>
                  setFormData({ ...formData, city: value })
                }
                onBlur={() => handleBlur("city")}
                placeholderTextColor="#9CA3AF"
              />
              {shouldShowError("city") && (
                <Text style={styles.errorText}>{errors.city}</Text>
              )}
            </View>
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              style={[
                styles.input,
                shouldShowError("phone") && styles.inputError,
              ]}
              placeholder="Phone"
              value={formData.phone}
              onChangeText={handlePhoneChange}
              onBlur={() => handleBlur("phone")}
              keyboardType="phone-pad"
              placeholderTextColor="#9CA3AF"
            />
            <Icon
              name="phone"
              size={20}
              color="#9CA3AF"
              style={styles.inputIconRight}
            />
          </View>
          {shouldShowError("phone") && (
            <Text style={styles.errorText}>{errors.phone}</Text>
          )}

          <TouchableOpacity
            style={styles.checkbox}
            onPress={() => setSaveInfo(!saveInfo)}
          >
            <View
              style={[
                styles.checkboxBox,
                saveInfo && styles.checkboxBoxChecked,
              ]}
            >
              {saveInfo && <Icon name="check" size={16} color="#FFF" />}
            </View>
            <Text style={styles.checkboxLabel}>
              Save This Information For Next Time
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.cartSection}>
          <Text style={styles.sectionTitle}>Your Cart</Text>
          <CartSummary items={items} updateQuantity={updateQuantity} />
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-back" size={20} color="#4B5563" />
            <Text style={styles.backButtonText}>Return To Cart</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.continueButton,
              !isFormValid && styles.continueButtonDisabled,
            ]}
            onPress={handleContinue}
            disabled={!isFormValid}
          >
            <Text style={styles.continueButtonText}>Continue To Shipping</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}