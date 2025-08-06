import { useTranslation } from "react-i18next";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
     Button,
     CustomLink,
     Feedback,
     Logo,
     PasswordFloatingInput,
     WrapperComponent,
} from "../../../components/ui/main";
import { Inputs, validationSchema } from "./schema";
import useAppPaths from "../../../hooks/useAppPaths";
import { useResetPasswordMutation } from "../../../store/features/auth/authApiSlice";
import { useNavigate, useParams } from "react-router-dom";


const ResetPassword = () => {
     const { t } = useTranslation();
     const { getPagePath } = useAppPaths()
     const navigate = useNavigate();
     const { token } = useParams<{ token: string }>();

     const [resetPassword, {data: response, isLoading}] = useResetPasswordMutation()

     const Form = useForm<Inputs>({
          resolver: zodResolver(validationSchema),
          defaultValues: {
               new_password: "",
               confirm_password: "",
          },
     });

     const {
          register,
          handleSubmit,
          formState: { errors },
     } = Form;

     // Process the form data and submit for password reset
     const processForm: SubmitHandler<Inputs> = async ({ new_password, confirm_password }) => {
          try {
               await resetPassword({
                    password: new_password,
                    retypePassword: confirm_password,
                    token: token
                   }).unwrap();
          } catch (error) {
               console.log("error", error);
          }
     };

     if (response?.success) {
          navigate(getPagePath("sign-in"))
     }

     return (
          <WrapperComponent title={t("title_reset_password")}>
               <div className="card 2xl:max-w-[600px] xl:max-w-[500px] md:max-w-[370px] w-full border-none rounded-2xl shadow-[2px_3px_15px_rgba(0,0,0,0.1)]">
                    <div className="card-body flex flex-col justify-center gap-5 pt-8 pb-10 lg:pb-12 px-6 xl:px-16 2xl:px-24 min-h-[400px]">
                         <form
                              onSubmit={handleSubmit(processForm)}
                              className="flex flex-col justify-center gap-5"
                         >
                              <div className="text-center">
                                   <Logo />
                              </div>
                              <div className="flex flex-col gap-1">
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
                              <div className="flex flex-col gap-1">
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
                              <Button type="submit" className="btn-primary" pending={isLoading}>
                                   {t("reset_password")}
                              </Button>
                              <div className="flex items-center justify-center">
                                   <CustomLink className="font-medium" to={getPagePath("sign-in")}>
                                        {t("back_to_signin")}
                                   </CustomLink>
                              </div>
                         </form>
                    </div>
               </div>
          </WrapperComponent>
     );
};

export default ResetPassword;
