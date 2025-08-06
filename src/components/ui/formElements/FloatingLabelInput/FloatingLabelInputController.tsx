import { ChangeEvent, FocusEvent, forwardRef, InputHTMLAttributes, useState } from 'react';
import { cn } from '../../../../lib/utils';
import { Controller, useFormContext } from 'react-hook-form';
import Feedback from '../Feedback/Feedback';

interface FloatingLabelInputControllerProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    type: "color" | "date" | "datetime-local" | "email" | "file" | "hidden" | "image" | "month" | "number" | "password" | "search" | "tel" | "text" | "time" | "url" | "week";
    name: string;
    isRequired?: boolean;
    isValid?: boolean;
    isInValid?: boolean;
    rules?: any;  // Rules for validation
}

const FloatingLabelInputController = forwardRef<HTMLInputElement, FloatingLabelInputControllerProps>(
    ({ type, label, name, className, isRequired, isValid, isInValid, rules, onChange, onBlur, ...props }, ref) => {
        const { control, formState: { errors } } = useFormContext();
        const [isFocused, setIsFocused] = useState(false);

        const error = errors[name];

        return (
            <Controller
                name={name}
                control={control}
                rules={rules}
                render={({ field }) => {
                    console.log("field.value", typeof field.value);
                    console.log("isFocused", isFocused);

                    return (
                        <div className="relative w-full">
                            <input
                                {...field}
                                {...props}
                                ref={ref}
                                type={type}
                                placeholder=""
                                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                                    field.onChange(e);
                                    onChange && onChange(e);
                                }}
                                onFocus={() => setIsFocused(true)}
                                onBlur={(e: FocusEvent<HTMLInputElement>) => {
                                    setIsFocused(e.target.value ? true : false);
                                    field.onBlur();
                                    onBlur && onBlur(e);
                                }}
                                className={cn(
                                    `w-full input appearance-none focus:outline-none placeholder-transparent placeholder-shown:select-none`,
                                    { "border-success": isValid },
                                    { "border-danger": isInValid || error },
                                    { "placeholder-inherit": isFocused },
                                    className
                                )}
                                value={field.value}
                            />
                            <label
                                className={cn(
                                    `form-label w-auto absolute left-4 top-0 origin-[0] px-1 transition-all duration-300 pointer-events-none translate-y-[0.7rem] scale-100 text-gray-500`,
                                    { '-translate-y-2 scale-[0.85] font-bold bg-[var(--tw-card-background-color)]': isFocused || field.value != "" },
                                    { "text-success": isValid },
                                    { "text-danger": isInValid || error }
                                )}
                            >
                                {label} {isRequired ? <span className={cn(`text-danger ms-1 font-bold`)}>*</span> : null}
                            </label>
                            {error ? <Feedback text={error.message?.toString()} isInValid={!!error} /> : null}
                        </div>
                    )
                }}
            />
        );
    }
);

FloatingLabelInputController.displayName = "FloatingLabelInputController";

export default FloatingLabelInputController;
