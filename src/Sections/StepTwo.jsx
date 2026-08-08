import ProgressBar from "../components/ProgressBar";
import InputField from "../components/InputField";
import SelectField from "../components/SelectField";
import TextAreaField from "../components/TextAreaField";
import Button from "../components/Button";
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
    <div className="flex h-[90vh] flex-col p-10">
      <div className="shrink-0">
        <p className="text-xs font-semibold uppercase tracking-[3px] text-blue">
          Driver Onboarding
        </p>

        <h2 className="mt-1 text-[34px] font-bold text-navy">
          Vehicle Information
        </h2>

        <ProgressBar step={2} />
      </div>

      <div
        ref={contentRef}
        className="relative mt-6 flex-1 overflow-y-auto pr-2 transition-all no-scrollbar"
      >
        {errorMessage && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
            {errorMessage}
          </div>
        )}
        <div className="mt-2 grid grid-cols-2 gap-7">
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

          {/* Custom Brand Name (يظهر إن لم يجد الماركة) */}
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

          {/* Custom Color Name (يظهر فقط عند اختيار OTHERS) */}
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
        <div className="mt-8">
          <TextAreaField
            label="Driver Notes"
            placeholder="Any additional information..."
            value={formData.driver_notes}
            onChange={(e) => handleChange("driver_notes", e.target.value)}
          />
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="mt-4 flex justify-between">
        <Button
          onClick={back}
          className="bg-cream text-navy hover:bg-cream dark:bg-transparent dark:text-cream dark:hover:bg-lilac/80"
        >
          ← Back
        </Button>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => scroll("up")}
            className="rounded-full bg-lilac/60 p-2 text-navy shadow-sm transition-all active:scale-90 hover:bg-lilac"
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
            className="animate-bounce rounded-full bg-lilac/60 p-2 text-navy shadow-sm transition-all active:scale-90 hover:bg-lilac"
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

        <Button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-navy px-8 py-3"
        >
          {loading ? "Saving..." : "Next Step →"}
        </Button>
      </div>
    </div>
  );
}
