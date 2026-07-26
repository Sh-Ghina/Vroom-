export default function TextAreaField({
  label,
  placeholder,
  value,
  onChange,
}) {
  return (
    <div>

      <label className="mb-2 block text-[13px] font-semibold uppercase tracking-[2px] text-dark">
        {label}
      </label>

      <textarea
        rows={5}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-lilac bg-cream p-4 outline-none focus:border-blue"
      />

    </div>
  );
}