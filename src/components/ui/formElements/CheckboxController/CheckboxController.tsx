import { ChangeEvent, forwardRef, InputHTMLAttributes } from 'react';
import { cn } from '../../../../lib/utils';
import { Controller, useFormContext } from 'react-hook-form';
import Feedback from '../Feedback/Feedback';

interface CheckboxControllerProps extends InputHTMLAttributes<HTMLInputElement> {
    type: "checkbox";
    controllerType: "checkbox" | "switch";
    label: string;
    name: string;
    isRequired?: boolean;
    isValid?: boolean;
    isInValid?: boolean;
    rules?: any;
}

const CheckboxController = forwardRef<HTMLInputElement, CheckboxControllerProps>(
    ({ name, label, type, controllerType, className, isRequired, isValid, isInValid, rules, onChange, ...props }, ref) => {
        const { control, formState: { errors } } = useFormContext();

        const error = errors[name];

        return (
            <Controller
                name={name}
                control={control}
                rules={rules}
                render={({ field }) => (
                    <div className="flex flex-col items-start gap-1">
                        <label className={cn(`form-label ${controllerType}`, className)}>
                            <span className="me-1">{label}</span>
                            <input
                                {...field}
                                {...props}
                                ref={ref}
                                type={type}
                                checked={field.value === 1}
                                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                                    const newValue = e.target.checked ? 1 : 0; // Convert to number
                                    field.onChange(newValue);
                                    onChange && onChange(e);
                                }}
                                className={cn(`${controllerType}`)}
                            />
                        </label>
                        {error && <Feedback text={error.message?.toString()} isInValid={!!error} />}
                    </div>
                )}
            />
        );
    }
);

CheckboxController.displayName = "CheckboxController";

export default CheckboxController;
