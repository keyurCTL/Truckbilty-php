import { z } from "zod";
import i18n from "../../../../translations/i18n";

export const validationSchema = z.object({
     code: z.string().min(2, i18n.t("error_required_code")).default(""),
     name: z.string().min(2, i18n.t("error_required_unit")).default(""),
});

// this will convert validation schema to form Inputs
export type UnitFields = z.infer<typeof validationSchema>;