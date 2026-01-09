export interface SocialMedia {
  _id: string;
  name: string;
  link: string;
  icon: string;
  logoType: 'icon' | 'url' | 'upload';
}

export interface SettingsData {
  _id: string;
  email: string;
  phone: string;
  address: string;
  googleMapsLink: string;
  socialMedia: SocialMedia[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
export interface SocialMediaAndAddressResponse {
  success: boolean;
  data: SettingsData;
}
