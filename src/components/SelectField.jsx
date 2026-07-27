import Select from "react-select";

export default function SelectField({
  label,
  value,
  onChange,
  options = [],
  placeholder = "Select...",
}) {
  return (
    <div>
      <label className="mb-2 block text-[13px] font-semibold uppercase tracking-[2px] text-dark">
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
            borderColor: state.isFocused ? "#273469" : "#E4D9FF",
            backgroundColor: "#FAFAFF",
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
            color: "#30343F",
            fontSize: "15px",
          }),

          menu: (base) => ({
            ...base,
            borderRadius: "16px",
            overflow: "hidden",
            marginTop: "8px",
            boxShadow: "0 12px 30px rgba(0,0,0,.12)",
            border: "1px solid #E4D9FF",
            zIndex: 9999,
          }),

          menuList: (base) => ({
            ...base,
            padding: "6px",
          }),

          option: (base, state) => ({
            ...base,
            borderRadius: "12px",
            marginBottom: "4px",
            padding: "12px 14px",
            backgroundColor: state.isSelected
              ? "#273469"
              : state.isFocused
              ? "#E4D9FF"
              : "#FFFFFF",
            color: state.isSelected ? "#FFFFFF" : "#30343F",
            cursor: "pointer",
          }),

          indicatorSeparator: () => ({
            display: "none",
          }),

          dropdownIndicator: (base, state) => ({
            ...base,
            color: "#30343F",
            transform: state.selectProps.menuIsOpen
              ? "rotate(180deg)"
              : "rotate(0deg)",
            transition: "0.2s",
          }),
        }}
      />
    </div>
  );
}