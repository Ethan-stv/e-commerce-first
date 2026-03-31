export interface FormData {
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

export interface Country {
  code: string;
  name: string;
  flagCode: string;
  phoneCode: string;
  regex: RegExp;
}

export interface ValidationErrors {
  email?: string;
  country?: string;
  firstName?: string;
  lastName?: string;
  address?: string;
  postalCode?: string;
  city?: string;
  phone?: string;
}