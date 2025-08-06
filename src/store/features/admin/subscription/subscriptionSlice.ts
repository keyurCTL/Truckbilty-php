import { createSlice } from "@reduxjs/toolkit";
import { SubscriptionState } from "./subscriptionState";

const initialState: SubscriptionState = {
     plan: {
          id: null,
          plan_name: null,
          amount: null,
          duration: null,
          user_limit: null,
          company_limit: null,
          description: null,
          created_at: null,
          updated_at: null,
     },
     paymentHistory: {
          id: null,
          user_id: null,
          company_id: null,
          plan_id: null,
          user_count: null,
          company_count: null,
          start_date: null,
          end_date: null,
          trial_end_date: null,
          total_amount: null,
          affiliate_amount_used: null,
          razorpay_amount_used: null,
          razorpay_order_id: null,
          payment_type: null,
          status: null,
          type: null,
          created_at: null,
          updated_at: null,
     }
}

const subscriptionSlice = createSlice({
     name: 'subscription',
     initialState,
     reducers: {
          // Handle get all plan list
          getSubscriptionPlansSuccess(state, action) {
               state.plan = action.payload;
          },
          getSubscriptionPlansFailure(state) {
               state.plan = null;
          },

          // Handle Create Plan
          createSubscriptionPlanSucess(state, action) {
               state.plan = action.payload;
          },
          createSubscriptionPlanFailure(state) {
               state.plan = null;
          },

          // Handle get all Payment History
          getPaymentHistorySuccess(state, action) {
               state.paymentHistory = action.payload;
          },
          getPaymentHistoryFailure(state) {
               state.paymentHistory = null;
          }
     }
})

export const {
     getSubscriptionPlansSuccess,
     getSubscriptionPlansFailure,
     createSubscriptionPlanSucess,
     createSubscriptionPlanFailure,
     getPaymentHistorySuccess,
     getPaymentHistoryFailure
} = subscriptionSlice.actions;


const subscriptionReducer = subscriptionSlice.reducer;
export default subscriptionReducer;