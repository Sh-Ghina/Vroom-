import Select from "react-select";

export default function SelectField({
  label,
  value,
  onChange,
  options = [],
  placeholder = "Select...",
}) {
  // فحص تفعيل الوضع الليلي عبر فئة dark
  const isDarkMode = typeof document !== "undefined" && document.documentElement.classList.contains("dark");

  return (
    <div>
      <label className="mb-2 block text-[13px] font-semibold uppercase tracking-[2px] text-dark dark:text-cream">
        {label}
      </label>

      <Select
        options={options}
        value={options.find((option) => option.value === value)}
        onChange={(selected) => onChange?.(selected)}
        placeholder={placeholder}
        isSearchable={false}
        styles={{
          control: (base, state) => ({
            ...base,
            minHeight: "56px",
            borderRadius: "16px",
            // الحدود: blue عند التركيز، lilac في الفاتح، navy في الداكن
            borderColor: state.isFocused ? "#273469" : isDarkMode ? "#1E2749" : "#E4D9FF",
            // الخلفية: cream في الفاتح، navy في الداكن
            backgroundColor: isDarkMode ? "#1E2749" : "#FAFAFF",
            boxShadow: "none",
            paddingLeft: "6px",
            cursor: "pointer",
            "&:hover": {
              borderColor: "#273469",
            },
          }),

          valueContainer: (base) => ({
            ...base,
            padding: "0 8px",
          }),

          placeholder: (base) => ({
            ...base,
            color: "#9CA3AF",
            fontSize: "15px",
          }),

          singleValue: (base) => ({
            ...base,
            // النص المحدد: cream في الداكن، dark في الفاتح
            color: isDarkMode ? "#FAFAFF" : "#30343F",
            fontSize: "15px",
          }),

          menu: (base) => ({
            ...base,
            borderRadius: "16px",
            overflow: "hidden",
            marginTop: "8px",
            boxShadow: "0 12px 30px rgba(0,0,0,.2)",
            border: `1px solid ${isDarkMode ? "#273469" : "#E4D9FF"}`,
            backgroundColor: isDarkMode ? "#1E2749" : "#FAFAFF",
            zIndex: 9999,
          }),

          menuList: (base) => ({
            ...base,
            padding: "6px",
            backgroundColor: isDarkMode ? "#1E2749" : "#FAFAFF",
          }),

          option: (base, state) => ({
            ...base,
            borderRadius: "12px",
            marginBottom: "4px",
            padding: "12px 14px",
            backgroundColor: state.isSelected
              ? "#273469" // blue للخيارات المحددة
              : state.isFocused
              ? isDarkMode ? "#273469" : "#E4D9FF" // lilac في الفاتح و blue في الداكن عند التحويم
              : "transparent",
            color: state.isSelected 
              ? "#FAFAFF" 
              : isDarkMode ? "#FAFAFF" : "#30343F",
            cursor: "pointer",
          }),

          indicatorSeparator: () => ({
            display: "none",
          }),

          dropdownIndicator: (base, state) => ({
            ...base,
            color: isDarkMode ? "#FAFAFF" : "#30343F",
            transform: state.selectProps.menuIsOpen
              ? "rotate(180deg)"
              : "rotate(0deg)",
            transition: "0.2s",
            "&:hover": {
              color: "#273469",
            },
          }),
        }}
      />
    </div>
  );
}