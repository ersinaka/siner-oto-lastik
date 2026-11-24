export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  image: string;
  features: string[];
  recommendedAction: 'call' | 'whatsapp';
  category: 'tire' | 'roadside' | 'recovery';
}

export interface BusinessInfo {
  name: string;
  legalAddress: string;
  displayAddress: string;
  district: string;
  city: string;
  country: string;
  postalCode: string;
  mainPhone: string;
  mainPhoneDisplay: string;
  emergencyPhone: string;
  emergencyPhoneDisplay: string;
  whatsappUrl: string;
  email: string;
  website: string;
  workingHours: string;
  workingDays: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  mapsUrl: string;
}

export interface ContactFormData {
  fullName: string;
  phone: string;
  service: string;
  district: string;
  plateOrModel?: string;
  message: string;
}
