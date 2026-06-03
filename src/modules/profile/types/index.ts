export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  zipCode: string;
}

export interface ProfileSettings {
  notifications: boolean;
  darkMode: boolean;
  language: 'id' | 'en';
}
