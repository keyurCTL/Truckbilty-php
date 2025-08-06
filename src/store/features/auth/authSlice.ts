import { createSlice } from "@reduxjs/toolkit";
import { AuthState } from "./authTypes";
import cookieService from "../../services/cookie.service";

const initialState: AuthState = {
     user: null,
     token: null,
     loading: false,
     success: false,
     error: null,
     isAuthenticated: false,
     isPasswordRequired: false,  // Indicates if Password is required
     isOTPRequired: false,  // Indicates if OTP is required
     is2FARequired: false,  // Indicates if 2FA is required
     identityMethod: 1,
     identityAction: 'signup'
}

const authSlice = createSlice({
     name: 'auth',
     initialState: initialState,
     reducers: {
          // Handles login method verification success
          verifyLoginMethodSuccess: (state, action) => {
               state.identityMethod = action.payload.identityMethod;
               state.identityAction = action.payload.identityAction;
               state.error = null;
          },
          verifyLoginMethodFailure: (state, action) => {
               state.error = action.payload.error;
          },

          // Handles Password login success
          logInSuccess: (state, action) => {
               state.user = action.payload.auth_key;
               state.token = action.payload.accessToken;
               state.isAuthenticated = true;
               state.success = true;
               state.error = null;
          },
          logInFailure: (state, action) => {
               state.error = action.payload.error;
               state.success = false;
          },

          // Refresh Token Handle 
          refreshTokenSuccess: (state, action) => {
               state.token = action.payload.accessToken
          },
          refreshTokenFailure: (state) => {
               state.success = false;
          },

          // Handles sign-up success
          signUpSuccess: (state) => {
               state.success = true;
               state.error = null;
          },
          signUpFailure: (state, action) => {
               state.error = action.payload.error;
               state.success = false;
          },

          // Handles OTP request success
          requestOtpSuccess: (state) => {
               state.isOTPRequired = true;
               state.loading = false;
               state.error = null;
          },
          requestOtpFailure: (state, action) => {
               state.error = action.payload.error;
               state.loading = false;
          },

          // Handles OTP verification success
          verifyOtpSuccess: (state) => {
               state.isOTPRequired = false;
               state.success = true;
               state.error = null;
          },
          verifyOtpFailure: (state, action) => {
               state.error = action.payload.error;
               state.success = false;
          },

          // Handles OTP login success
          otpLogInSuccess: (state, action) => {
               state.user = action.payload.auth_key;
               state.token = action.payload.accessToken;
               state.isAuthenticated = true;
               state.success = true;
               state.isOTPRequired = false;
               state.error = null;
          },
          otpLoginFailure: (state, action) => {
               state.error = action.payload.error;
               state.success = false;
          },

          // Handle 2FA Login Method
          twoFaLogInSuccess: (state, action) => {
               state.user = action.payload.auth_key;
               state.token = action.payload.accessToken;
               state.isAuthenticated = true;
               state.success = true;
               state.isOTPRequired = false;
               state.error = null;
          },
          twoFaLoginFailure: (state, action) => {
               state.error = action.payload.error;
               state.success = false;
          },

          // Handle the Reset Password
          resetPasswordSuccess: (state) => {
               state.success = true;
               state.error = null;
          },
          resetPasswordFailure: (state, action) => {
               state.error = action.payload.error;
               state.success = false;
          },

          // Change Password Handle
          changePasswordSuccess: (state) => {
               state.success = true;
               state.error = null
          },
          changePasswordFailure: (state, action) => {
               state.error = action.payload.error;
               state.success = false;
          },

          // Get Auth Methods Handle
          getAuthMethodsSuccess: (state) => {
               state.success = true
          },
          getAuthMethodsFailure: (state, action) => {
               state.error = action.payload.error;
               state.success = false;
          },

          // Update Auth Method Handle
          updateAuthMethodSuccess: (state, action) => {
               state.identityMethod = action.payload.authMethod;
               console.log("Action", action);
               
               state.success = true;
          },
          updateAuthMethodFailure: (state, action) => {
               state.error = action.payload.error;
               state.success = false;
          },

          // Handles user logout
          logoutSuccess: (state) => {
               state.user = null;
               state.token = null;
               state.isAuthenticated = false;
               state.success = false;
               state.error = null;
               state.isPasswordRequired = false;
               state.isOTPRequired = false;
               state.is2FARequired = false;
               cookieService.eraseCookie("user_session");
          },
          logoutFailure: (state, action) => {
               state.error = action.payload.error;
          }
     }
});

export const {
     verifyLoginMethodSuccess,
     verifyLoginMethodFailure,
     logInSuccess,
     logInFailure,
     refreshTokenSuccess,
     refreshTokenFailure,
     signUpSuccess,
     signUpFailure,
     requestOtpSuccess,
     requestOtpFailure,
     verifyOtpSuccess,
     verifyOtpFailure,
     otpLogInSuccess,
     otpLoginFailure,
     twoFaLogInSuccess,
     twoFaLoginFailure,
     resetPasswordSuccess,
     resetPasswordFailure,
     changePasswordSuccess,
     changePasswordFailure,
     getAuthMethodsSuccess,
     getAuthMethodsFailure,
     updateAuthMethodSuccess,
     updateAuthMethodFailure,
     logoutSuccess,
     logoutFailure
} = authSlice.actions;

const authReducer = authSlice.reducer;
export default authReducer;
