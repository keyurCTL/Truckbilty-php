import { Dispatch, SetStateAction, useEffect, useState } from "react";

interface OTPTimerProps {
    canResend: boolean,
    onCanResendChange: Dispatch<SetStateAction<boolean>>,
    requestOtpResData: any | undefined
}

const OTPTimer = (props: OTPTimerProps) => {
    const { onCanResendChange, requestOtpResData } = props
    const [timer, setTimer] = useState<number>(30)

    useEffect(() => {
        if (requestOtpResData && requestOtpResData?.success) {
            setTimer(30)
        }
    }, [requestOtpResData])

    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
            return () => clearInterval(interval);
        } else {
            onCanResendChange(true); // Allow resend after timer hits zero
        }
    }, [timer]);

    return (
        (timer > 0) ? <span className="text-gray-800 font-semibold">({timer}s)</span> : null
    )
}

export default OTPTimer