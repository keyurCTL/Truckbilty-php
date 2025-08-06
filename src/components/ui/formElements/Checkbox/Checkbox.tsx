import { ChangeEvent, forwardRef, InputHTMLAttributes, useState } from 'react';
import { cn } from '../../../../lib/utils';
import Feedback from '../Feedback/Feedback';

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
    type: "checkbox" | "switch";
    controllerType: "checkbox" | "switch";
    label: string;
    name: string;
    isRequired?: boolean;
    isValid?: boolean;
    isInValid?: boolean;
    errorMessage?: string; // Error message for validation
    value?: number; // The checked state as a number (1 or 0)
    onValueChange?: (value: number) => void; // Callback for value change
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
    (
        { name, label, type, controllerType, className, isRequired, isValid, isInValid, errorMessage, value = 0, onValueChange, onChange, ...props },
        ref
    ) => {
        const [checked, setChecked] = useState(value === 1);

        const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
            const newValue = e.target.checked ? 1 : 0;
            setChecked(e.target.checked);
            onValueChange && onValueChange(newValue);
            onChange && onChange(e);
        };

        return (
            <div className="flex flex-col items-start gap-1">
                <label className={cn(`form-label ${controllerType}`, className)}>
                    <span className="me-1">{label}</span>
                    <input
                        {...props}
                        ref={ref}
                        name={name}
                        type={type}
                        checked={checked}
                        onChange={handleChange}
                        className={cn(`${controllerType}`)}
                    />
                </label>
                {errorMessage && <Feedback text={errorMessage} isInValid={!!errorMessage} />}
            </div>
        );
    }
);

Checkbox.displayName = "Checkbox";

export default Checkbox;
