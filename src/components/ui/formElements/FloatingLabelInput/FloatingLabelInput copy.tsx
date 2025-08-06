import { ChangeEvent, FocusEvent, forwardRef, InputHTMLAttributes, useState } from 'react';
import { cn } from '../../../../lib/utils';

interface FloatingLabelInputProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    type: "color" | "date" | "datetime-local" | "email" | "file" | "hidden" | "image" | "month" | "number" | "password" | "search" | "tel" | "text" | "time" | "url" | "week";
    isRequired?: boolean;
    isValid?: boolean
    isInValid?: boolean
}

const FloatingLabelInput = forwardRef<HTMLInputElement, FloatingLabelInputProps>(
    ({ type, label, name, className, value, isRequired, isValid, isInValid, onChange, onBlur, ...props }, ref) => {
        const [isInnerValue, setIsInnerValue] = useState<boolean>();
        const [isFocused, setIsFocused] = useState(false);

        return (
            <div className="relative w-full">
                <input
                    {...props}
                    ref={ref}
                    type={type}
                    name={name}
                    value={value}
                    placeholder=''
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                        onChange && onChange(e);
                        if ((typeof e.target.value == "string" && e.target.value != "") || typeof e.target.value == "number" && String(e.target.value) != "") {
                            setIsInnerValue(true)
                        } else {
                            setIsInnerValue(false)
                        }
                    }}
                    onFocus={() => setIsFocused(true)}
                    onBlur={(e: FocusEvent<HTMLInputElement>) => {
                        setIsFocused(value ? value !== '' ? true : false : false)
                        onBlur && onBlur(e)
                    }}
                    className={cn(`w-full input appearance-none focus:outline-none placeholder-transparent placeholder-shown:select-none`, { "border-success": isValid }, { "border-danger": isInValid }, { "placeholder-inherit": (value || isFocused || isInnerValue) }, className)}
                />
                <label
                    className={cn(`form-label w-auto absolute left-4 top-0 origin-[0] px-1 transition-all duration-300 pointer-events-none translate-y-[0.7rem] scale-100 text-gray-500`, { '-translate-y-2 scale-[0.85] font-bold bg-[var(--tw-card-background-color)]': (value || isFocused || isInnerValue) }, { "text-success": isValid }, { "text-danger": isInValid })}
                >
                    {label} {isRequired ? <span className={cn(`text-danger ms-1 font-bold`)}>*</span> : null}
                </label>
            </div>
        );
    }
)

FloatingLabelInput.displayName = "FloatingLabelInput"

export default FloatingLabelInput;
