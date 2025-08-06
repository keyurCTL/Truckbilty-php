import React, { Dispatch, SetStateAction, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import {
  Button,
  CustomLink,
  OtpInput,
  WrapperComponent,
} from "../../../../components/ui/main";
import OTPTimer from "../../login/otp-login/OTPTimer";
import { UseFormSetValue } from "react-hook-form";
import { useRequestOtpMutation, useVerifyOtpMutation } from "../../../../store/features/auth/authApiSlice";
import useAppPaths from "../../../../hooks/useAppPaths";

interface VerifyOtpProps {
  phone: string;
  onStepChange: Dispatch<SetStateAction<number>>;
  setValue: UseFormSetValue<{
    phone?: string;
  }>
}

const VerifyOtp: React.FC<VerifyOtpProps> = (props) => {
  const { phone, onStepChange, setValue } = props;
  const navigate = useNavigate();
  const { getPagePath } = useAppPaths()
  const { t } = useTranslation();

  const [requestOtp, { data: requestOtpData }] =
    useRequestOtpMutation();
  const [verifyOtp] = useVerifyOtpMutation();

  const [canResend, setCanResend] = useState(false); // Control if the resend OTP button is clickable

  // Function to handle OTP submission
  const onOtpSubmit = async (otp: string) => {
    try {
      const awaitResponse = await verifyOtp({
        otp,
        mobile: phone,
        type: "login",
      }).unwrap();
      const response = awaitResponse

      // const decryptedResponse: DecryptedResponse = decResHelper(response);
      // const userInfo: CurrentUser = jwtDecode(response?.data?.accessToken)

      if (response?.success) {
        // navigate(`/panel/${userInfo?.id}/dashboard`);
        navigate(getPagePath("dashboard"));
      }
    } catch (err) {
      console.error("Failed to verify OTP:", err);
    }
  };

  // Function to handle Resend OTP
  const handleResendOtp = async () => {
    if (canResend) {
      try {
        //    await resendOtp({ mobile: phone, type: "login" }).unwrap();
        await requestOtp({ mobile: phone });
        //    await resendOtp({ mobile: phone, type: "login" }).unwrap();
        setCanResend(false); // Disable resend button again
      } catch (err) {
        console.error("Failed to resend OTP:", err);
      }
    }
  };

  return (
    <WrapperComponent title={t("title_sign_in")}>
      <div className="card 2xl:max-w-[600px] xl:max-w-[500px] md:max-w-[370px] w-full border-none rounded-2xl shadow-[2px_3px_15px_rgba(0,0,0,0.1)]">
        <form
          className="card-body flex flex-col justify-center gap-6 py-10 lg:py-12 px-6 xl:px-16 2xl:px-24"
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
                  <Button
                    className="btn-sm btn-light btn-clear w-auto"
                    onClick={() => {
                      onStepChange((prev) => prev - 1);
                      setValue("phone", phone)
                    }}
                  >
                    <i className="ki-duotone ki-pencil"></i>
                  </Button>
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
          <div className="flex items-center justify-center">
            <CustomLink className="font-medium" to={"/signin"}>
              {t("back_to_signin")}
            </CustomLink>
          </div>
        </form>
      </div>
    </WrapperComponent>
  );
};

export default VerifyOtp;
