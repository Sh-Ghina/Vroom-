import { Upload, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function UploadCard({
  title,
  description = "Click to Upload",
  note = "",
  icon: Icon = Upload,
  height = "h-40",
  twoSides = false,
  onChange,
  value,
}) {
  const singleInputRef = useRef(null);
  const frontInputRef = useRef(null);
  const backInputRef = useRef(null);

  const [singleFile, setSingleFile] = useState(null);
  const [frontFile, setFrontFile] = useState(null);
  const [backFile, setBackFile] = useState(null);

  // =========================
  // Restore files from parent
  // =========================
  useEffect(() => {
    if (!value) {
      setSingleFile(null);
      setFrontFile(null);
      setBackFile(null);
      return;
    }

    // Single upload
    if (!twoSides) {
      if (value instanceof File) {
        const previewUrl = URL.createObjectURL(value);

        setSingleFile({
          file: value,
          previewUrl,
        });

        return () => URL.revokeObjectURL(previewUrl);
      }

      // If backend returns a URL/string
      if (typeof value === "string") {
        setSingleFile({
          file: null,
          previewUrl: value,
        });
      }
    }

    // Two sides upload
    if (twoSides) {
      if (value.front) {
        if (value.front instanceof File) {
          const previewUrl = URL.createObjectURL(value.front);

          setFrontFile({
            file: value.front,
            previewUrl,
          });
        } else if (typeof value.front === "string") {
          setFrontFile({
            file: null,
            previewUrl: value.front,
          });
        }
      } else {
        setFrontFile(null);
      }

      if (value.back) {
        if (value.back instanceof File) {
          const previewUrl = URL.createObjectURL(value.back);

          setBackFile({
            file: value.back,
            previewUrl,
          });
        } else if (typeof value.back === "string") {
          setBackFile({
            file: null,
            previewUrl: value.back,
          });
        }
      } else {
        setBackFile(null);
      }
    }
  }, [value, twoSides]);

  // =========================
  // Select file
  // =========================
  const handleFileChange = (e, side = "single") => {
    const file = e.target.files[0];

    if (!file) return;

    const previewUrl = URL.createObjectURL(file);

    if (side === "single") {
      setSingleFile({
        file,
        previewUrl,
      });

      onChange?.(file);
    }

    if (side === "front") {
      setFrontFile({
        file,
        previewUrl,
      });

      onChange?.({
        side: "front",
        file,
      });
    }

    if (side === "back") {
      setBackFile({
        file,
        previewUrl,
      });

      onChange?.({
        side: "back",
        file,
      });
    }
  };

  // =========================
  // Remove file
  // =========================
  const removeFile = (e, side = "single") => {
    e.stopPropagation();

    if (side === "single") {
      setSingleFile(null);

      if (singleInputRef.current) {
        singleInputRef.current.value = "";
      }

      onChange?.(null);
    }

    if (side === "front") {
      setFrontFile(null);

      if (frontInputRef.current) {
        frontInputRef.current.value = "";
      }

      onChange?.({
        side: "front",
        file: null,
      });
    }

    if (side === "back") {
      setBackFile(null);

      if (backInputRef.current) {
        backInputRef.current.value = "";
      }

      onChange?.({
        side: "back",
        file: null,
      });
    }
  };

  return (
    <div>
      {title && (
        <h3 className="mb-2 text-sm font-semibold text-dark dark:text-cream">
          {title}
        </h3>
      )}

      {/* =========================
          TWO SIDES
      ========================= */}
      {twoSides ? (
        <div className="grid grid-cols-2 gap-4">

          {/* FRONT */}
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
                  className="absolute right-2 top-2 rounded-full bg-red-500 p-1 text-white shadow-md hover:bg-red-600"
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

          {/* BACK */}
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
                  className="absolute right-2 top-2 rounded-full bg-red-500 p-1 text-white shadow-md hover:bg-red-600"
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

        /* =========================
           SINGLE FILE
        ========================= */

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
                  className="absolute right-2 top-2 rounded-full bg-navy p-1 text-white shadow-md hover:bg-navy/50"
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