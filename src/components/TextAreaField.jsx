export default function TextAreaField({
  label,
  placeholder,
  value,
  onChange,
}) {
  return (
    <div>

      <label className="mb-2 block text-[13px] font-semibold uppercase tracking-[2px] text-dark dark:text-cream">
        {label}
      </label>

      <textarea
        rows={1}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-lilac bg-cream dark:bg-navy/80 p-4 outline-none focus:border-blue"
      />

    </div>
  );
}