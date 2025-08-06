import { z } from "zod";
import i18n from "../../../../translations/i18n";

export const validationSchema = z.object({
    recepients: z.array(z.string()).min(1, i18n.t("error_choose_recepients")),
    fileType: z.string().refine(
        (val) => ["pdf", "excel", "csv"].includes(val),
        { message: i18n.t("error_invalid_file_type") }
    ),
});

// this will convert validation schema to form Inputs
export type SettingsInputs = z.infer<typeof validationSchema>;