import { useTranslation } from "react-i18next";
import { Button, CustomLink, Feedback, FloatingLabelInput, Logo, Modal, PasswordFloatingInput, WrapperComponent } from "../../../components/ui/main"
import useAppPaths from "../../../hooks/useAppPaths";
import { z } from "zod";
import i18n from "../../../translations/i18n";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRequestOtpMutation, useSignUpMutation } from "../../../store/features/auth/authApiSlice";
import OtpSignUp from "./signup-otp/OtpSignUp";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import success from "../../../components/ui/common/Animations/success-lottie.json"
import welcomeGreet from "../../../components/ui/common/Animations/welcome-greeting.json"
import { cn } from "../../../lib/utils";

const usernameSchema = z.object({
     username: z.string().min(10, i18n.t("error_required_phone_number"))
})
export type Inputs = z.infer<typeof usernameSchema>;

const finalStepSchema = z.object({
     email: z.string().email(i18n.t("error_invalid_email")),
     password: z.string().min(6, i18n.t("error_invalid_password")),
     cpassword: z.string(),
     referance: z.string().optional(),
     terms_condition: z.boolean().refine(value => value === true, i18n.t("error_accept_terms"))
}).refine(data => data.password === data.cpassword, {
     message: i18n.t("error_passwords_mismatch"),
     path: ["cpassword"]
});
export type FinalStepInputs = z.infer<typeof finalStepSchema>;

const Signup = () => {

     const { t } = useTranslation();
     const { getPagePath } = useAppPaths()
     const navigate = useNavigate();
     const [signupStep, setSignupStep] = useState(0);
     const [showSuccessModal, setShowSuccessModal] = useState(false);
     const [statusMessage, setStatusMessage] = useState<string | null>(null);
     const [backendErrors, setBackendErrors] = useState<Record<string, string>>({});
     const [showWelcome, setShowWelcome] = useState(false);


     const [requestOtp, { isLoading: requestingOtp }] = useRequestOtpMutation();
     const [signUp, { data: response, isLoading }] = useSignUpMutation();

     const Form = useForm({
          resolver: zodResolver(usernameSchema),
          defaultValues: {
               username: ""
          }
     })
     const { register, handleSubmit, setValue, getValues, formState: { errors } } = Form;

     const finalForm = useForm({
          resolver: zodResolver(finalStepSchema),
          defaultValues: {
               email: "",
               password: "",
               cpassword: "",
               referance: "",
               terms_condition: false
          }
     });
     const { register: registerFinal, handleSubmit: handleFinalSubmit, formState: { errors: finalErrors } } = finalForm;

     const handleSignUpSubmit: SubmitHandler<Inputs> = async ({ username }) => {
          try {
               await requestOtp({
                    mobile: username,
                    action_id: "signup"
               }).unwrap()
               setValue("username", username)
               setSignupStep(1);
          } catch (error) {
               console.log("error", error);
          }
     }

     const onFinalSubmit: SubmitHandler<FinalStepInputs> = async (data) => {
          console.log(data);
          try {
               const signUpResponse = await signUp({
                    mobile: getValues("username"),
                    email: data.email,
                    password: data.password,
                    retypePassword: data.cpassword,
                    referanceBy: data.referance,
                    termsCondition: data.terms_condition
               }).unwrap();
               console.log("User registered successfully", signUpResponse);
               if (signUpResponse.success) {
                    setShowSuccessModal(true)
                    setStatusMessage(signUpResponse?.statusMessage)
               }
          } catch (error) {
               console.log("error", error);
               if (error?.data?.statusCode === 422 && error?.data?.data?.length) {
                 const errorMapping: Record<string, string> = {};
                 error?.data?.data.forEach((err: { field: string; message: string }) => {
                   errorMapping[err.field] = err.message;
                 });
                 setBackendErrors(errorMapping);
               }
          }
     };

     // if (response?.success) {
     //      // navigate(getPagePath("sign-in"))
     // }

     return (
          <>
               <WrapperComponent title={t('title_sign_up')}>
                    <div className="card 2xl:max-w-[600px] xl:max-w-[500px] md:max-w-[370px] w-full border-none rounded-2xl shadow-[2px_3px_15px_rgba(0,0,0,0.1)] dark:shadow-[0px_1px_15px_6px_#1f2f41b5] dark:bg-[#172331]">
                         <div className="card-body flex flex-col justify-center gap-5 pt-8 pb-10 lg:pb-12 px-6 xl:px-16 2xl:px-24 min-h-[400px]">
                              {signupStep === 0 && (
                                   <form onSubmit={handleSubmit(handleSignUpSubmit)} className="flex flex-col justify-center gap-5">

                                        <div className="text-center">
                                             <Logo />
                                        </div>
                                        <h3 className="text-xl font-semibold text-center text-gray-800 mt-[-15px]"> {t("join_now")}</h3>
                                        <p className="text-sm text-center text-gray-500 mb-2">{t("join_now_text")}</p>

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
                                        <Button type="submit" className="btn-primary" pending={requestingOtp}>
                                             {t('continue')}
                                        </Button>
                                        {/* <Button onClick={() => setShowSuccessModal(true)}>gdf</Button> */}
                                   </form>
                              )}

                              {/* OTP Verification Step */}
                              {signupStep === 1 && (
                                   <OtpSignUp phone={getValues("username")} setSignupStep={setSignupStep} />
                              )}

                              {/* Additional Signup Fields After OTP Verification */}
                              {signupStep === 2 && (
                                   <form onSubmit={handleFinalSubmit(onFinalSubmit)} className="flex flex-col justify-center gap-4 mt-3">
                                        <div className="flex flex-col gap-1">
                                             <FloatingLabelInput
                                                  type="text"
                                                  label={t('label_phone_number')}
                                                  value={getValues("username")}
                                                  disabled
                                             />
                                        </div>
                                        <div className="flex flex-col gap-1">
                                             <FloatingLabelInput
                                                  type="text"
                                                  label={t('label_email')}
                                                  {...registerFinal("email")}
                                                  isInValid={!!finalErrors.email}
                                                  isRequired
                                             />
                                             {finalErrors.email && <Feedback text={finalErrors.email.message} isInValid />}
                                             {backendErrors.email && <Feedback text={backendErrors.email} isInValid />}
                                        </div>
                                        <div className="flex flex-col gap-1">
                                             <PasswordFloatingInput
                                                  type="text"
                                                  label={t('label_password')}
                                                  {...registerFinal("password")}
                                                  isInValid={!!finalErrors.password}
                                                  isRequired
                                             />
                                             {finalErrors.password && <Feedback text={finalErrors.password.message} isInValid />}
                                             {backendErrors.password && <Feedback text={backendErrors.password} isInValid />}
                                        </div>
                                        <div className="flex flex-col gap-1">
                                             <PasswordFloatingInput
                                                  type="text"
                                                  label={t('label_cpassword')}
                                                  {...registerFinal("cpassword")}
                                                  isInValid={!!finalErrors.cpassword}
                                                  isRequired
                                             />
                                             {finalErrors.cpassword && <Feedback text={finalErrors.cpassword.message} isInValid />}
                                             {backendErrors.cpassword && <Feedback text={backendErrors.cpassword} isInValid />}
                                        </div>
                                        <div className="flex flex-col gap-1">
                                             <FloatingLabelInput
                                                  type="text"
                                                  label={t('label_referance')}
                                                  {...registerFinal("referance")}
                                                  isInValid={!!finalErrors.referance}
                                             />
                                             {finalErrors.referance && <Feedback text={finalErrors.referance.message} isInValid />}
                                        </div>
                                        <div className="flex flex-col gap-1">
                                             <label className="form-label flex items-center gap-2.5">
                                                  <input type="checkbox" {...registerFinal("terms_condition")} className="checkbox" />
                                                  {t("terms_condition")}
                                             </label>
                                             {finalErrors.terms_condition && <Feedback text={finalErrors.terms_condition.message} isInValid />}
                                        </div>
                                        <Button type="submit" pending={isLoading} className="btn-primary">{t('sign_up')}</Button>

                                   </form>
                              )}

                              {/* Register Link */}
                              <div className='text-gray-600 text-center text-sm'>
                                   {t("have_account")}{' '}
                                   <CustomLink to={getPagePath("sign-in")} className='link-primary'>
                                        {t("sign_in")}
                                   </CustomLink>
                              </div>
                         </div>
                    </div>
               </WrapperComponent>
               {showSuccessModal && (
                    <Modal
                         id="success_model"
                         isOpen={showSuccessModal}
                         className="min-h-[400px] justify-center"
                         onIsOpenChange={(isOpen) => {
                              if (!isOpen) {
                                   setShowSuccessModal(false);
                                   navigate(getPagePath("sign-in")); // Redirect to sign-in when modal closes
                              }
                         }}
                    >
                         <div className="p-6 text-center">
                              <div className="relative">
                                   <div className="absolute top-[-80px] md:top-[-60%] left-[17%] md:left-[15%] z-0">
                                        {showWelcome ? <Lottie animationData={welcomeGreet} loop={false} className={cn("w-[80%] h-[80%]")} /> : ''}
                                   </div>
                                   <div className="relative z-1">
                                        <div className="flex justify-center">
                                             <Lottie
                                                  onComplete={() => setShowWelcome(true)}
                                                  animationData={success}
                                                  loop={false}
                                                  className={cn("w-32")}
                                             />
                                        </div>
                                        <h3 className="text-xl font-bold text-[#00c885]">{t("signup_successfull")}!</h3>
                                        <p className="text-gray-700 mt-2">{statusMessage || t("subscription_message")}!</p>
                                        <Button
                                             className="btn btn-md btn-primary mt-4 w-[auto]"
                                             onClick={() => {
                                                  setShowSuccessModal(false);
                                                  navigate(getPagePath("sign-in")); // Redirect on button click
                                             }}
                                        >
                                             {t("got_it")}
                                        </Button>
                                   </div>
                              </div>
                         </div>
                    </Modal>
               )}
          </>
     )
}

export default Signup
