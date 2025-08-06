import { useTranslation } from "react-i18next";
import {  OtpInput } from "../../../../components/ui/main";
import { useOtpLoginMutation, useRequestOtpMutation, useVerifyOtpMutation } from "../../../../store/features/auth/authApiSlice";
import { useState } from "react";
import OTPTimer from "./OTPTimer";

const OtpLogin = (props) => {

     const { phone, rememberMe } = props;
     const { t } = useTranslation();

     const [verifyOtp] = useVerifyOtpMutation();
     const [requestOtp, { data: requestOtpData }] = useRequestOtpMutation();
     const [OtpLogIn] = useOtpLoginMutation();

     const [canResend, setCanResend] = useState(false); // Control if the resend OTP button is clickable

     // Function to handle OTP submission
     const onOtpSubmit = async (otp: string) => {
          const numberOtp = Number(otp)
          try {
               const awaitResponse = await verifyOtp({
                    verify_otp: numberOtp
               }).unwrap();
               const response = awaitResponse

               // const decryptedResponse: DecryptedResponse = decResHelper(response);
               // const userInfo: CurrentUser = jwtDecode(response?.data?.accessToken)

               if (response?.success) {
                    await OtpLogIn({rememberMe: rememberMe}).unwrap();
                    // navigate(`/panel/${userInfo?.id}/dashboard`);
                    // navigate(getPagePath("dashboard"));
               }
          } catch (err) {
               console.error("Failed to verify OTP:", err);
          }
     };

     // Function to handle Resend OTP
     const handleResendOtp = async () => {
          if (canResend) {
               try {
                    await requestOtp({ phone: phone, action_id: "login-otp" });
                    setCanResend(false); // Disable resend button again
               } catch (err) {
                    console.error("Failed to resend OTP:", err);
               }
          }
     };

     return (
          <>
               <form
                    className="card-body flex flex-col justify-center gap-6 py-10 lg:py-4 px-6 xl:px-16 2xl:px-16"
                    onSubmit={(e) => {
                         e.preventDefault();
                    }}
               >
                    <img
                         alt="image"
                         className="dark:hidden h-20 mb-2"
                         src="/media/illustrations/34.svg"
                    />
                    <img
                         alt="image"
                         className="light:hidden h-20 mb-2"
                         src="/media/illustrations/34-dark.svg"
                    />
                    <div className="text-center mb-2">
                         <h3 className="text-lg font-semibold text-gray-900 mb-5">
                              {t("verify_phone")}
                         </h3>
                         <div className="flex flex-col">
                              <span className="text-2sm text-gray-600 font-medium mb-1.5">
                                   {t("enter_the_code_sent_to")}
                              </span>
                              <a className="text-sm font-semibold text-gray-900" href="#">
                                   <div className="flex justify-center items-center">
                                        ****** {phone?.slice(-4)}{" "}
                                   </div>
                              </a>
                         </div>
                    </div>

                    <OtpInput length={6} onOtpSubmit={onOtpSubmit} />

                    <div className="flex items-center justify-center mb-2 font-medium">
                         <span className="text-2sm text-gray-600 me-1.5">
                              {t("didnt_received_code")}{" "}
                              <OTPTimer
                                   canResend={canResend}
                                   onCanResendChange={setCanResend}
                                   requestOtpResData={requestOtpData}
                              />
                         </span>
                         <button
                              type="button"
                              className={`text-xs link ${canResend ? "text-primary" : "text-gray-400"
                                   }`}
                              onClick={handleResendOtp}
                              disabled={!canResend}
                         >
                              {t("resend_code")}
                         </button>
                    </div>
               </form>
          </>
     )
}

export default OtpLogin
