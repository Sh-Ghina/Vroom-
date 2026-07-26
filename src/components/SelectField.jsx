export default function SelectField({
  label,
  value,
  onChange,
  icon: Icon,
  options = [],
}) {
  return (
    <div>
      <label className="mb-2 block text-[13px] font-semibold uppercase tracking-[2px] text-dark">
        {label}
      </label>

      <div className="flex h-14 items-center rounded-2xl border border-lilac bg-cream px-4">

        {Icon && (
          <Icon
            size={18}
            className="mr-3 text-slate-500"
          />
        )}

        <select
          value={value}
          onChange={onChange}
          className="h-full w-full bg-transparent outline-none"
        >
          {options.map((item) => (
            <option
              key={item.value}
              value={item.value}
            >
              {item.label}
            </option>
          ))}
        </select>

      </div>
    </div>
  );
}