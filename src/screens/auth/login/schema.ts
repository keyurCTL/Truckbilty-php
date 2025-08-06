import { z } from "zod";
import i18n from "../../../translations/i18n";

export const validationSchema = z.object({
    username: z.string().min(2, i18n.t("error_required_phone_number")).default(""),
    password: z.string().min(2, i18n.t("error_required_password")).default(""),
    rememberMe: z.boolean().optional().default(false),
});

// this will convert validation schema to form Inputs
export type Inputs = z.infer<typeof validationSchema>;