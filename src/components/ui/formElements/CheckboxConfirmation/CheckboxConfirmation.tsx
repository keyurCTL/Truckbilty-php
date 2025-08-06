import { useState, ChangeEvent, forwardRef, InputHTMLAttributes } from 'react';
import { cn } from '../../../../lib/utils';
import Feedback from '../Feedback/Feedback';
import { ConfirmationModal } from '../../main';
import { useTranslation } from 'react-i18next';

interface CheckboxConfirmationProps extends InputHTMLAttributes<HTMLInputElement> {
    type: "checkbox";
    controllerType: "checkbox" | "switch";
    label: string;
    name: string;
    isRequired?: boolean;
    isValid?: boolean;
    isInValid?: boolean;
    errorMessage?: string;
    value?: number;
    onValueChange?: (value: number) => void;
}

const CheckboxConfirmation = forwardRef<HTMLInputElement, CheckboxConfirmationProps>(
    (
        { name, label, type, controllerType, className, errorMessage, value = 0, onValueChange, onChange, ...props },
        ref
    ) => {
        console.log("COMPONENT CHANGED");
        
        const { t } = useTranslation()

        const [checked, setChecked] = useState(value === 1);
        const [isModalOpen, setIsModalOpen] = useState(false);
        const [pendingValue, setPendingValue] = useState(checked);

        const handleCheckboxChange = (e: ChangeEvent<HTMLInputElement>) => {
            const newChecked = e.target.checked;
            setPendingValue(newChecked);
            setIsModalOpen(true);
        };

        const handleConfirm = () => {
            const newValue = pendingValue ? 1 : 0;
            setChecked(pendingValue);
            onValueChange && onValueChange(newValue);
            // onChange && onChange({ ...new Event('change'), target: { ...props, name, value: newValue } } as ChangeEvent<HTMLInputElement>);
            onChange && onChange({ ...new Event('change'), target: { ...props, name, value: newValue } } as any);
            setIsModalOpen(false);
        };

        const handleCancel = () => {
            setIsModalOpen(false);
        };

        return (
            <>
                <div className="flex flex-col items-start gap-1">
                    <label className={cn(`form-label ${controllerType}`, className)}>
                        <span className="me-1">{label}</span>
                        <input
                            {...props}
                            ref={ref}
                            name={name}
                            type={type}
                            checked={checked}
                            onChange={handleCheckboxChange}
                            className={cn(`${controllerType}`)}
                        />
                    </label>
                    {errorMessage && <Feedback text={errorMessage} isInValid={!!errorMessage} />}
                </div>
                <ConfirmationModal
                    isOpen={isModalOpen}
                    onConfirm={handleConfirm}
                    onCancel={handleCancel}
                    message={t("are_you_sure_want_to_update")}
                />
            </>
        );
    }
);

CheckboxConfirmation.displayName = "CheckboxConfirmation";

export default CheckboxConfirmation;
