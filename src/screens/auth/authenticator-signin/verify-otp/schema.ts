import {z} from "zod"

export const validationSchema = z.object({
    otp: z.string(),
    mobile: z.string(),
    type: z.string(),
});

// this will convert validation schema to form Inputs
export type VerifyOtpInputs = z.infer<typeof validationSchema>;