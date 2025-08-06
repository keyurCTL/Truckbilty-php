import { t } from "i18next";
import {
  Button,
  CustomLink,
  Feedback,
  FloatingLabelInput,
  Logo,
  WrapperComponent,
} from "../../../components/ui/main";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import VerifyOtp from "./verify-otp/VerifyOtp";
import { useState } from "react";
import { Inputs, validationSchema } from "./schema";
import { useRequestOtpMutation } from "../../../store/features/auth/authApiSlice";
import useAppPaths from "../../../hooks/useAppPaths";

const OtpSignin = () => {
  const { getPagePath } = useAppPaths()
  // const navigate = useNavigate();
  const [step, setStep] = useState(0);

  const { phone: paramPhone } = useParams(); // using params if needed

  const Form = useForm<Inputs>({
    resolver: zodResolver(validationSchema),
    defaultValues: {
      phone: paramPhone || "", // set default value from params if it exists
    },
  });
  const {
    register,
    handleSubmit,
    getValues,
    watch,    
    setValue,
    formState: { errors },
  } = Form;

  // Use useLazyRequestOtpQuery to trigger the query manually
  const [requestOtp] = useRequestOtpMutation();

  // Handle form submission
  // const processForm: SubmitHandler<Inputs> = async (formData) => {
  //   const responseEnc = await requestOtp(formData);

  //   const dataRequestOtpDec = responseEnc
  //     ? decResHelper(responseEnc.data, true)
  //     : undefined;

  //   if (dataRequestOtpDec?.success) {
  //     setStep(1);
  //   }
  // };
  const processForm: SubmitHandler<Inputs> = async (formData) => {
    const awaitRes = await requestOtp(formData);
    const response = awaitRes?.data;

    if (response?.success) {
      setStep(1);
    }
  };

  console.log(watch("phone"), "watch");
  console.log(getValues("phone"), "getValues");

  return (
    <>
      <WrapperComponent title={t("title_otp_signin")}>
        <div className="card 2xl:max-w-[600px] xl:max-w-[500px] md:max-w-[370px] w-full border-none rounded-2xl shadow-[2px_3px_15px_rgba(0,0,0,0.1)]">
          {step == 1 ? (
            <VerifyOtp phone={getValues("phone")} onStepChange={setStep} setValue={setValue} />
          ) : (
            <form
              onSubmit={handleSubmit(processForm)}
              className="card-body flex flex-col gap-5 pt-8 pb-12 px-6 xl:px-16 2xl:px-24"
            >
              <div className="text-center">
                <Logo />
              </div>
              <div className="flex flex-col gap-1">
                <FloatingLabelInput
                  type="tel"
                  label={t("label_phone")}
                  isInValid={!!errors.phone}
                  isRequired
                  {...register("phone")}
                />
                {errors.phone && (
                  <Feedback
                    text={errors.phone.message}
                    isInValid={!!errors.phone}
                  />
                )}
              </div>
              <Button type="submit" className="btn-primary">
                {t("get_otp")}
              </Button>
              <div className="flex items-center justify-center">
                <CustomLink className="font-medium" to={getPagePath("sign-in")}>
                  {t("back_to_signin")}
                </CustomLink>
              </div>
              <div className="text-center text-2sm text-gray-700">
                By continuing you agree to our Terms of Use and acknowledge that
                you have read our{" "}
                <CustomLink to={"/"}>Privacy Policy</CustomLink>.
              </div>
            </form>
          )}
        </div>
      </WrapperComponent>
    </>
  );
};

export default OtpSignin;
