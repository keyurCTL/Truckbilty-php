import { FC, useState, useEffect, useRef, Dispatch, SetStateAction } from "react";
import FloatingLabelInput from "../FloatingLabelInput/FloatingLabelInput";
import { cn, firstLetterCapital } from "../../../../lib/utils";
import { useFormContext, Controller } from "react-hook-form";
import Feedback from "../Feedback/Feedback";
import { useTranslation } from "react-i18next";
import { Button } from "../Button/Button";

export type SelectDropdownOption = {
  label: string;
  value: string;
};

type SelectDropdownType = {
  multiSelect?: boolean;
  label: string;
  options: SelectDropdownOption[];
  name: string;
  rules?: any;
  isRequired?: boolean;
  isValid?: boolean;
  isInValid?: boolean;
  isSearchable?: boolean;
  value?: string | string[];
  onSearch?: (search: string) => void
  onChange?: (item: string | string[]) => void,
  onAddOtherOpenChange?: Dispatch<SetStateAction<boolean>>
};

export const SelectDropdown: FC<SelectDropdownType> = ({ multiSelect, label, options, name, rules, isSearchable, isRequired, value, onSearch, onChange, onAddOtherOpenChange }) => {
  const { t } = useTranslation()
  const { control, setValue, getValues, formState: { errors } } = useFormContext();
  const [filterData, setFilterData] = useState<SelectDropdownOption[]>(options);
  const [search, setSearch] = useState('');
  const [selectedItems, setSelectedItems] = useState<SelectDropdownOption[]>([]);
  const [showInput, setShowInput] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);  // Reference for input field

  // Filter data based on search input
  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     if (search.length !== 0) {
  //       setFilterData(options.filter((item) => item.label.includes(search)));
  //     } else {
  //       setFilterData(options);
  //     }
  //   }, 500);
  //   return () => clearTimeout(timer);
  // }, [search, options]);

  useEffect(() => {
    if (options?.length) {
      setFilterData([...options])
    } else {
      setFilterData([])
    }
  }, [options])

  useEffect(() => {
    // Create a timeout for debouncing
    const handler = setTimeout(() => {
      if (isSearchable && onSearch) {
        onSearch(search)
      }
    }, 500);
    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  // // Update selected items when external value changes
  useEffect(() => {
    if (value !== undefined) {
      if (multiSelect && Array.isArray(value)) {
        const selected = options.filter((opt) => value.includes(opt.value));
        setSelectedItems(selected);
      } else if (!multiSelect && typeof value === 'string') {
        const selected = options.find((opt) => opt.value === value);
        setSelectedItems(selected ? [selected] : []);
      }
    }
  }, [value, options, multiSelect]);

  // Click outside handler to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setShowInput(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Automatically focus the input when the dropdown is opened
  useEffect(() => {
    if (showInput && inputRef.current) {
      inputRef.current.focus();
    }
    if(!showInput){
      setSearch("")
    }
  }, [showInput]);

  // Auto-select values if defaultValue is provided
  useEffect(() => {
    if (getValues(name)) {
      if (multiSelect && Array.isArray(getValues(name))) {
        const selected = options.filter((opt) => getValues(name)?.includes(opt.value));
        setSelectedItems(selected);
        // setValue(name, selected.map((item) => item.value));
      } else if (!multiSelect && typeof getValues(name) === 'string') {
        const selected = options.find((opt) => opt.value === getValues(name));
        if (selected) {
          setSelectedItems([selected]);
          // setValue(name, selected.value);
        }
      }
    }
  }, [getValues(name), options, setValue, name, multiSelect]);

  // Handle the select action
  const handleSelect = (item: SelectDropdownOption) => {
    let updatedSelectedItems;
    if (multiSelect) {
      updatedSelectedItems = selectedItems.find((selected) => selected.value === item.value)
        ? selectedItems.filter((selected) => selected.value !== item.value)
        : [...selectedItems, item];
    } else {
      updatedSelectedItems = [item];
      setShowInput(false);
    }
    setSelectedItems(updatedSelectedItems);
    setValue(name, multiSelect ? updatedSelectedItems.map((uI: SelectDropdownOption) => uI.value) : item.value);
    if (onChange) {
      onChange(multiSelect ? updatedSelectedItems.map((uI: SelectDropdownOption) => uI.value) : item.value)
    }
    setSearch('');
  };

  const handleAddOtherOpenChange = (value: boolean) => {
    onAddOtherOpenChange(value)
  }

  const title = selectedItems.length > 0 ? selectedItems.map(item => item.label).join(', ') : '';
  const error = errors[name];

  return (
    <div className="w-full mx-auto relative font-sans" tabIndex={0} ref={selectRef}>
      <div className="main">
        <Controller
          name={name}
          control={control}
          rules={rules}
          render={() => (
            <>
              <div
                className="relative input"
                onClick={() => setShowInput(!showInput)}
                ref={selectRef}
                tabIndex={0}
              >
                <label
                  className={cn(
                    "absolute top-0 transition-all duration-200 ease-in-out text-base",
                    { "text-xs left-4 -translate-y-2 scale-[0.85] font-bold bg-[var(--tw-card-background-color)]": title },
                    { "text-danger": error }
                  )}
                >
                  {title && label}
                  {title && isRequired ? <span className={cn(`text-danger ms-1 font-bold`)}>*</span> : null}
                </label>
                <div className={cn("w-full flex gap-20 items-center justify-between cursor-pointer", { "text-danger": error })}>
                  <span>
                    {title || label}
                    {!title && isRequired ? <span className={cn(`text-danger ms-1 font-bold`)}>*</span> : null}
                  </span>
                  <span
                    className={cn("ki-duotone ki-down text-sm", {
                      'rotate-180 transition-transform duration-400 ease-in-out': showInput,
                    })}
                  ></span>
                </div>

                {showInput && (
                  <div className="absolute w-full bg-[var(--tw-light-active)] text-gray-700 mt-0 max-h-[13rem] overflow-y-auto z-10 top-[103%] left-0">
                    {isSearchable ?
                      <div className="m-2 p-2 pt-0 sticky top-4">
                        <FloatingLabelInput
                          autoFocus={showInput}
                          label="search"
                          type="text"
                          placeholder="Search"
                          value={search}
                          onChange={(event) => setSearch(event.target.value)}
                          ref={inputRef}  // Attach the ref to input field
                          tabIndex={0}  // Make input field navigable via tab
                        />
                      </div> : null}
                    <div className="flex flex-col pb-2">
                      {filterData?.length ? filterData.map((item, index) => (
                        <span
                          onClick={() => handleSelect(item)}
                          key={index}
                          className={`text-2sm p-1 px-3 cursor-pointer ${selectedItems.find((sI) => sI.value === item.value) ? 'bg-gray-300 font-bold' : ''} hover:bg-gray-300`}
                          tabIndex={0}  // Make each dropdown item focusable
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handleSelect(item);
                            }
                          }}
                        >
                          {firstLetterCapital(item.label)}
                        </span>
                      )) : <span className="text-2sm p-1 px-3 flex items-center">{t("no_data_found")}{onAddOtherOpenChange ? <><Button className={cn("w-auto p-0 ms-1")} onClick={() => handleAddOtherOpenChange(true)} data-tooltip="#add_new_tooltip" data-tooltip-placement="bottom"><i className="ki-duotone ki-plus-squared"></i></Button> <div className="tooltip" id="add_new_tooltip">
                        {t("add_new")}
                      </div> </> : null}</span>}
                    </div>
                  </div>
                )}
              </div>
              {error ? <Feedback text={error.message?.toString()} isInValid={!!error} /> : null}
            </>
          )}
        />
      </div>
    </div>
  );
};
