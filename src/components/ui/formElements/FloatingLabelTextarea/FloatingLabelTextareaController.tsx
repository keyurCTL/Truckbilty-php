import { ChangeEvent, FocusEvent, forwardRef, TextareaHTMLAttributes, useState } from 'react';
import { cn } from '../../../../lib/utils';
import { Controller, useFormContext } from 'react-hook-form';
import Feedback from '../Feedback/Feedback';

interface FloatingLabelTextareaControllerProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: string;
    name: string;
    isRequired?: boolean;
    isValid?: boolean;
    isInValid?: boolean;
    rules?: any; // Validation rules
}

const FloatingLabelTextareaController = forwardRef<HTMLTextAreaElement, FloatingLabelTextareaControllerProps>(
    ({ label, name, className, isRequired, isValid, isInValid, rules, onChange, onBlur, ...props }, ref) => {
        const { control, formState: { errors } } = useFormContext();
        const [isFocused, setIsFocused] = useState(false);

        const error = errors[name];

        return (
            <Controller
                name={name}
                control={control}
                rules={rules}
                render={({ field }) => (
                    <div className="relative w-full">
                        <textarea
                            {...field}
                            {...props}
                            ref={ref}
                            placeholder=""
                            onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
                                field.onChange(e);
                                onChange && onChange(e);
                            }}
                            onFocus={() => setIsFocused(true)}
                            onBlur={(e: FocusEvent<HTMLTextAreaElement>) => {
                                setIsFocused(e.target.value ? true : false);
                                field.onBlur();
                                onBlur && onBlur(e);
                            }}
                            className={cn(
                                `w-full textarea appearance-none focus:outline-none placeholder-transparent placeholder-shown:select-none`,
                                { "border-success": isValid },
                                { "border-danger": isInValid || error },
                                { "placeholder-inherit": isFocused },
                                className
                            )}
                        />
                        <label
                            className={cn(
                                `form-label w-auto absolute left-4 top-0 origin-[0] px-1 transition-all duration-300 pointer-events-none translate-y-[0.7rem] scale-100 text-gray-500`,
                                { '-translate-y-2 scale-[0.85] font-bold bg-[var(--tw-card-background-color)]': isFocused || field.value },
                                { "text-success": isValid },
                                { "text-danger": isInValid || error }
                            )}
                        >
                            {label} {isRequired ? <span className={cn(`text-danger ms-1 font-bold`)}>*</span> : null}
                        </label>
                        {error ? <Feedback text={error.message?.toString()} isInValid={!!error} /> : null}
                    </div>
                )}
            />
        );
    }
);

FloatingLabelTextareaController.displayName = "FloatingLabelTextareaController";

export default FloatingLabelTextareaController;
