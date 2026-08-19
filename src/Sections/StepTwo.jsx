import ProgressBar from "../components/ProgressBar";
import InputField from "../components/InputField";
import SelectField from "../components/SelectField";
import TextAreaField from "../components/TextAreaField";
import { useState, useRef, useEffect } from "react";
import {
  getVehicleBrands,
  getVehicleModels,
  saveStepTwo,
} from "../Service/driverService";

import { getBackendError } from "../helper/errorHandler";

// خيارات الألوان المتاحة في API الـ Backend
const VEHICLE_COLORS = [
  { label: "White", value: "WHITE" },
  { label: "Black", value: "BLACK" },
  { label: "Silver", value: "SILVER" },
  { label: "Gray", value: "GRAY" },
  { label: "Red", value: "RED" },
  { label: "Blue", value: "BLUE" },
  { label: "Beige", value: "BEIGE" },
  { label: "Brown", value: "BROWN" },
  { label: "Green", value: "GREEN" },
  { label: "Gold", value: "GOLD" },
  { label: "Orange", value: "ORANGE" },
  { label: "Yellow", value: "YELLOW" },
  { label: "Others", value: "OTHERS" },
];

export default function StepTwo({
  next,
  back,
  applicationId,
  formData,
  setFormData,
}) {
  console.log("Application ID:", applicationId);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [brands, setBrands] = useState([]);
  const [models, setModels] = useState([]);
  const contentRef = useRef(null);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const data = await getVehicleBrands();
        setBrands(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchBrands();
  }, []);

  useEffect(() => {
    if (!formData.car_brand) return;

    const fetchModels = async () => {
      try {
        const data = await getVehicleModels(formData.car_brand);
        setModels(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchModels();
  }, [formData.car_brand]);

  const handleBrandChange = async (brandId) => {
    handleChange("car_brand", brandId);
    handleChange("car_model", "");

    try {
      const data = await getVehicleModels(brandId);
      setModels(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const scroll = (direction) => {
    if (contentRef.current) {
      const scrollAmount = direction === "down" ? 180 : -180;
      contentRef.current.scrollBy({ top: scrollAmount, behavior: "smooth" });
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    setErrorMessage("");

    try {
      await saveStepTwo(applicationId, formData);

      next();
    } catch (err) {
      setErrorMessage(getBackendError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-[90vh] flex-col p-5 sm:p-8 md:p-10 bg-cream dark:bg-blue">
      {/* Header */}
      <div className="shrink-0">
        <p className="text-xs font-semibold uppercase tracking-[3px] text-blue dark:text-cream">
          Driver Onboarding
        </p>

        <h2 className="mt-1 text-2xl sm:text-3xl md:text-[34px] font-bold text-navy dark:text-cream">
          Vehicle Information
        </h2>

        <ProgressBar step={2} />
      </div>

      {/* Main Content */}
      <div
        ref={contentRef}
        className="relative mt-4 flex-1 overflow-y-auto pr-2 transition-all no-scrollbar"
      >
        {errorMessage && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">
            {errorMessage}
          </div>
        )}

        {/* Inputs Grid Responsive */}
        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-7">
          {/* Car Brand */}
          <div>
            <SelectField
              label="Car Brand"
              value={formData.car_brand}
              onChange={(option) => handleBrandChange(option.value)}
              options={brands}
              placeholder="Select Brand"
            />
          </div>

          {/* Custom Brand Name */}
          <div>
            <InputField
              label="Custom Brand Name (Optional)"
              placeholder="e.g. Custom Brand"
              value={formData.custom_brand_name}
              onChange={(e) =>
                handleChange("custom_brand_name", e.target.value)
              }
            />
          </div>

          {/* Car Model */}
          <div>
            <SelectField
              label="Car Model"
              value={formData.car_model}
              onChange={(option) => handleChange("car_model", option.value)}
              options={models}
              placeholder="Select Model"
            />
          </div>

          {/* Custom Model Name */}
          <div>
            <InputField
              label="Custom Model Name (Optional)"
              placeholder="e.g. Custom Model"
              value={formData.custom_model_name}
              onChange={(e) =>
                handleChange("custom_model_name", e.target.value)
              }
            />
          </div>

          {/* Plate Number */}
          <div>
            <InputField
              label="Plate Number *"
              placeholder="ABC-1234"
              value={formData.plate_number}
              onChange={(e) => handleChange("plate_number", e.target.value)}
            />
          </div>

          {/* Manufacture Year */}
          <div>
            <InputField
              label="Manufacture Year *"
              placeholder="2023"
              type="number"
              value={formData.manufacture_year}
              onChange={(e) => handleChange("manufacture_year", e.target.value)}
            />
          </div>

          {/* Vehicle Color */}
          <div>
            <SelectField
              label="Vehicle Color *"
              value={formData.color}
              onChange={(option) => handleChange("color", option.value)}
              options={VEHICLE_COLORS}
              placeholder="Select Color"
            />
          </div>

          {/* Custom Color Name */}
          {formData.color === "OTHERS" && (
            <div>
              <InputField
                label="Custom Color Name"
                placeholder="e.g. Matte Purple"
                value={formData.custom_color_name}
                onChange={(e) =>
                  handleChange("custom_color_name", e.target.value)
                }
              />
            </div>
          )}

          {/* Seats Number */}
          <div>
            <InputField
              label="Seats Number"
              placeholder="4"
              type="number"
              value={formData.seats_num}
              onChange={(e) => handleChange("seats_num", e.target.value)}
            />
          </div>

          {/* Distinctive Signs */}
          <div>
            <InputField
              label="Distinctive Signs"
              placeholder="Tinted Glass..."
              value={formData.distinctive_signs}
              onChange={(e) =>
                handleChange("distinctive_signs", e.target.value)
              }
            />
          </div>
        </div>

        {/* Driver Notes */}
        <div className="mt-6 sm:mt-8">
          <TextAreaField
            label="Driver Notes"
            placeholder="Any additional information..."
            value={formData.driver_notes}
            onChange={(e) => handleChange("driver_notes", e.target.value)}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 pt-3 border-t border-lilac/30 dark:border-navy/40 flex items-center justify-between gap-2 shrink-0">
        
        {/* Back Button (Text Only) */}
        <button
          onClick={back}
          type="button"
          disabled={loading}
          className="text-sm sm:text-base font-semibold text-navy dark:text-cream hover:opacity-75 transition-opacity px-2 py-1"
        >
          ← Back
        </button>

        {/* Controls & Next Step Button Group */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          
          {/* Scroll Buttons */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scroll("up")}
              className="flex w-8 h-8 sm:w-9 sm:h-9 items-center justify-center rounded-full bg-lilac/60 hover:bg-lilac text-navy transition-all shadow-sm active:scale-90"
              title="Scroll Up"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m18 15-6-6-6 6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => scroll("down")}
              className="flex w-8 h-8 sm:w-9 sm:h-9 items-center justify-center rounded-full bg-lilac/60 hover:bg-lilac text-navy transition-all shadow-sm animate-bounce active:scale-90"
              title="Scroll Down"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>

          {/* Next Step Button (Text Only) */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            type="button"
            className="text-sm sm:text-base font-semibold text-navy dark:text-cream hover:opacity-75 transition-opacity disabled:opacity-50 px-2 py-1"
          >
            {loading ? "Saving..." : "Next Step →"}
          </button>

        </div>
      </div>
    </div>
  );
}