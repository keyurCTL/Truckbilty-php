import { Inputs as SigninInputs } from "../screens/auth/SignIn/schema";
import { Inputs as RequestOtpInputs } from "../screens/auth/otp-signin/schema";
import { Inputs as sendResetEmailLinkInputs } from "../screens/auth/forgot-password/schema";
// import { Inputs as ResetPasswordinputs } from "../screens/auth/reset-password/schema";
// import { Inputs } from "../screens/auth/authenticator-signin_bk/schema";
// import { VerifyAuthenticatorCodeInputs } from "../screens/auth/verify-authenticator-code/schema";
import { VerifyOtpInputs } from "../screens/auth/otp-signin/verify-otp/schema";

// STATE AND ACTION PAYLOAD TYPES
// STATE SLICE TYPE
export interface CurrentUser {
    id: string,
    email: string,
    mobile: number,
    user_name: string,
    full_name: string,
    iat: number,
    exp: number,
}

export interface AuthState {
    isLoggedIn: boolean,
    isFirstTimeLogin: boolean,
    accessToken: string | null;
    rememberMe: boolean;
    currentUser: CurrentUser | null,
    phone: number | string | null,
    otpRequested: boolean,
}

export type UpdateAuthStatePayload<Key extends keyof AuthState> = {
    key: Key;
    value: AuthState[Key];
};

// REDUX TOOLKIT RTK QUERY API SLICE PAYLOAD TYPES
export type SignInReqCredentials = SigninInputs
export type RequestOTPCredentials = RequestOtpInputs
export type VerifyOTPCredentials = VerifyOtpInputs
export type sendResetEmailLinkCredentials = sendResetEmailLinkInputs
// export type ResetPasswordCredentials = ResetPasswordinputs
// export type VerifyPhoneAuthenticatorCredentials = Inputs
// export type VerifyAuthenticatorCodeCredentials = VerifyAuthenticatorCodeInputs

// ACTION PAYLOAD FROM API RESPONSE TYPES
export type SetCredentialsActionPayload = Pick<AuthState, "accessToken">
export type SignInSuccessActionPayload = Pick<AuthState, "accessToken" | "rememberMe">
// export type RequestOtpSuccessActionPayload = PayloadAction<IData<Pick<IAuthState, "phone">>> wrapping payload with PayloadAction creates confusion so prefered not ot use in here
export type RequestOtpSuccessActionPayload = Pick<AuthState, "phone">
export type VerifyOtpSuccessActionPayload = Pick<AuthState, "accessToken">
export type VerifyPhoneAuthenticatorSuccessActionPayload = Pick<AuthState, "phone">
export type VerifyAuthenticatorCodeSuccessActionPayload = Pick<AuthState, "accessToken">