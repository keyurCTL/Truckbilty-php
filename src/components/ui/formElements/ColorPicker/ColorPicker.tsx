import { ChangeEvent, FocusEvent, forwardRef, InputHTMLAttributes, useState } from 'react';
import { cn } from '../../../../lib/utils';

interface ColorPickerProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  isRequired?: boolean;
  isValid?: boolean;
  isInValid?: boolean;
}

const ColorPicker = forwardRef<HTMLInputElement, ColorPickerProps>(
  ({ label, name, className, isRequired, isValid, isInValid, onChange, onBlur, value, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const [selectedColor, setSelectedColor] = useState<string | undefined>(value?.toString());

    return (
      <div className={cn("relative w-full", className)}>
        <input
          {...props}
          ref={ref}
          type="color"
          name={name}
          value={selectedColor}
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            setSelectedColor(e.target.value);
            onChange && onChange(e);
          }}
          onFocus={() => setIsFocused(true)}
          onBlur={(e: FocusEvent<HTMLInputElement>) => {
            setIsFocused(!!e.target.value);
            onBlur && onBlur(e);
          }}
          className={cn(
            "w-full h-10 cursor-pointer appearance-none rounded border px-2 py-1 focus:outline-none",
            {
              "border-success": isValid,
              "border-danger": isInValid,
            }
          )}
        />
        <label
          className={cn(
            `form-label w-auto absolute left-4 top-0 origin-[0] px-1 transition-all duration-300 pointer-events-none translate-y-[0.7rem] scale-100 text-gray-500`,
            {
              '-translate-y-2 scale-[0.85] font-bold bg-gray-100': isFocused || selectedColor,
              'text-success': isValid,
              'text-danger': isInValid,
            }
          )}
        >
          {label} {isRequired ? <span className="text-danger ms-1 font-bold">*</span> : null}
        </label>
      </div>
    );
  }
);

ColorPicker.displayName = 'ColorPicker';

export default ColorPicker;
