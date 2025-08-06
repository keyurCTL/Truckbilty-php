import { useEffect, useRef, useState, ChangeEvent, KeyboardEvent } from "react";
import { cn } from "../../../../lib/utils";

interface OtpInputProps {
  length: number;
  onOtpSubmit: (otp: string) => void;
}

const OtpInput: React.FC<OtpInputProps> = ({ length, onOtpSubmit = () => {} }) => {
  const [otp, setOtp] = useState<string[]>(new Array(length).fill(""));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (index: number, e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (isNaN(Number(value))) return;

    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // Submit trigger
    const combinedOtp = newOtp.join("");
    if (combinedOtp.length === length) onOtpSubmit(combinedOtp);

    // Move to next input if current field is filled
    if (value && index < length - 1 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleClick = (index: number) => {
    // Only focus the input
    inputRefs.current[index]?.focus();

    // Optional focus logic
    if (index > 0 && !otp[index - 1]) {
      const emptyIndex = otp.indexOf("");
      if (emptyIndex !== -1) inputRefs.current[emptyIndex]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>, index: number) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("Text").replace(/\D/g, "").slice(0, length);
    if (!pastedData) return;
  
    const newOtp = [...otp];
    for (let i = 0; i < length; i++) {
      const char = pastedData[i];
      if (char) {
        newOtp[i] = char;
        if (inputRefs.current[i]) {
          inputRefs.current[i]!.value = char;
        }
      }
    }
  
    setOtp(newOtp);
  
    const combinedOtp = newOtp.join("");
    if (combinedOtp.length === length) {
      onOtpSubmit(combinedOtp);
    }
  
    // Move focus to last filled box
    const lastFilledIndex = pastedData.length >= length ? length - 1 : pastedData.length;
    inputRefs.current[lastFilledIndex]?.focus();
  };
  
  return (
    <div className="flex justify-center gap-2 mb-4">
      {otp.map((value, index) => (
        <input
          key={index}
          type="number"
          ref={(input) => (inputRefs.current[index] = input)}
          value={value}
          onChange={(e) => handleChange(index, e)}
          onClick={() => handleClick(index)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={(e) => handlePaste(e, index)}
          className={cn(
            `w-9 h-9 sm:w-11 sm:h-11 border border-gray-400 rounded-lg bg-[var(--tw-light-active)] text-gray-900 text-center text-lg font-semibold focus:outline-none focus:ring`
          )}
          required
        />
      ))}
    </div>
  );
};

OtpInput.displayName = "OtpInput";

export default OtpInput;
