import { useState } from 'react';
import { Button, CustomLink, Feedback, FloatingLabelInput, Logo, PasswordFloatingInput, WrapperComponent } from '../../../components/ui/main';
import { useTranslation } from 'react-i18next';
import useAppPaths from '../../../hooks/useAppPaths';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLoginMutation, useRequestOtpMutation, useVerifyLoginMethodMutation } from '../../../store/features/auth/authApiSlice';
import { z } from 'zod';
import i18n from '../../../translations/i18n';
import OtpLogin from './otp-login/OtpLogin';
import TwoFaOtpLogin from './otp-2fa/TwoFaOtpLogin';
import { useNavigate } from 'react-router-dom';

// Define schemas separately
const usernameSchema = z.object({
     username: z.string().min(10, i18n.t("error_required_phone_number")),
     rememberMe: z.boolean().optional().default(false),
});

const passwordSchema = usernameSchema.extend({
     password: z.string().min(2, i18n.t("error_required_password")),
});

export type Inputs = z.infer<typeof passwordSchema>; // Final expected input structure

type identityMethod = 1 | 2 | 3;

const Login = () => {
     const { t } = useTranslation();
     const { getPagePath } = useAppPaths();
     const navigate = useNavigate();

     const [identityMethod, setIdentityMethod] = useState<identityMethod>(null); // State to store login method
     const [username, setUsername] = useState<string>(''); // State to store entered username
     const [otpRequested, setOtpRequested] = useState(false); // Track if OTP request was successful

     const [verifyLoginMethod, { isLoading: isVerifying }] = useVerifyLoginMethodMutation();
     const [logIn, { data: loginResponse, isLoading: isLoggingIn }] = useLoginMutation();
     const [requestOtp] = useRequestOtpMutation();

     // Dynamically select schema based on `identityMethod`
     const validationSchema = identityMethod === 1 ? passwordSchema : usernameSchema;

     const Form = useForm<Inputs>({
          resolver: zodResolver(validationSchema),
          defaultValues: {
               username: '',
               password: '',
               rememberMe: false
          }
     });

     const { register, handleSubmit, setValue, getValues, formState: { errors } } = Form;

     // Step 1: Handle Username Submission
     const handleUsernameSubmit: SubmitHandler<Inputs> = async ({ username }) => {
          try {
               const response = await verifyLoginMethod({ username }).unwrap();

               setIdentityMethod(response?.data?.identityMethod); // Store login method (password, OTP, TFA)
               setUsername(username); // Save username for further submission
               setValue('username', username); // Persist username in form

               const loginMethod = response?.data?.identityMethod;

               console.log("identityMethod", loginMethod);
               if (loginMethod === 2) {
                    // OTP login method selected
                    await handleRequestOtp(username, loginMethod);
                    console.log("otp requested");
               } else if (loginMethod === 3) {
                    // TFA login method selected, directly open the TwoFaOtpLogin component
                    console.log("TFA login - skipping OTP request");
                    setOtpRequested(true); // Mark OTP requested to show TwoFaOtpLogin component
               }
          } catch (error) {
               console.error('Error verifying login method:', error);
          }
     };

     // Request OTP function
     const handleRequestOtp = async (username: string, method: identityMethod) => {
          try {
               const actionId = method === 2 ? "login-otp" : "login-oauth"; // Determine action ID

               const otpResponse = await requestOtp({
                    mobile: username,
                    action_id: actionId
               }).unwrap();

               console.log(`OTP requested successfully for method ${method}:`, otpResponse);
               setOtpRequested(true);
          } catch (error) {
               console.error("Error requesting OTP:", error);
          }
     };

     // Step 2: Handle Login Submission
     const handleLoginSubmit: SubmitHandler<Inputs> = async ({ password, rememberMe }) => {

          if (identityMethod === 1) {
               try {
                    await logIn({ password, rememberMe }).unwrap();
                    // Successful login, redirect to protected route
               } catch (error) {
                    console.error('Login error:', error);
               }
          }
     };

     if (loginResponse?.success) {
          alert("here")
          navigate(getPagePath("dashboard"))
     }

     return (
          <WrapperComponent title={t('title_sign_in')}>
               <div className="card 2xl:max-w-[600px] xl:max-w-[500px] md:max-w-[370px] w-full border-none rounded-2xl shadow-[2px_3px_15px_rgba(0,0,0,0.1)] dark:shadow-[0px_1px_15px_6px_#1f2f41b5] dark:bg-[#172331]">
                    <div className="card-body flex flex-col justify-center gap-5 pt-8 pb-10 lg:pb-12 px-6 xl:px-16 2xl:px-24 min-h-[400px]">
                         {otpRequested ? (
                              identityMethod === 2 ? (
                                   <OtpLogin phone={getValues("username")} rememberMe={getValues("rememberMe")} />
                              ) : (
                                   <TwoFaOtpLogin phone={getValues("username")} rememberMe={getValues("rememberMe")} />
                              )
                         ) : (
                              <form onSubmit={handleSubmit(identityMethod ? handleLoginSubmit : handleUsernameSubmit)} className="flex flex-col justify-center gap-5">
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
                                             disabled={!!identityMethod} // Disable input after submission
                                        />
                                        {errors.username && <Feedback text={errors.username.message} isInValid />}
                                   </div>

                                   {/* Password Input (shown conditionally) */}
                                   {identityMethod === 1 && (
                                        <div className="flex flex-col gap-1">
                                             <PasswordFloatingInput
                                                  type="password"
                                                  label={t('label_password')}
                                                  {...register('password')}
                                                  isInValid={!!errors.password}
                                                  isRequired
                                             />
                                             {errors.password && <Feedback text={errors.password.message} isInValid />}
                                        </div>
                                   )}

                                   <div className="flex items-center justify-between gap-1 mt-3">
                                        <div className="flex flex-col gap-1">
                                             <label className="form-label flex items-center gap-2.5">
                                                  <input type="checkbox" {...register("rememberMe")} className="checkbox" />
                                                  {t("remember_me")}
                                             </label>
                                        </div>
                                        <CustomLink className="font-medium" to={getPagePath("forgot-password")}>{t("forgot_password")}</CustomLink>
                                   </div>

                                   {/* Login/Verify Button */}
                                   <Button type="submit" className="btn-primary" pending={isVerifying || isLoggingIn}>
                                        {t('sign_in')}
                                   </Button>
                              </form>
                         )}

                         {/* Register Link */}
                         <div className='text-gray-600 text-center text-sm fs-6'>
                              {t("not_member")}{' '}
                              <CustomLink to={getPagePath("sign-up")} className='link-primary'>
                                   {t("sign_up")}
                              </CustomLink>
                         </div>
                    </div>
               </div>
          </WrapperComponent>
     );
};

export default Login;
