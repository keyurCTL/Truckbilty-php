export interface Plans {
     id: number | null;
     plan_name: string | null;
     amount: number | null;
     duration: number | null;
     user_limit: number | null;
     company_limit: number | null;
     description: string | null;
     created_at: number | null;
     updated_at: number | null;
}

export interface PaymentHistory {
     id: number | null;
     user_id: number | null;
     company_id: number | null;
     plan_id: number | null;
     user_count: number | null;
     company_count: number | null;
     start_date: number | null;
     end_date: number | null;
     trial_end_date: number | null;
     total_amount: number | null;
     affiliate_amount_used: number | null;
     razorpay_amount_used: number | null;
     razorpay_order_id: string | null;
     payment_type: number | null;
     status: number | null;
     type: number | null;
     created_at: number | null;
     updated_at: number | null;
}

export interface SubscriptionState {
     plan: Plans | null;
     paymentHistory: PaymentHistory | null;
}