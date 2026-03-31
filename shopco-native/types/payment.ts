export interface PaymentFormData {
  name: string;
  email: string;
  country: string;
  addressLine1: string;
  addressLine2: string;
  citySuburb: string;
  zipPostcode: string;
  phone: string;
  cardNumber: string;
  expiryMonth: string;
  expiryYear: string;
  securityCode: string;
}

export interface ShippingInfo {
  email: string;
  formData: {
    country: string;
    firstName: string;
    lastName: string;
    company: string;
    address: string;
    apartment: string;
    postalCode: string;
    city: string;
    phone: string;
  };
  saveInfo: boolean;
}

export type PaymentStatus = "idle" | "processing" | "success" | "error";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  size?: string;
  color?: string;
  variantId?: number;
}
