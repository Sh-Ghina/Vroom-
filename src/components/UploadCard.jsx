import { Upload, X } from "lucide-react";
import { useRef, useState } from "react";

export default function UploadCard({
  title,
  description = "Click to Upload",
  note = "",
  icon: Icon = Upload,
  height = "h-40",
  twoSides = false,
  onChange, // لتمرير الملف للـ API
}) {
  const singleInputRef = useRef(null);
  const frontInputRef = useRef(null);
  const backInputRef = useRef(null);

  const [singleFile, setSingleFile] = useState(null);
  const [frontFile, setFrontFile] = useState(null);
  const [backFile, setBackFile] = useState(null);

  const handleFileChange = (e, side = "single") => {
    const file = e.target.files[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);

    if (side === "single") {
      setSingleFile({ file, previewUrl });
      if (onChange) onChange(file);
    } else if (side === "front") {
      setFrontFile({ file, previewUrl });
      if (onChange) onChange({ side: "front", file });
    } else if (side === "back") {
      setBackFile({ file, previewUrl });
      if (onChange) onChange({ side: "back", file });
    }
  };

  const removeFile = (e, side = "single") => {
    e.stopPropagation(); // منع فتح نافذة الاختيار عند الضغط على زر الحذف
    if (side === "single") {
      setSingleFile(null);
      if (singleInputRef.current) singleInputRef.current.value = "";
      if (onChange) onChange(null);
    } else if (side === "front") {
      setFrontFile(null);
      if (frontInputRef.current) frontInputRef.current.value = "";
      if (onChange) onChange({ side: "front", file: null });
    } else if (side === "back") {
      setBackFile(null);
      if (backInputRef.current) backInputRef.current.value = "";
      if (onChange) onChange({ side: "back", file: null });
    }
  };

  return (
    <div className="w-full">
      {title && (
        <h3 className="mb-2 text-sm font-semibold text-navy dark:text-cream">
          {title}
        </h3>
      )}

      {twoSides ? (
        <div className="grid grid-cols-2 gap-4">
          {/* Front Side Input */}
          <input
            type="file"
            ref={frontInputRef}
            onChange={(e) => handleFileChange(e, "front")}
            accept="image/*"
            className="hidden"
          />
          <div
            onClick={() => frontInputRef.current?.click()}
            className="relative flex h-36 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-lilac bg-cream/50 transition hover:border-blue dark:bg-navy/30"
          >
            {frontFile ? (
              <div className="relative h-full w-full">
                <img
                  src={frontFile.previewUrl}
                  alt="Front Preview"
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={(e) => removeFile(e, "front")}
                  className="absolute top-2 right-2 rounded-full bg-red-500 p-1 text-white shadow-md hover:bg-red-600"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <>
                <Icon size={28} className="text-blue" />
                <p className="mt-2 text-sm font-medium text-navy dark:text-cream">
                  Front Side
                </p>
              </>
            )}
          </div>

          {/* Back Side Input */}
          <input
            type="file"
            ref={backInputRef}
            onChange={(e) => handleFileChange(e, "back")}
            accept="image/*"
            className="hidden"
          />
          <div
            onClick={() => backInputRef.current?.click()}
            className="relative flex h-36 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-lilac bg-cream/50 transition hover:border-blue dark:bg-navy/30"
          >
            {backFile ? (
              <div className="relative h-full w-full">
                <img
                  src={backFile.previewUrl}
                  alt="Back Preview"
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={(e) => removeFile(e, "back")}
                  className="absolute top-2 right-2 rounded-full bg-red-500 p-1 text-white shadow-md hover:bg-red-600"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <>
                <Icon size={28} className="text-blue" />
                <p className="mt-2 text-sm font-medium text-navy dark:text-cream">
                  Back Side
                </p>
              </>
            )}
          </div>
        </div>
      ) : (
        /* Single Image Upload */
        <div>
          <input
            type="file"
            ref={singleInputRef}
            onChange={(e) => handleFileChange(e, "single")}
            accept="image/*"
            className="hidden"
          />
          <div
            onClick={() => singleInputRef.current?.click()}
            className={`relative flex ${height} cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-lilac bg-cream/50 transition hover:border-blue dark:bg-navy/30`}
          >
            {singleFile ? (
              <div className="relative h-full w-full">
                <img
                  src={singleFile.previewUrl}
                  alt="Preview"
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={(e) => removeFile(e, "single")}
                  className="absolute top-2 right-2 rounded-full bg-navy p-1 text-white shadow-md hover:bg-navy/50"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <>
                <Icon size={30} className="text-blue" />
                <p className="mt-2 text-sm font-medium text-navy dark:text-cream">
                  {description}
                </p>
                {note && (
                  <p className="mt-1 px-4 text-center text-xs text-slate-500">
                    {note}
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}