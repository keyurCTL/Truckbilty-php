import { useTranslation } from "react-i18next";
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, CustomLink, Feedback, FloatingLabelInput, Logo, PasswordFloatingInput, WrapperComponent } from "../../../components/ui/main";
import { Inputs, validationSchema } from "./schema";
// import { useSignInMutation } from "../../../store/features/auth/authApiSlice";
import useAppPaths from "../../../hooks/useAppPaths";

const SignIn = () => {
     const { t } = useTranslation();
     const {getPagePath} = useAppPaths()
     // const [signIn, { data: encryptedData, isLoading }] = useSignInMutation()

     const Form = useForm<Inputs>({
          resolver: zodResolver(validationSchema),
          defaultValues: {
               email: "",
               password: "",
               rememberMe: false
          },
     });
     const { register, handleSubmit, formState: { errors } } = Form;

     const processForm: SubmitHandler<Inputs> = async formData => {
          // delete formData.rememberMe
          // await signIn(formData).unwrap()
          console.log(formData);
          
     };

     // const dataSignInDec = encryptedData ? decResHelper(encryptedData, true) : undefined;

     // useEffect(() => {
     //      if (dataSignInDec?.success) {
     //           const userInfo: CurrentUser = dataSignInDec?.data?.accessToken
     //           // setRememberMeUser(getValues("rememberMe"));
     //           // onRememberMeChange(getValues("rememberMe"));
     //           // dispatch(signInSuccess({data: {...data.data, rememberMe: getValues("rememberMe")}}))
     //           // navigate(`/panel/${userInfo?.id}/dashboard`, { replace: true })
     //           navigate(`/panel/dashboard`, { replace: true })
     //      }
     // }, [dataSignInDec])

     return (
          <WrapperComponent title={t("title_sign_in")}>
               <div className="card 2xl:max-w-[600px] xl:max-w-[500px] md:max-w-[370px] w-full border-none rounded-2xl shadow-[2px_3px_15px_rgba(0,0,0,0.1)] dark:shadow-[0px_1px_15px_6px_#1f2f41b5] dark:bg-[#172331]">
                    <div className="card-body flex flex-col justify-center gap-5 pt-8 pb-10 lg:pb-12 px-6 xl:px-16 2xl:px-24 min-h-[400px]">
                         <form onSubmit={handleSubmit(processForm)} className="flex flex-col justify-center gap-5">
                              <div className="text-center">
                                   <Logo />
                                   {/* <h3 className="text-xl font-semibold text-gray-900 leading-none mb-2.5">{heading}</h3> */}
                              </div>
                              <div className="flex flex-col gap-1">
                                   <FloatingLabelInput
                                        type="email"
                                        label={t("label_username")}
                                        {...register("email")}
                                        // isValid={!!getValues('email') && !errors.email}
                                        isInValid={!!errors.email}
                                        isRequired
                                   />
                                   {errors && errors.email ? <Feedback text={errors.email.message} isInValid={!!errors.email} /> : null}
                              </div>
                              <div className="flex flex-col gap-1">
                                   <PasswordFloatingInput
                                        type="password"
                                        label={t("label_password")}
                                        {...register("password")}
                                        // isValid={!!getValues('password') && !errors.password}
                                        isInValid={!!errors.password}
                                        isRequired
                                   />
                                   {errors.password && <Feedback text={errors.password.message} isInValid={!!errors.password} />}
                                   <div className="flex items-center justify-between gap-1 mt-3">
                                        <div className="flex flex-col gap-1">
                                             <label className="form-label flex items-center gap-2.5">
                                                  <input type="checkbox" {...register("rememberMe")} className="checkbox" />
                                                  {t("remember_me")}
                                             </label>
                                        </div>
                                        <CustomLink className="font-medium" to={getPagePath("forgot-password")}>{t("forgot_password")}</CustomLink>
                                   </div>
                              </div>

                              <Button type="submit" className="btn-primary">{t("sign_in")}</Button>
                              <div className="flex items-center text-center">
                                   <div className="flex-1 border-b border-gray-300 mr-1"></div>
                                   <p className="text-sm text-gray-900">{t("or")}</p>
                                   <div className="flex-1 border-b border-gray-300 ml-1"></div>
                              </div>
                         </form>

                         <div className="flex flex-col">
                              <div className="w-full text-center py-3 text-gray-900 rounded-t-md font-medium bg-gray-200 text-2sm border-b-[1px] border-gray-300">
                                   <CustomLink className="underline underline-offset-2" to={getPagePath("otp-signin")}>{t("sign_in_with_otp")}</CustomLink>
                              </div>
                              <div className="w-full text-center py-3 text-gray-900 rounded-b-md font-medium bg-gray-200 text-2sm">
                                   {t("sign_in_using")} <CustomLink className="underline underline-offset-2" to={getPagePath("authenticator-signin")}>{t("authenticator_app")}</CustomLink>
                              </div>
                         </div>
                    </div>
               </div>
          </WrapperComponent>
     );
};

export default SignIn;
