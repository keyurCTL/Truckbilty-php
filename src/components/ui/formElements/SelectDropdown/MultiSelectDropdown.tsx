import { useEffect, useRef, useState } from "react";
import FloatingLabelInput from "../FloatingLabelInput/FloatingLabelInput";
import { cn } from "../../../../lib/utils";

interface MultiSelectDropdownProps {
     options: string[];
     selected: string[];
     onChange: (selected: string[]) => void;
     label: string;
     name?: string;
     error?: string;
     onBlur?: () => void;
}

const MultiSelectDropdown = ({
     options,
     selected,
     onChange,
     label,
     name,
     error,
     onBlur,
}: MultiSelectDropdownProps) => {
     const [inputValue, setInputValue] = useState("");
     const [showDropdown, setShowDropdown] = useState(false);
     const dropdownRef = useRef<HTMLDivElement>(null);

     const filteredOptions = options.filter(
          (opt) =>
               opt.toLowerCase().includes(inputValue.toLowerCase()) &&
               !selected.includes(opt)
     );

     const handleSelect = (option: string) => {
          onChange([
               ...selected,
               option,
          ]);
          setInputValue("");
     };

     const handleRemove = (option: string) => {
          onChange(selected.filter((item) => item !== option));
     };

     useEffect(() => {
          const handleClickOutside = (e: MouseEvent) => {
               if (
                    dropdownRef.current &&
                    !dropdownRef.current.contains(e.target as Node)
               ) {
                    setShowDropdown(false);
               }
          };
          document.addEventListener("mousedown", handleClickOutside);
          return () => document.removeEventListener("mousedown", handleClickOutside);
     }, []);

     return (
          <div className="w-full">
               <div
                    className={cn(
                         "relative w-full",
                         error ? "border border-red-500 rounded" : ""
                    )}
                    ref={dropdownRef}
               >
                    <div
                         className="flex flex-wrap gap-2 border p-2 rounded bg-gray-100 cursor-text"
                         onClick={() => setShowDropdown(true)}
                    >
                         {selected.map((item) => (
                              <span
                                   key={item}
                                   className="bg-gray-300 text-gray-800 px-2 py-1 rounded flex text-xs items-center gap-1"
                              >
                                   {item}
                                   <button
                                        onClick={(e) => {
                                             e.stopPropagation();
                                             handleRemove(item);
                                        }}
                                        className="text-md"
                                   >
                                        ×
                                   </button>
                              </span>
                         ))}

                         <div className="min-w-[200px] flex-1">
                              <FloatingLabelInput
                                   label={label}
                                   type="text"
                                   value={inputValue}
                                   onChange={(e) => setInputValue(e.target.value)}
                                   onFocus={() => setShowDropdown(true)}
                                   onBlur={onBlur}
                                   isRequired={false}
                                   onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                             e.preventDefault();
                                        }
                                   }}
                                   name={name}
                              />
                         </div>
                    </div>

                    {showDropdown && filteredOptions.length > 0 && (
                         <ul className="absolute z-10 w-full bg-gray-100 border mt-1 rounded max-h-48 overflow-auto shadow-lg">
                              {filteredOptions.map((option) => (
                                   <li
                                        key={option}
                                        onClick={() => handleSelect(option)}
                                        className="px-4 py-2 hover:bg-gray-300 cursor-pointer text-sm"
                                   >
                                        {option}
                                   </li>
                              ))}
                         </ul>
                    )}
               </div>

               {error && (
                    <p className="text-red-500 text-xs mt-1 ml-1">{error}</p>
               )}
          </div>
     );
};

export default MultiSelectDropdown;


// Exaple usage of MultiSelectDropdown component in a parent component

// import MultiSelectDropdown from "./MultiSelectDropdown";
//
// const options = ["Option 1", "Option 2", "Option 3", "Option 4"];
// const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
//
// <MultiSelectDropdown
//   options={options}
//   selected={selectedOptions}
//   onChange={setSelectedOptions}
//   label="Select options"
// />
