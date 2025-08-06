import { ChangeEvent, FocusEvent, forwardRef, InputHTMLAttributes, useState } from "react";
import { cn } from "../../../../lib/utils";

interface PasswordFloatingInputProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    type: "password" | "text"
    name: string
    isValid?: boolean
    isInValid?: boolean
    isRequired?: boolean
}

const PasswordFloatingInput = forwardRef<HTMLInputElement, PasswordFloatingInputProps>(
    ({ label, className, isRequired, onChange, onBlur, isValid, isInValid, ...props }, ref) => {
        const [isFocused, setIsFocused] = useState(false);
        const [visiblePassword, setVisiblePassword] = useState<boolean>(false);

        return (
            <div className="relative w-full">
                <input ref={ref}
                    {...props}
                    type={visiblePassword ? "text" : "password"}
                    placeholder=""
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                        onChange && onChange(e);
                    }}
                    onFocus={() => setIsFocused(true)}
                    onBlur={(e: FocusEvent<HTMLInputElement>) => {
                        onBlur && onBlur(e)
                        setIsFocused(e.target.value ? e.target.value !== '' ? true : false : false)
                    }}
                    className={cn(`w-full input appearance-none focus:outline-none placeholder-transparent placeholder-shown:select-none`, { "border-success": isValid }, { "border-danger": isInValid }, { "placeholder-inherit": (isFocused) }, className)} />
                <label
                    className={cn(`form-label w-auto absolute left-4 top-0 px-1 origin-[0] transition-all duration-300 pointer-events-none translate-y-[0.7rem] scale-100 text-gray-500`, { '-translate-y-2 scale-[0.85] font-bold bg-[var(--tw-card-background-color)]': (isFocused) }, { "text-success": isValid }, { "text-danger": isInValid })}
                >
                    {label} {isRequired ? <span className={cn(`text-danger ms-1 font-bold`)}>*</span> : null}
                </label>

                <div className="btn absolute top-0 right-0" onClick={() => {
                    setVisiblePassword(!visiblePassword);
                }}>
                    {visiblePassword ? <i className="ki-duotone ki-eye text-[var(--tw-gray-600)]"></i>
                        : <i className="ki-duotone ki-eye-slash text-[var(--tw-gray-600)]">
                        </i>}
                </div>
            </div>
        );
    }
)

PasswordFloatingInput.displayName = "PasswordFloatingInput"

export default PasswordFloatingInput;