import { ChangeEvent, FocusEvent, forwardRef, InputHTMLAttributes, useState } from 'react';
import { cn } from '../../../../lib/utils';

interface FloatingLabelInputProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    type: "color" | "date" | "datetime-local" | "email" | "file" | "hidden" | "image" | "month" | "number" | "password" | "search" | "tel" | "text" | "time" | "url" | "week";
    isRequired?: boolean;
    isValid?: boolean
    isInValid?: boolean
    autoFocus?: boolean
}

const FloatingLabelInput = forwardRef<HTMLInputElement, FloatingLabelInputProps>(
    ({ type, label, name, className, isRequired, autoFocus, isValid, isInValid, onChange, onBlur, ...props }, ref) => { 
        const [isFocused, setIsFocused] = useState(false);

        return (
            <div className={cn("relative w-full", className)}>
                <input
                    {...props}
                    ref={ref}
                    type={type}
                    name={name}
                    placeholder=''
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                        onChange && onChange(e);
                    }}
                    onFocus={() => setIsFocused(true)}
                    onBlur={(e: FocusEvent<HTMLInputElement>) => {
                        setIsFocused(e.target.value ? e.target.value !== '' ? true : false : false)
                        onBlur && onBlur(e)
                    }}
                    autoFocus={autoFocus}
                    className={cn(`w-full input appearance-none focus:outline-none placeholder-transparent placeholder-shown:select-none`, { "border-success": isValid }, { "border-danger": isInValid }, { "placeholder-inherit": (isFocused) })}
                />
                <label
                    className={cn(`form-label w-auto absolute left-4 top-0 origin-[0] px-1 transition-all duration-300 pointer-events-none translate-y-[0.7rem] scale-100 text-gray-500`, { '-translate-y-2 scale-[0.85] font-bold bg-[var(--tw-card-background-color)]': (isFocused) }, { "text-success": isValid }, { "text-danger": isInValid })}
                >
                    {label} {isRequired ? <span className={cn(`text-danger ms-1 font-bold`)}>*</span> : null}
                </label>
            </div>
        );
    }
)

FloatingLabelInput.displayName = "FloatingLabelInput"

export default FloatingLabelInput;
