export interface ShippingFormData {
  country: string;
  firstName: string;
  lastName: string;
  company: string;
  address: string;
  apartment: string;
  postalCode: string;
  city: string;
  phone: string;
}

export interface SavedFormData {
  email: string;
  formData: ShippingFormData;
  saveInfo: boolean;
}

export interface DeliveryOption {
  id: string;
  type: "standard" | "express";
  name: string;
  description: string;
  price: number;
  minDays: number;
  maxDays: number;
}

export interface ShippingZone {
  countries: string[];
  zone: string;
  standardDays: { min: number; max: number };
  expressDays: { min: number; max: number };
  standardPrice: number;
  expressPrice: number;
}

export interface EstimatedDates {
  standard: string[];
  express: string[];
}