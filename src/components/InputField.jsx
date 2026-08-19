export default function InputField({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  icon: Icon,
  className = "",
  ...props
}) {
  return (
    <div className={className}>
      <label className="mb-2 block text-[13px] font-semibold uppercase tracking-[2px] text-dark dark:text-cream">
        {label}
      </label>

      <div className="flex h-14 items-center rounded-2xl border border-lilac bg-cream dark:bg-navy/80 px-4 transition focus-within:border-blue">
        {Icon && (
          <Icon
            size={18}
            className="mr-3 text-slate-500"
          />
        )}

        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="h-full w-full bg-transparent text-[15px] outline-none placeholder:text-slate-400"
          {...props}
        />
      </div>
    </div>
  );
}