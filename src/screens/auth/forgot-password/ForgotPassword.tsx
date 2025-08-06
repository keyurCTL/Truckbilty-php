import { useTranslation } from "react-i18next";
import { Button, CustomLink, Feedback, FloatingLabelInput, Logo, WrapperComponent } from "../../../components/ui/main"
import useAppPaths from "../../../hooks/useAppPaths";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import i18n from "../../../translations/i18n";
import { useRequestOtpMutation } from "../../../store/features/auth/authApiSlice";
import ForgotPwOtp from "./ForgotPwOtp";

const usernameSchema = z.object({
     username: z.string().min(10, i18n.t("error_required_phone_number")),
});

export type Inputs = z.infer<typeof usernameSchema>;

const ForgotPassword = () => {
     const { t } = useTranslation();
     const { getPagePath } = useAppPaths();

     const [requestOtp, {data: otpRequested, isLoading}] = useRequestOtpMutation();

     const Form = useForm<Inputs>({
          resolver: zodResolver(usernameSchema),
          defaultValues: {
               username: ''
          }
     });

     const { register, handleSubmit, getValues, formState: { errors } } = Form;

     const handleForgotPasswordSubmit : SubmitHandler<Inputs> = async({username}) => {
          try {
               await requestOtp({
                    mobile: username,
                    action_id: "reset-password"
               }).unwrap()
               console.log("otp requested for reset Password");
               // navigate("/auth/otp-forgot-password")
          } catch (error) {
               console.log("error" , error);
          }
     }

     return (
          <>
               <WrapperComponent title={t('title_forgot_password')}>
                    <div className="card 2xl:max-w-[600px] xl:max-w-[500px] md:max-w-[370px] w-full border-none rounded-2xl shadow-[2px_3px_15px_rgba(0,0,0,0.1)] dark:shadow-[0px_1px_15px_6px_#1f2f41b5] dark:bg-[#172331]">
                         <div className="card-body flex flex-col justify-center gap-5 pt-8 pb-10 lg:pb-12 px-6 xl:px-16 2xl:px-24 min-h-[400px]">

                              {(otpRequested?.success) ? 
                                <ForgotPwOtp phone={getValues("username")} /> :
                              <form onSubmit={handleSubmit(handleForgotPasswordSubmit)} className="flex flex-col justify-center gap-5">
                                   <div className="text-center">
                                        <Logo />
                                   </div>

                                   {/* Username Input */}
                                   <div className="flex flex-col gap-1">
                                        <FloatingLabelInput
                                             type="text"
                                             label={t('label_phone_number')}
                                             {...register('username')}
                                             isInValid={!!errors.username}
                                             isRequired
                                        />
                                        {errors.username && <Feedback text={errors.username.message} isInValid />}
                                   </div>

                                   {/* Login/Verify Button */}
                                   <Button type="submit" className="btn-primary" pending={isLoading}>
                                        {t('continue')}
                                   </Button>
                              </form>
                         }

                              {/* Register Link */}
                              <div className='text-gray-600 text-center text-sm fs-6'>
                                   {t("back_to_signin")}{' '}
                                   <CustomLink to={getPagePath("sign-in")} className='link-primary'>
                                        {t("sign_in")}
                                   </CustomLink>
                              </div>
                         </div>
                    </div>
               </WrapperComponent>
          </>
     )
}

export default ForgotPassword
