import { z } from "zod";
import { PHONE_REGEX } from "../../../lib/constants";
import i18n from "../../../translations/i18n";

export const validationSchema = z.object({
    phone: z.string().min(10, i18n.t("error_phone")).regex(PHONE_REGEX)
});

// this will convert validation schema to form Inputs
export type Inputs = z.infer<typeof validationSchema>;