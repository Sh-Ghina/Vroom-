import ProgressBar from "./ProgressBar";
import UploadCard from "./UploadCard";
import Button from "./Button";
import CustomDatePicker from "../common/CustomDatePicker";
import {
  FileText,
  Camera,
  CreditCard,
  ShieldCheck,
  Car,
} from "lucide-react";
import InfoBox from "../common/Info";
import { useRef, useState } from "react";

export default function StepThree({ back, finish }) {
  const contentRef = useRef(null);

  // حالات تواريخ انتهاء الصلاحية المطلوبة من الـ Backend
  const [licenseExpiry, setLicenseExpiry] = useState(null);
  const [registrationExpiry, setRegistrationExpiry] = useState(null);
  const [permitExpiry, setPermitExpiry] = useState(null);
  const [inspectionExpiry, setInspectionExpiry] = useState(null);

  const scroll = (direction) => {
    if (contentRef.current) {
      const scrollAmount = direction === "down" ? 220 : -220;
      contentRef.current.scrollBy({ top: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="flex h-[90vh] flex-col p-8">
      {/* Header - ثابت */}
      <div className="shrink-0">
        <p className="text-xs font-semibold uppercase tracking-[3px] text-blue">
          Driver Onboarding
        </p>

        <h2 className="mt-1 text-[32px] font-bold text-navy dark:text-cream">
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
        {/* 1. Profile Photo */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center border-b border-lilac/80 pb-6">
          <UploadCard
            title="Profile Photo"
            icon={Camera}
            description="Upload Profile Photo"
            note="JPG or PNG, max 5MB"
          />
          <div className="flex items-center gap-3 rounded-2xl p-2 dark:bg-navy/50">
            <InfoBox text="Ensure your face is clearly visible, centered, and well-lit. No sunglasses or hats." />
          </div>
        </div>

        {/* 2. Driver License + Date Directly Underneath */}
        <div className="flex flex-col gap-3 border-b border-lilac/80 pb-6">
          <UploadCard
            title="Driver's License"
            icon={FileText}
            description="Click to upload driver's license"
            note="Clear photo of the front of your license"
          />
          <div className="w-full md:w-1/2">
            <CustomDatePicker
              label="License Expiry Date"
              selectedDate={licenseExpiry}
              onChange={(date) => setLicenseExpiry(date)}
            />
          </div>
        </div>

        {/* 3. National ID (Front & Back) */}
        <UploadCard title="National ID" icon={CreditCard} twoSides />

        {/* 4. Vehicle Registration + Date Directly Underneath */}
        <div className="flex flex-col gap-3 border-b border-lilac/80 pb-6">
          <UploadCard
            title="Vehicle Registration"
            icon={FileText}
            description="Click to upload vehicle registration"
            note="Clear photo of the registration card"
          />
          <div className="w-full md:w-1/2">
            <CustomDatePicker
              label="Registration Expiry Date"
              selectedDate={registrationExpiry}
              onChange={(date) => setRegistrationExpiry(date)}
            />
          </div>
        </div>

        {/* 5. Vehicle Permit + Date Directly Underneath */}
        <div className="flex flex-col gap-3 border-b border-lilac/80 pb-6">
          <UploadCard
            title="Vehicle Permit"
            icon={FileText}
            description="Click to upload vehicle permit"
            note="Clear photo of the vehicle permit"
          />
          <div className="w-full md:w-1/2">
            <CustomDatePicker
              label="Permit Expiry Date"
              selectedDate={permitExpiry}
              onChange={(date) => setPermitExpiry(date)}
            />
          </div>
        </div>

        {/* 6. Vehicle Inspection + Date Directly Underneath */}
        <div className="flex flex-col gap-3 border-b border-lilac/80 pb-6">
          <UploadCard
            title="Vehicle Inspection"
            icon={ShieldCheck}
            description="Click to upload vehicle inspection document"
            note="Current inspection certificate"
          />
          <div className="w-full md:w-1/2">
            <CustomDatePicker
              label="Inspection Expiry Date"
              selectedDate={inspectionExpiry}
              onChange={(date) => setInspectionExpiry(date)}
            />
          </div>
        </div>

        {/* 7. Vehicle Images (الأربع صور جنب بعض) */}
        <div>
          <label className="text-l font-semibold text-navy/90 dark:text-cream mb-2 block">
            Vehicle Images
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <UploadCard title="Front View" icon={Car} note="Front side" />
            <UploadCard title="Back View" icon={Car} note="Back side" />
            <UploadCard title="Side View" icon={Car} note="Side view" />
            <UploadCard title="Interior View" icon={Car} note="Inside view" />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-3 flex items-center justify-between shrink-0 pt-2 border-t border-lilac/30">
        <Button
          onClick={back}
          className="bg-cream text-navy py-2.5 px-6 dark:bg-transparent dark:text-cream hover:bg-cream dark:hover:bg-lilac/80"
        >
          ← Back
        </Button>

        {/* Scroll Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scroll("up")}
            className="flex w-9 h-9 items-center justify-center rounded-full bg-lilac/60 hover:bg-lilac text-navy transition-all shadow-sm active:scale-90"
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
            className="flex w-9 h-9 items-center justify-center rounded-full bg-lilac/60 hover:bg-lilac text-navy transition-all shadow-sm animate-bounce active:scale-90"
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

        <Button onClick={finish} className="bg-navy px-6 py-2.5">
          Complete Application
        </Button>
      </div>
    </div>
  );
}