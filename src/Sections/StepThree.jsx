import ProgressBar from "../components/ProgressBar";
import UploadCard from "../components/UploadCard";
import CustomDatePicker from "../common/CustomDatePicker";
import { FileText, Camera, CreditCard, ShieldCheck, Car } from "lucide-react";
import InfoBox from "../common/Info";
import { useRef, useState } from "react";
import { getBackendError } from "../helper/errorHandler";
import { saveStepThree } from "../Service/driverService";

export default function StepThree({
  back,
  finish,
  applicationId,
  formData,
  setFormData,
}) {
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const contentRef = useRef(null);

  const scroll = (direction) => {
    if (contentRef.current) {
      const scrollAmount = direction === "down" ? 220 : -220;
      contentRef.current.scrollBy({ top: scrollAmount, behavior: "smooth" });
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    setErrorMessage("");

    try {
      await saveStepThree(applicationId, formData);

      finish();
    } catch (err) {
      console.error("Step 3 Error:", err);

      setErrorMessage(getBackendError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="flex h-[90vh] flex-col p-5 sm:p-8 md:p-10 bg-cream dark:bg-blue">
      {/* Header */}
      <div className="shrink-0">
        <p className="text-xs font-semibold uppercase tracking-[3px] text-blue">
          Driver Onboarding
        </p>

        <h2 className="mt-1 text-2xl sm:text-3xl md:text-[32px] font-bold text-navy dark:text-cream">
          Document Verification
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Please upload clear, legible photos of the following documents.
        </p>

        <ProgressBar step={3} />
      </div>

      {/* Scrollable Container */}
      <div
        ref={contentRef}
        className="mt-4 flex-1 overflow-y-auto no-scrollbar pr-2 relative transition-all flex flex-col gap-6"
      >
        {errorMessage && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">
            {errorMessage}
          </div>
        )}

        {/* 1. Profile Photo */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center border-b border-lilac/80 pb-6">
          <UploadCard
            title="Profile Photo"
            icon={Camera}
            description="Upload Profile Photo"
            note="JPG or PNG, max 5MB"
            onChange={(file) => handleChange("profilePhoto", file)}
            value={formData.profilePhoto}
          />
          <div className="flex items-center gap-3 rounded-2xl p-2 ">
            <InfoBox text="Ensure your face is clearly visible, centered, and well-lit. No sunglasses or hats." />
          </div>
        </div>

        {/* Driver's License */}
        <div className="flex flex-col gap-3 border-b border-lilac/80 pb-6">
          <UploadCard
            title="Driver's License"
            icon={FileText}
            description="Click to upload driver's license"
            note="Clear photo of the front of your license"
            onChange={(file) => handleChange("driverLicense", file)}
            value={formData.driverLicense}
          />
          <div className="w-full md:w-1/2">
            <CustomDatePicker
              label="License Expiry Date"
              selectedDate={formData.licenseExpiry}
              onChange={(date) => handleChange("licenseExpiry", date)}
              minDate={new Date()}
            />
          </div>
        </div>

        {/* National ID */}
        <UploadCard
          title="National ID"
          icon={CreditCard}
          twoSides
          onChange={({ side, file }) => {
            if (side === "front") {
              handleChange("national_id_front", file);
            }

            if (side === "back") {
              handleChange("national_id_back", file);
            }
          }}
          value={{
            front: formData.national_id_front,
            back: formData.national_id_back,
          }}
        />

        {/* Vehicle Registration */}
        <div className="flex flex-col gap-3 border-b border-lilac/80 pb-6">
          <UploadCard
            title="Vehicle Registration"
            icon={FileText}
            description="Click to upload vehicle registration"
            note="Clear photo of the registration card"
            onChange={(file) => handleChange("vehicleRegistration", file)}
            value={formData.vehicleRegistration}
          />
          <div className="w-full md:w-1/2">
            <CustomDatePicker
              label="Registration Expiry Date"
              selectedDate={formData.registrationExpiry}
              onChange={(date) => handleChange("registrationExpiry", date)}
              minDate={new Date()}
            />
          </div>
        </div>

        {/* Vehicle Insurance */}
        <div className="flex flex-col gap-3 border-b border-lilac/80 pb-6">
          <UploadCard
            title="Vehicle Insurance"
            icon={FileText}
            description="Click to upload vehicle insurance"
            note="Clear photo of the insurance document"
            onChange={(file) => handleChange("vehicleInsurance", file)}
            value={formData.vehicleInsurance}
          />

          <div className="w-full md:w-1/2">
            <CustomDatePicker
              label="Insurance Expiry Date"
              selectedDate={formData.insuranceExpiry}
              onChange={(date) => handleChange("insuranceExpiry", date)}
              minDate={new Date()}
            />
          </div>
        </div>

        {/* Vehicle Permit */}
        <div className="flex flex-col gap-3 border-b border-lilac/80 pb-6">
          <UploadCard
            title="Vehicle Permit"
            icon={FileText}
            description="Click to upload vehicle permit"
            note="Clear photo of the vehicle permit"
            onChange={(file) => handleChange("vehiclePermit", file)}
            value={formData.vehiclePermit}
          />
          <div className="w-full md:w-1/2">
            <CustomDatePicker
              label="Permit Expiry Date"
              selectedDate={formData.permitExpiry}
              onChange={(date) => handleChange("permitExpiry", date)}
              minDate={new Date()}
            />
          </div>
        </div>

        {/* Vehicle Inspection */}
        <div className="flex flex-col gap-3 border-b border-lilac/80 pb-6">
          <UploadCard
            title="Vehicle Inspection"
            icon={ShieldCheck}
            description="Click to upload vehicle inspection document"
            note="Current inspection certificate"
            onChange={(file) => handleChange("vehicleInspection", file)}
            value={formData.vehicleInspection}
          />
          <div className="w-full md:w-1/2">
            <CustomDatePicker
              label="Inspection Expiry Date"
              selectedDate={formData.inspectionExpiry}
              onChange={(date) => handleChange("inspectionExpiry", date)}
              minDate={new Date()}
            />
          </div>
        </div>

        {/* Vehicle Images */}
        <div>
          <label className="text-l font-semibold text-navy/90 dark:text-cream mb-2 block">
            Vehicle Images
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <UploadCard
              title="Front View"
              icon={Car}
              note="Front side"
              onChange={(file) => handleChange("vehicleFront", file)}
              value={formData.vehicleFront}
            />
            <UploadCard
              title="Back View"
              icon={Car}
              note="Back side"
              onChange={(file) => handleChange("vehicleBack", file)}
              value={formData.vehicleBack}
            />
            <UploadCard
              title="Side View"
              icon={Car}
              note="Side view"
              onChange={(file) => handleChange("vehicleSide", file)}
              value={formData.vehicleSide}
            />
            <UploadCard
              title="Interior View"
              icon={Car}
              note="Inside view"
              onChange={(file) => handleChange("vehicleInterior", file)}
              value={formData.vehicleInterior}
            />
          </div>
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

        {/* Controls & Submit Button Group */}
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

          {/* Complete Application Button (Text Only) */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            type="button"
            className="text-sm sm:text-base font-semibold text-navy dark:text-cream hover:opacity-75 transition-opacity disabled:opacity-50 px-2 py-1"
          >
            {loading ? "Uploading..." : "Complete Application →"}
          </button>

        </div>
      </div>
    </div>
  );
}