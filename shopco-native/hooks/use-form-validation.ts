import { useState, useEffect } from 'react';
import { FormData, ValidationErrors } from '@/types/info';
import { countries } from '@/data/countries';

export const useFormValidation = (email: string, formData: FormData) => {
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isFormValid, setIsFormValid] = useState<boolean>(false);
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string, countryCode: string): boolean => {
    if (!phone || !countryCode) return false;
    const country = countries.find((c) => c.code === countryCode);
    if (!country) return false;
    return country.regex.test(phone);
  };

  useEffect(() => {
    const newErrors: ValidationErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.country.trim()) {
      newErrors.country = "Country is required";
    }

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    if (!formData.postalCode.trim()) {
      newErrors.postalCode = "Postal code is required";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone is required";
    } else if (
      formData.country &&
      !validatePhone(formData.phone, formData.country)
    ) {
      newErrors.phone = "Invalid phone number format";
    }

    setErrors(newErrors);

    const isValid =
      email.trim() !== "" &&
      validateEmail(email) &&
      formData.country.trim() !== "" &&
      formData.firstName.trim() !== "" &&
      formData.lastName.trim() !== "" &&
      formData.address.trim() !== "" &&
      formData.postalCode.trim() !== "" &&
      formData.city.trim() !== "" &&
      formData.phone.trim() !== "" &&
      validatePhone(formData.phone, formData.country);

    setIsFormValid(isValid);
  }, [email, formData]);

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const shouldShowError = (field: keyof ValidationErrors): boolean => {
    return touched[field] && !!errors[field];
  };

  return {
    errors,
    isFormValid,
    touched,
    handleBlur,
    shouldShowError,
    setTouched,
  };
};