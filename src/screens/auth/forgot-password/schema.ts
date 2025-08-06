import { z } from "zod";
import i18n from "../../../translations/i18n";

// use the translation values for validation messages defined in translation files
// Note:- do not wrap the translation variables here with i18n.t() method. it will be translated in to the <Feedback /> component
export const validationSchema = z.object({
    new_password: z.string().min(2, i18n.t("error_required_password")).default(""),
    confirm_password: z.string().min(2, i18n.t("error_required_cpassword")).default(""),
}).refine(data => data.new_password === data.confirm_password, {
    message: i18n.t("error_passwords_mismatch"),
    path: ["confirm_password"],
});

// this will convert validation schema to form Inputs
export type Inputs = z.infer<typeof validationSchema>;