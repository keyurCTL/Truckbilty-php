
// Define the structure of the auth data returned from the API
export interface AuthData {
  user_id: string;
  auth_key: string;
  accessToken: string;
  refreshToken?: string; // Optional, if needed
  isPasswordRequired: boolean;
  isOTPRequired: boolean;
  is2FARequired: boolean;
  identityMethod: number;
  identityAction: string;
}

// Define the structure of the API response for authentication
export type AuthResponse = {
  success: boolean;
  statusCode: bigint;
  statusMessage: string;
  data: AuthData;
} | ErrorResponse;

// Define the structure of the authentication state in Redux
export interface AuthState {
  user: string | null;
  token: string | null;
  loading: boolean;
  success: boolean | null;
  error: string | null;
  isAuthenticated: boolean;
  isPasswordRequired: boolean;
  isOTPRequired: boolean;
  is2FARequired: boolean;
  identityMethod: number;
  identityAction: string;
}

// Define the input parameters for login action
export interface LoginInput {
  username: string;
  password: string;
  mobile: string;
  otp: string;
  verify_otp: string;
  action_id:string;
}

// Define the error response structure if any
export interface ErrorResponse {
  success: boolean;
  statusCode: bigint;
  statusMessage: string;
  data: any;
}