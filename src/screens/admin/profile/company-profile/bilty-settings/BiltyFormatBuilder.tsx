import React, { useState } from "react";
import { useTranslation } from "react-i18next";

const FORMAT_TOKENS = [
  { key: "comp", label: "Company Code" },
  { key: "book", label: "Voucher Book Code" },
  { key: "num", label: "Voucher Number" },
  { key: "year", label: "Financial Year" },
];

const BiltyFormatBuilder = ({ value, onChange, disabled }: { value: string, onChange: (val: string) => void, disabled?: boolean }) => {
  const { t } = useTranslation();
  const [selectedOrder, setSelectedOrder] = useState<string[]>(value ? value.match(/\[\[.*?\]\]/g) || [] : []);

  const handleAddToken = (token: string) => {
    if (selectedOrder.includes(`[[${token}]]`)) return;
    const newOrder = [...selectedOrder, `[[${token}]]`];
    setSelectedOrder(newOrder);
    onChange(newOrder.join("/"));
  };

  const handleRemoveToken = (token: string) => {
    const newOrder = selectedOrder.filter((t) => t !== token);
    setSelectedOrder(newOrder);
    onChange(newOrder.join("/"));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
      <div>
        <label className="block text-sm text-gray-500 font-semibold mb-2">{t("bilty_no_format")}</label>
        <div className="border border-gray-300 text-sm text-gray-500 rounded px-3 py-2 bg-gray-100">{selectedOrder.join(" / ") || `${t("bilty_no_text")}`}</div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {FORMAT_TOKENS.map(({ key, label }) => {
          const token = `[[${key}]]`;
          const isSelected = selectedOrder.includes(token);
          return (
            <button
              key={key}
              onClick={() => (isSelected ? handleRemoveToken(token) : handleAddToken(key))}
              disabled={disabled}
              className={`text-sm border px-2 py-1 rounded transition ${isSelected ? "bg-pink-100 text-pink-600 border-pink-400" : "bg-gray-100"
                }`}
            >
              {token} <span className="text-gray-600 text-xs block">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BiltyFormatBuilder;
