export interface AuthUser {
  id: string;
  firebaseUid: string;
  email: string;
  fullName: string;
  avatarUrl?: string | null;
  role: 'CUSTOMER' | 'RESTAURANT_OWNER' | 'ADMIN';
}

export interface LoginFormValues {
  email: string;
  password: string;
}

export interface RegisterFormValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}
