import { useTranslation } from "react-i18next";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import i18n from "../../../../translations/i18n";
import { useChangePasswordMutation } from "../../../../store/features/auth/authApiSlice";
import { Button, Feedback, PasswordFloatingInput } from "../../../../components/ui/main";

const validationSchema = z.object({
     old_password: z.string().min(3, i18n.t("error_invalid_password")).default(""),
     new_password: z.string().min(6, i18n.t("error_required_password")).default(""),
     confirm_password: z.string().min(6, i18n.t("error_required_cpassword")).default(""),
}).refine(data => data.new_password === data.confirm_password, {
     message: i18n.t("error_passwords_mismatch"),
     path: ["confirm_password"],
});
type Inputs = z.infer<typeof validationSchema>;

const ChangePassword = () => {
     const { t } = useTranslation();
     const [changePassword, { isLoading }] = useChangePasswordMutation();

     const Form = useForm<Inputs>({
          resolver: zodResolver(validationSchema),
          defaultValues: {
               old_password: "",
               new_password: "",
               confirm_password: "",
          },
     });
     const {
          register,
          handleSubmit,
          reset,
          formState: { errors },
     } = Form;

     const processForm: SubmitHandler<Inputs> = async ({ old_password, new_password, confirm_password }) => {
          try {
               await changePassword({
                    oldPassword: old_password,
                    newPassword: new_password,
                    retypePassword: confirm_password,
               }).unwrap();

               reset({
                    old_password: "",
                    new_password: "",
                    confirm_password: "",
               })
          } catch (error) {
               console.log("error", error);
          }
     };

     return (
          <>
               <div className="card pb-2.5">
                    <div className="card-header" id="password_settings">
                         <h3 className="card-title">
                              {t("label_password")}
                         </h3>
                    </div>
                    <form
                         className="card-body grid gap-3.5"
                         onSubmit={handleSubmit(processForm)}
                    >
                         <div className="flex items-baseline flex-wrap gap-1">
                              <PasswordFloatingInput
                                   type="password"
                                   label={t("label_old_password")}
                                   {...register("old_password")}
                                   isInValid={!!errors.old_password}
                                   isRequired
                              />
                              {errors.old_password && (
                                   <Feedback
                                        text={errors.old_password.message}
                                        isInValid={!!errors.old_password}
                                   />
                              )}
                         </div>
                         <div className="flex items-baseline flex-wrap gap-1">
                              <PasswordFloatingInput
                                   type="password"
                                   label={t("label_new_password")}
                                   {...register("new_password")}
                                   isInValid={!!errors.new_password}
                                   isRequired
                              />
                              {errors.new_password && (
                                   <Feedback
                                        text={errors.new_password.message}
                                        isInValid={!!errors.new_password}
                                   />
                              )}
                         </div>
                         <div className="flex items-baseline flex-wrap gap-1 mb-2.5">
                              <PasswordFloatingInput
                                   type="password"
                                   label={t("label_cpassword")}
                                   {...register("confirm_password")}
                                   isInValid={!!errors.confirm_password}
                                   isRequired
                              />
                              {errors.confirm_password && (
                                   <Feedback
                                        text={errors.confirm_password.message}
                                        isInValid={!!errors.confirm_password}
                                   />
                              )}
                         </div>
                         <div className="flex justify-end">
                              <Button type="submit" className="btn-primary w-[unset]" pending={isLoading}>
                                   {t("reset_password")}
                              </Button>
                         </div>
                    </form>
               </div>
          </>
     )
}

export default ChangePassword;
