import { FC, useState, useEffect, useRef, Dispatch, SetStateAction } from "react";
import FloatingLabelInput from "../FloatingLabelInput/FloatingLabelInput";
import { cn, firstLetterCapital } from "../../../../lib/utils";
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
  onSearch?: (search: string) => void;
  onChange?: (item: string | string[]) => void;
  onAddOtherOpenChange?: Dispatch<SetStateAction<boolean>>;
  disabled?: boolean;  // New 'disabled' prop
};

export const SelectDropdown: FC<SelectDropdownType> = ({
  multiSelect,
  label,
  options,
  name,
  rules,
  isSearchable,
  isRequired,
  value,
  onSearch,
  onChange,
  onAddOtherOpenChange,
  disabled, // Destructure the disabled prop
}) => {
  const { t } = useTranslation();
  const [filterData, setFilterData] = useState<SelectDropdownOption[]>(options);
  const [search, setSearch] = useState('');
  const [selectedItems, setSelectedItems] = useState<SelectDropdownOption[]>([]);
  const [showInput, setShowInput] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (search.length !== 0) {
      setFilterData(options.filter((item) => item.label.includes(search)));
    } else {
      setFilterData(options);
    }
  }, [search, options]);

  useEffect(() => {
    if (options?.length) {
      setFilterData([...options]);
    } else {
      setFilterData([]);
    }
  }, [options]);

  useEffect(() => {
    const handler = setTimeout(() => {
      if (isSearchable && onSearch) {
        onSearch(search);
      }
    }, 500);
    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  useEffect(() => {
    if (value !== undefined) {
      if (multiSelect && Array.isArray(value)) {
        const selected = options.filter((opt) => value.includes(opt));
        setSelectedItems(selected);
      } else if (!multiSelect && typeof value === 'string') {
        const selected = options.find((opt) => opt.value === value);
        setSelectedItems(selected ? [selected] : []);
      }
    }
  }, [value, options, multiSelect]);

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

  useEffect(() => {
    if (showInput && inputRef.current) {
      inputRef.current.focus();
    }
    if (!showInput) {
      setSearch('');
    }
  }, [showInput]);

  const handleSelect = (item: SelectDropdownOption) => {
    if (disabled) return; // Prevent selection if disabled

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
    const selectedValues = multiSelect
      ? updatedSelectedItems.map((uI: SelectDropdownOption) => uI.value)
      : item.value;
    if (onChange) {
      onChange(selectedValues);
    }
    setSearch('');
  };

  const handleAddOtherOpenChange = (value: boolean) => {
    if (onAddOtherOpenChange) {
      onAddOtherOpenChange(value);
    }
  };

  const title = selectedItems.length > 0 ? selectedItems.map(item => item.label).join(', ') : '';
  const error = rules && rules[name] && rules[name].error;

  return (
    <div className="w-full mx-auto relative font-sans" tabIndex={0} ref={selectRef}>
      <div className="main">
        <div className="relative input" onClick={() => setShowInput(!showInput)} ref={selectRef} tabIndex={0}>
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
          <div className={cn("w-full flex gap-20 items-center justify-between cursor-pointer ms-2", { "text-danger": error })}>
            <span>
              {title || label}
              {!title && isRequired ? <span className={cn(`text-danger ms-1 font-bold`)}>*</span> : null}
            </span>
            <span
              className={cn("ki-duotone ki-down text-sm", {
                'rotate-180 transition-transform duration-400 ease-in-out': showInput,
                'text-gray-500 cursor-not-allowed': disabled, // Disabled state styling
              })}
            ></span>
          </div>

          {showInput && !disabled && (
            <div className="absolute w-full bg-[var(--tw-light-active)] text-gray-700 mt-0 max-h-[13rem] overflow-y-auto z-10 top-[103%] left-0">
              {isSearchable ? (
                <div className="m-2 p-2 pt-0 sticky top-4">
                  <FloatingLabelInput
                    autoFocus={showInput}
                    label="search"
                    type="text"
                    placeholder="Search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    ref={inputRef}
                    tabIndex={0}
                    disabled={disabled} // Disable input field
                  />
                </div>
              ) : null}
              <div className="flex flex-col pb-2">
                {filterData?.length ? (
                  filterData.map((item, index) => (
                    <span
                      onClick={() => handleSelect(item)}
                      key={index}
                      className={`text-2sm p-1 px-3 cursor-pointer ${selectedItems.find((sI) => sI.value === item.value) ? 'bg-gray-300 font-bold' : ''} hover:bg-gray-300`}
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          handleSelect(item);
                        }
                      }}
                    >
                      {firstLetterCapital(item.label)}
                    </span>
                  ))
                ) : (
                  <span className="text-2sm p-1 px-3 flex items-center">
                    {t("no_data_found")}
                    {onAddOtherOpenChange ? (
                      <>
                        <Button className={cn("w-auto p-0 ms-1")} onClick={() => handleAddOtherOpenChange(true)} data-tooltip="#add_new_tooltip" data-tooltip-placement="bottom">
                          <i className="ki-duotone ki-plus-squared"></i>
                        </Button>
                        <div className="tooltip" id="add_new_tooltip">
                          {t("add_new")}
                        </div>
                      </>
                    ) : null}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
        {error && <Feedback text={error.message?.toString()} isInValid={!!error} />}
      </div>
    </div>
  );
};
