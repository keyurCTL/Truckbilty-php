import { ChangeEvent, FocusEvent, forwardRef, TextareaHTMLAttributes, useState } from 'react';
import { cn } from '../../../../lib/utils';
import { useFormContext } from 'react-hook-form';

interface FloatingLabelTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: string;
    name: string;
    isRequired?: boolean;
    isValid?: boolean;
    isInValid?: boolean;
    rules?: any; // Validation rules
}

const FloatingLabelTextarea = forwardRef<HTMLTextAreaElement, FloatingLabelTextareaProps>(
    ({ label, name, className, isRequired, isValid, isInValid, rules, onChange, onBlur, value, ...props }, ref) => {
        const [isFocused, setIsFocused] = useState(false);

        return (
            <div className="relative w-full">
                <textarea
                    {...props}
                    ref={ref}
                    placeholder=""
                    onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
                        onChange && onChange(e);
                    }}
                    onFocus={() => setIsFocused(true)}
                    onBlur={(e: FocusEvent<HTMLTextAreaElement>) => {
                        setIsFocused(e.target.value ? true : false);
                        onBlur && onBlur(e);
                    }}
                    className={cn(
                        `w-full textarea appearance-none focus:outline-none placeholder-transparent placeholder-shown:select-none`,
                        { "border-success": isValid },
                        { "border-danger": isInValid },
                        { "placeholder-inherit": isFocused },
                        className
                    )}
                />
                <label
                    className={cn(
                        `form-label w-auto absolute left-4 top-0 origin-[0] px-1 transition-all duration-300 pointer-events-none translate-y-[0.7rem] scale-100 text-gray-500`,
                        { '-translate-y-2 scale-[0.85] font-bold bg-[var(--tw-card-background-color)]': isFocused || value },
                        { "text-success": isValid },
                        { "text-danger": isInValid }
                    )}
                >
                    {label} {isRequired ? <span className={cn(`text-danger ms-1 font-bold`)}>*</span> : null}
                </label>
                {/* <label
                    className={cn(`form-label w-auto absolute left-4 top-0 origin-[0] px-1 transition-all duration-300 pointer-events-none translate-y-[0.7rem] scale-100 text-gray-500`, { '-translate-y-2 scale-[0.85] font-bold bg-[var(--tw-card-background-color)]': (isFocused) }, { "text-success": isValid }, { "text-danger": isInValid })}
                >
                    {label} {isRequired ? <span className={cn(`text-danger ms-1 font-bold`)}>*</span> : null}
                </label> */}
            </div>
        );
    }
);

FloatingLabelTextarea.displayName = "FloatingLabelTextarea";

export default FloatingLabelTextarea;
