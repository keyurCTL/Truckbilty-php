import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "../../../services/apiBase";
import { toast } from "react-toastify";
import { createSubscriptionPlanSucess, getPaymentHistorySuccess, getSubscriptionPlansSuccess } from "./subscriptionSlice";

export const subscriptionApiSlice = createApi({
     reducerPath: 'subscriptionApi',
     baseQuery: baseQueryWithReauth,
     endpoints: (builder) => ({
          getSubscriptionPlans: builder.query({
               query: (data) => ({
                    url: `/subscription-plans`,
                    method: 'GET',
                    params: data
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         if (response?.statusCode === 200) {
                              dispatch(getSubscriptionPlansSuccess(response.data));
                         } else {
                              toast.error(response?.statusMessage || "Failed to Fetch Subscription Plans.");
                         }
                    } catch (error) {
                         console.log("error", error);
                         const errorMessages = error?.error?.data?.data?.message;
                         if (errorMessages) {
                              toast.error(errorMessages);
                         } else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               }
          }),
          viewSubscripotion: builder.mutation({
               query: (data) => ({
                    url: `/subscription-plans/view`,
                    method: 'GET',
                    params: data
               }),
               async onQueryStarted(data, { queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         if (response?.statusCode === 200) {
                              console.log(response?.statusMessage || "Subscription Plan fetched Successfully.");
                         } else {
                              toast.error(response?.statusMessage || "Failed to fetch Subscription Plan.");
                         }
                    } catch (error) {
                         console.log("error", error);
                    }
               }
          }),
          getPaymentHistory: builder.query({
               query: (data) => ({
                    url: `/subscriptions`,
                    method: 'GET',
                    params: data
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         if (response?.statusCode === 200) {
                              dispatch(getPaymentHistorySuccess(response.data));
                         } else {
                              toast.error(response?.statusMessage || "Failed to Fetch Subscription Plans.");
                         }
                    } catch (error) {
                         console.log("error", error);
                         const errorMessages = error?.error?.data?.data?.message;
                         if (errorMessages) {
                              toast.error(errorMessages);
                         } else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               }
          }),
          createSubscriptionPlan: builder.mutation({
               query: (data) => ({
                    url: `/subscription-plans/create`,
                    method: 'POST',
                    body: data
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         if (response?.statusCode === 200) {
                              dispatch(createSubscriptionPlanSucess(response.data))
                              toast.success(response?.statusMessage || "Subscription Plan Created Successfully.");
                         } else {
                              toast.error(response?.statusMessage || "Failed to Create Subscription Plan.");
                         }
                    } catch (error) {
                         console.log("error", error);
                         const errorMessages = error?.error?.data?.data?.message;
                         if (errorMessages) {
                              toast.error(errorMessages);
                         } else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               }
          }),
          initiatePayment: builder.mutation({
               query: (data) => ({
                    url: `/subscriptions/initiate`,
                    method: 'POST',
                    body: data
               }),
               async onQueryStarted(data, { queryFulfilled }) {
                    const { data: response } = await queryFulfilled;
                    try {
                         if (response?.success) {
                              // toast.success(response?.statusMessage || "Payment Initiated Successfully.");
                              console.log(response?.statusMessage || "Payment Initiated Successfully.");
                         } else {
                              toast.error(response?.statusMessage || "Failed to Initiate Payment.");
                         }
                    } catch (error) {
                         console.log("error", error);
                         const errorMessages = error?.error?.data?.data?.message;
                         if (errorMessages) {
                              toast.error(errorMessages);
                         } else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               }
          }),
          verifyPayment: builder.mutation({
               query: (data) => ({
                    url: `/razorpay-payments/verify-razorpay-payment`,
                    method: 'POST',
                    body: data
               }),
               async onQueryStarted(data, { queryFulfilled }) {
                    const { data: response } = await queryFulfilled;
                    try {
                         if (response?.statusCode === 200) {
                              toast.success(response?.statusMessage || "Payment Verified Successfully.");
                         } else {
                              toast.error(response?.statusMessage || "Failed to Verify Payment.");
                         }
                    } catch (error) {
                         console.log("error", error);
                         const errorMessages = error?.error?.data?.data?.message;
                         if (errorMessages) {
                              toast.error(errorMessages);
                         } else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               }
          }),
          getActiveSubscription: builder.query({
               query: () => ({
                    url: "/subscriptions/active",
                    method: 'GET',
               }),
               async onQueryStarted(data, { queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         if (response?.statusCode === 200) {
                              console.log(response?.statusMessage || "Subscription Plan fetched Successfully.");
                         } else {
                              toast.error(response?.statusMessage || "Failed to fetch Subscription Plan.");
                         }
                    } catch (error) {
                         console.log("error", error);
                    }
               }
          })
     })
})

export const {
     useGetSubscriptionPlansQuery,
     useViewSubscripotionMutation,
     useGetPaymentHistoryQuery,
     useCreateSubscriptionPlanMutation,
     useInitiatePaymentMutation,
     useVerifyPaymentMutation,
     useGetActiveSubscriptionQuery
} = subscriptionApiSlice