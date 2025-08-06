import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FloatingLabelInput } from "../../../../../components/ui/main";
import FloatingLabelTextarea from "../../../../../components/ui/formElements/FloatingLabelTextarea/FloatingLabelTextarea";
import BiltyFormatBuilder from "./BiltyFormatBuilder";
import { SelectDropdown } from "../../../../../components/ui/formElements/SelectDropdown/SelectDropdownWithoutController";
import { useGetSettingsQuery } from "../../../../../store/features/admin/settings/settingsApiSlice";

const biltySchema = z.object({
     bilty_prefix: z.string(),
     bilty_name_color: z.string().regex(/^#[0-9A-F]{6}$/i),
     bilty_print: z.enum(["1", "2", "3", "4", "5"]),
     bilty_default_copy: z.enum(["1", "2", "3", "4"]),
     bilty_top_text: z.string(),
     bilty_default_description: z.string(),
     bilty_notice: z.string(),
     custome_field_1: z.string(),
     custome_field_2: z.string(),
     custome_field_3: z.string(),
     custome_field_4: z.string(),
     custome_field_5: z.string(),
     custome_field_6: z.string(),
     custome_field_7: z.string(),
     custome_field_8: z.string(),
     bilty_terms_1: z.string(),
     bilty_terms_2: z.string(),
     bilty_terms_3: z.string(),
     bilty_terms_4: z.string(),
});

type FormValues = z.infer<typeof biltySchema>;

const BiltySettings = () => {
     const { t } = useTranslation();
     const [biltyFormat, setBiltyFormat] = useState("");
     const [isEditing, setIsEditing] = useState(false);

     const {data: settings} = useGetSettingsQuery('');
     console.log("settings", settings);

     const {
          register, handleSubmit, formState: { errors }, watch, setValue
     } = useForm({
          resolver: zodResolver(biltySchema),
          defaultValues: {
               bilty_prefix: "",
               bilty_name_color: "#444444",
               bilty_print: "",
               bilty_default_copy: "",
               bilty_top_text: "",
               bilty_default_description: "",
               bilty_notice: "",
               custome_field_1: "",
               custome_field_2: "",
               custome_field_3: "",
               custome_field_4: "",
               custome_field_5: "",
               custome_field_6: "",
               custome_field_7: "",
               custome_field_8: "",
               bilty_terms_1: "",
               bilty_terms_2: "",
               bilty_terms_3: "",
               bilty_terms_4: "",
          },
     });

     const onSubmit = (data: any) => {
          console.log("Form submitted:", data);
          setIsEditing(false);
     };

     return (
          <div className="card min-w-full">
               <div className="card-header">
                    <h3 className="card-title">{t("bilty_settings")}</h3>
                    <div className="flex justify-end gap-4 p-4">
                         {!isEditing ? (
                              <button
                                   type="button"
                                   className="btn btn-sm btn-primary"
                                   onClick={() => setIsEditing(true)}
                              >
                                   <i className="ki-filled ki-notepad-edit"></i> <span>{t("edit")}</span>
                              </button>
                         ) : (
                              <>
                                   <button
                                        type="button"
                                        className="btn btn-sm btn-secondary"
                                        onClick={() => setIsEditing(false)}
                                   >
                                        <i className="ki-filled ki-cross-square"></i> <span>{t("cancel")}</span>
                                   </button>
                                   <button
                                        type="submit"
                                        className="btn btn-sm btn-primary"
                                   >
                                        <i className="ki-filled ki-update-folder"></i> <span>{t("update")}</span>
                                   </button>
                              </>
                         )}
                    </div>
               </div>

               <form onSubmit={handleSubmit(onSubmit)} className="card-table scrollable-x-auto pb-3">
                    <BiltyFormatBuilder value={biltyFormat} onChange={setBiltyFormat} disabled={!isEditing} />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 pt-0">
                         <FloatingLabelInput
                              type="text"
                              label="Bilty Prefix"
                              {...register("bilty_prefix")}
                              disabled={!isEditing}
                         />
                         <div className="input-group">
                              <span className="btn btn-input">
                                   Bilty Name Color
                              </span>
                              <input type="color" {...register("bilty_name_color")} disabled={!isEditing} className="input" />
                         </div>
                         <SelectDropdown
                              label={t("Bilty Template")}
                              options={[1, 2, 3, 4, 5].map(n => ({ value: String(n), label: `Template ${n}` }))}
                              name="bilty_print"
                              value={watch("bilty_print")}
                              onChange={(val) => setValue("bilty_print", val)}
                              disabled={!isEditing}
                         />

                         <SelectDropdown
                              label={t("Bilty Default Copies")}
                              options={[1, 2, 3, 4].map(n => ({ value: String(n), label: `${n} Copies` }))}
                              name="bilty_default_copy"
                              value={watch("bilty_default_copy")}
                              onChange={(val) => setValue("bilty_default_copy", val)}
                              disabled={!isEditing}
                         />

                         <FloatingLabelInput type="text" label="Bilty Top Text" {...register("bilty_top_text")} disabled={!isEditing} />

                         {[...Array(8)].map((_, i) => (
                              <FloatingLabelInput
                                   type="text"
                                   key={`custom_field_${i + 1}`}
                                   label={`Custom Field ${i + 1}`}
                                   {...register(`custome_field_${i + 1}` as keyof FormValues)}
                                   disabled={!isEditing}
                              />
                         ))}

                         {[...Array(4)].map((_, i) => (
                              <FloatingLabelInput
                                   type="text"
                                   key={`bilty_terms_${i + 1}`}
                                   label={`Bilty Terms ${i + 1}`}
                                   {...register(`bilty_terms_${i + 1}` as keyof FormValues)}
                                   disabled={!isEditing}
                              />
                         ))}
                         <FloatingLabelTextarea label="Bilty Default Description" {...register("bilty_default_description")} disabled={!isEditing} />
                         <FloatingLabelTextarea label="Bilty Notice" {...register("bilty_notice")} disabled={!isEditing} />
                    </div>
               </form>
          </div>
     );

};

export default BiltySettings;
