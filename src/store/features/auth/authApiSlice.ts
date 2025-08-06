import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "../../services/apiBase";
import { changePasswordSuccess, getAuthMethodsSuccess, logInFailure, logInSuccess, logoutSuccess, otpLogInSuccess, resetPasswordSuccess, signUpFailure, signUpSuccess, twoFaLogInSuccess, updateAuthMethodSuccess, verifyLoginMethodFailure, verifyLoginMethodSuccess } from "./authSlice";
import { toast } from "react-toastify";
import CookiesService from "../../services/cookie.service"

export const authApiSlice = createApi({
     reducerPath: 'authApiSlice',
     baseQuery: baseQueryWithReauth,
     endpoints: (builder) => ({
          verifyLoginMethod: builder.mutation({
               query: (data) => ({
                    url: '/auth/user/login',
                    method: 'POST',
                    body: data,
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         console.log("verify method response", response);
                         if (response?.statusCode === 200) {
                              dispatch(verifyLoginMethodSuccess(response?.data));
                         } else {
                              toast.error(response?.statusMessage || "Login Method Is not Verified")
                              dispatch(verifyLoginMethodFailure(response))
                         }
                    } catch ({ error }) {
                         console.log("error", error);
                         const errorMessages = error?.data?.data?.map((err) => err.message).join(", ");

                         if (errorMessages) {
                              toast.error(errorMessages);
                         } else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               },
          }),
          login: builder.mutation({
               query: (credentials) => ({
                    url: '/auth/user/login-password',
                    method: 'POST',
                    body: credentials,
               }),
               async onQueryStarted(credentials, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         console.log("login response", response);
                         if (response?.statusCode === 200) {
                              dispatch(logInSuccess(response?.data));
                              toast.success(response?.statusMessage || "User Logged in Successfully");

                              if (credentials.rememberMe) {
                                   CookiesService.setCookie("user_session", response?.data?.accessToken, 30)
                              } else {
                                   CookiesService.setCookie("user_session", response?.data?.accessToken)
                              }
                         } else {
                              toast.error(response?.statusMessage || "Invalid Credentials")
                              dispatch(logInFailure(response))
                         }
                    } catch ({ error }) {
                         console.log("error", error);
                         const errorMessages = error?.data?.data?.map((err) => err.message).join(", ");

                         if (errorMessages) {
                              toast.error(errorMessages);
                         } else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               }
          }),
          signUp: builder.mutation({
               query: (credentials) => ({
                    url: '/auth/user/signup',
                    method: 'POST',
                    body: credentials,
               }),
               async onQueryStarted(credentials, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         console.log("signUp response", response);
                         if (response?.statusCode === 200) {
                              dispatch(signUpSuccess(response?.data));
                              toast.success(response?.statusMessage || "User Signed up Successfully");
                         } else {
                              toast.error(response?.statusMessage || "Invalid Credentials")
                              dispatch(signUpFailure(response))
                         }
                    } catch (error) {
                         console.log("error", error);
                         const errorMessages = error?.data?.data?.map((err) => err.message).join(", ");

                         if (errorMessages) {
                              toast.error(errorMessages);
                         } else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               }
          }),
          requestOtp: builder.mutation({
               query: (data) => ({
                    url: '/auth/user/otp',
                    method: 'POST',
                    body: data,
               }),
               async onQueryStarted(data, { queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         console.log("request otp response", response);
                         if (response?.statusCode === 200) {
                              toast.success(response?.statusMessage);
                         } else {
                              toast.error(response?.statusMessage);
                         }
                    } catch ({ error }) {
                         console.log("error", error);
                         const errorMessages = error?.data?.data?.map((err) => err.message).join(", ");

                         if (errorMessages) {
                              toast.error(errorMessages);
                         } else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               }
          }),
          verifyOtp: builder.mutation({
               query: (data) => ({
                    url: '/auth/user/verify',
                    method: 'POST',
                    body: data,
               }),
               async onQueryStarted(data, { queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         console.log("verify otp response", response);
                         if (response?.statusCode === 200) {
                              toast.success(response?.statusMessage);
                         } else {
                              toast.error(response?.statusMessage);
                         }
                    } catch (error) {
                         console.log("error", error);
                         const errorMessages = error?.data?.data?.map((err) => err.message).join(", ");

                         if (errorMessages) {
                              toast.error(errorMessages);
                         } else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               }
          }),
          otpLogin: builder.mutation({
               query: (data) => ({
                    url: '/auth/user/login-otp',
                    method: 'POST',
                    body: data,
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         console.log("otp login response", response);
                         if (response?.statusCode === 200) {
                              dispatch(otpLogInSuccess(response?.data))
                              toast.success(response?.statusMessage || "User Logged in Successfully")

                              if (data.rememberMe) {
                                   CookiesService.setCookie("user_session", response?.data?.accessToken, 30)
                              } else {
                                   CookiesService.setCookie("user_session", response?.data?.accessToken)
                              }
                         } else {
                              toast.error(response?.statusMessage || "Failed to login")
                         }
                    } catch (error) {
                         console.log("error", error);
                         const errorMessages = error?.data?.data?.map((err) => err.message).join(", ");

                         if (errorMessages) {
                              toast.error(errorMessages);
                         } else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               }
          }),
          twoFaLogin: builder.mutation({
               query: (data) => ({
                    url: '/auth/user/login-oauth',
                    method: 'POST',
                    body: data,
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         console.log("two factor auth response", response);
                         if (response?.statusCode === 200) {
                              dispatch(twoFaLogInSuccess(response?.data))
                              toast.success(response?.statusMessage || "User Logged in Successfully")

                              if (data.rememberMe) {
                                   CookiesService.setCookie("user_session", response?.data?.accessToken, 30)
                              } else {
                                   CookiesService.setCookie("user_session", response?.data?.accessToken)
                              }
                         } else {
                              toast.error(response?.statusMessage || "Failed to login")
                         }
                    } catch (error) {
                         console.log("error", error);
                         const errorMessages = error?.data?.data?.map((err) => err.message).join(", ");

                         if (errorMessages) {
                              toast.error(errorMessages);
                         } else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               }
          }),
          resetPassword: builder.mutation({
               query: (data) => ({
                    url: '/auth/user/reset-password',
                    method: 'POST',
                    body: data,
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         console.log("reset password response", response);
                         if (response?.statusCode === 200) {
                              toast.success(response?.statusMessage || "Password Reset Successfully")
                              dispatch(resetPasswordSuccess(response?.data))
                         } else {
                              toast.error(response?.statusMessage || "Failed to reset password")
                         }
                    } catch (error) {
                         console.log("error", error);
                         const errorMessages = error?.data?.data?.map((err) => err.message).join(", ");

                         if (errorMessages) {
                              toast.error(errorMessages);
                         } else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               }
          }),
          changePassword: builder.mutation({
               query: (data) => ({
                    url: '/auth/user/change-password',
                    method: 'POST',
                    body: data,
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         console.log("change password response", response);
                         if (response?.statusCode === 200) {
                              toast.success(response?.statusMessage || "Password Changed Successfully")
                              dispatch(changePasswordSuccess(response?.data))
                         } else {
                              toast.error(response?.statusMessage || "Failed to change password")
                         }
                    } catch (error) {
                         console.log("error", error);
                         const errorMessages = error?.data?.data?.map((err) => err.message).join(", ");

                         if (errorMessages) {
                              toast.error(errorMessages);
                         } else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               }
          }),
          getAuthMethods: builder.query({
               query: () => ({
                    url: '/auth/user/auth-method',
                    method: 'GET',
               }),
               async onQueryStarted(data, { queryFulfilled, dispatch }) {
                    try {
                         const response = await queryFulfilled;
                         console.log("get auth methods response", response);
                         if (response?.data?.success) {
                              dispatch(getAuthMethodsSuccess(response?.data))
                         } else {
                              toast.error(response?.data?.statusMessage || "Failed to get auth methods")
                         }
                    } catch (error) {
                         console.log("error", error);
                         const errorMessages = error?.data?.data?.map((err) => err.message).join(", ");

                         if (errorMessages) {
                              toast.error(errorMessages);
                         } else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               }
          }),
          updateAuthMethod: builder.mutation({
               query: (credentials) => ({
                    url: '/auth/user/update-auth-method',
                    method: 'POST',
                    body: credentials,
               }),
               async onQueryStarted(credentials, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         console.log("update auth method response", response);
                         if (response?.statusCode === 200) {
                              toast.success(response?.statusMessage || "Auth method updated successfully")
                              dispatch(updateAuthMethodSuccess(credentials))
                         } else {
                              toast.error(response?.statusMessage || "Failed to update auth method")
                         }
                    } catch (error) {
                         console.log("error", error);
                         const errorMessages = error?.data?.data?.map((err) => err.message).join(", ");

                         if (errorMessages) {
                              toast.error(errorMessages);
                         } else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               }
          }),
          genrateQrCode: builder.mutation({
               query: (data) => ({
                    url: '/auth/user/oauth-data',
                    method: 'POST',
                    params: data,
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         console.log("generate qr code response", response);
                         if (response?.statusCode === 200) {
                              console.log(response?.statusMessage || "QR code generated successfully")
                         }
                         else {
                              toast.error(response?.statusMessage || "Failed to generate qr code")
                         }
                    } catch (error) {
                         console.log("error", error);
                         const errorMessages = error?.data?.data?.map((err) => err.message).join(", ");
                         if (errorMessages) {
                              toast.error(errorMessages);
                         }
                         else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               }
          }),
          logOut: builder.mutation({
               query: () => ({
                    url: '/auth/user/logout',
                    method: 'POST',
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const response = await queryFulfilled;
                         console.log("logout response", response);
                         // if (response?.statusCode === 200) {
                         //      dispatch(logoutSuccess(response?.data))
                         //      toast.success(response?.statusMessage || "User logged out successfully")
                         // } else {
                         //      toast.error(response?.statusMessage || "Failed to logout")
                         // }
                         CookiesService.eraseCookie("user_session")
                         dispatch(logoutSuccess(response?.data))
                         toast.info(response?.data?.statusMessage || "User logged out successfully")
                    } catch (error) {
                         console.log("error", error);
                         const errorMessages = error?.data?.data?.map((err) => err.message).join(", ");

                         if (errorMessages) {
                              toast.error(errorMessages);
                         } else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               }
          })
     })
})

export const {
     useVerifyLoginMethodMutation,
     useLoginMutation,
     useSignUpMutation,
     useRequestOtpMutation,
     useVerifyOtpMutation,
     useOtpLoginMutation,
     useTwoFaLoginMutation,
     useResetPasswordMutation,
     useChangePasswordMutation,
     useGetAuthMethodsQuery,
     useUpdateAuthMethodMutation,
     useGenrateQrCodeMutation,
     useLogOutMutation
} = authApiSlice;
