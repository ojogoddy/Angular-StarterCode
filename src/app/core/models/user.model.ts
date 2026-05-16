/**
 * Core user interface.
 * Extend as needed for your project.
 */
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

export enum UserRole {
  Admin = 'admin',
  User = 'user',
  Moderator = 'moderator',
}

/**
 * Credentials for login requests.
 */
export interface LoginCredentials {
  email: string;
  password: string;
}

/**
 * Auth response from the backend after login.
 */
export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}
