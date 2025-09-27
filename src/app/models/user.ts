export interface User {
  id: number;
  userName: string;
  emailAddress: string;
  lastLoginTime?: Date;
}

export interface LoginRequest {
  userName: string;
  password: string;
}

export interface RegisterRequest {
  userName: string;
  emailAddress: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  refreshToken: string;
  userName: string;
  userId: number;
  emailAddress: string;
  expiresAt: string;
  tokenType: string;
}