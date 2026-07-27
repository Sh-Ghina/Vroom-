import { Upload } from "lucide-react";

export default function UploadCard({
  title,
  description = "Click to Upload",
  note = "",
  icon: Icon = Upload,
  height = "h-40",
  twoSides = false,
}) {
  return (
    <div className="mb-8">

      <h3 className="mb-3 text-sm font-semibold text-dark">
        {title}
      </h3>

      {twoSides ? (
        <div className="grid grid-cols-2 gap-4">

          <div className="flex h-36 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-lilac bg-cream transition hover:border-blue">
            <Icon size={28} className="text-blue" />
            <p className="mt-3 font-medium">Front Side</p>
          </div>

          <div className="flex h-36 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-lilac bg-cream transition hover:border-blue">
            <Icon size={28} className="text-blue" />
            <p className="mt-3 font-medium">Back Side</p>
          </div>

        </div>
      ) : (
        <div
          className={`flex ${height} cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-lilac bg-cream transition hover:border-blue`}
        >
          <Icon
            size={30}
            className="text-blue"
          />

          <p className="mt-3 font-medium text-dark">
            {description}
          </p>

          {note && (
            <p className="mt-1 px-6 text-center text-sm text-slate-500">
              {note}
            </p>
          )}
        </div>
      )}

    </div>
  );
}