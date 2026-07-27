import ProgressBar from "./ProgressBar";
import UploadCard from "./UploadCard";
import Button from "./Button";
import { FileText, Camera, CreditCard, Shield, Car, RectangleHorizontal , Info  } from "lucide-react";
import { useRef } from "react";

export default function StepThree({ back, finish }) {
  const contentRef = useRef(null);

  const scroll = (direction) => {
    if (contentRef.current) {
      const scrollAmount = direction === "down" ? 220 : -220;
      contentRef.current.scrollBy({ top: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="flex h-[90vh] flex-col p-10">

      {/* Header - ثابت */}
      <div className="shrink-0">
        <p className="text-xs font-semibold uppercase tracking-[3px] text-blue">
          Driver Onboarding
        </p>

        <h2 className="mt-1 text-[34px] font-bold text-navy">
          Document Verification
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Please upload clear, legible photos of the following documents.
        </p>

        <ProgressBar step={3} />
      </div>

      {/* Scrollable Container */}
      <div 
        ref={contentRef}
        className="mt-6 flex-1 overflow-y-auto no-scrollbar pr-2 relative transition-all"
      >
      <div className="mt-6">

  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
    
    <UploadCard
      title="Profile Photo"
      icon={Camera}
      description="Upload Photo"
      note="JPG or PNG, max 5MB"
    />
    <div className="mt-9 flex h-36 items-center gap-3 rounded-2xl bg-lilac/30 p-5 dark:bg-navy/50 border border-lilac/20">
      <Info size={24} className="shrink-0 text-blue dark:text-lilac" />

      <p className="text-xs leading-relaxed font-medium text-navy/80 dark:text-cream/90">
        Ensure your face is clearly visible, centered, and well-lit. No sunglasses or hats.
      </p>
    </div>

  </div>
</div>
        <UploadCard
          title="Driver's License"
          icon={FileText}
          description="Click to upload driver's license"
          note="Clear photo of the front of your license"
        />

        <UploadCard
          title="National ID"
          icon={CreditCard}
          twoSides
        />
        <UploadCard
          title="Vehicle Insurance"
          icon={Shield}
          description="Current Policy Certificate"
          note="Clear photo of the front of your Vehicle's Insurance"
        />

        <UploadCard
          title="Vehicle Registration"
          icon={FileText}
          description="Click to upload vehicle registration"
          note="Clear photo of the front of your vehicle registration"
        />

        <UploadCard
          title="Vehicle Image"
          icon={Car}
          description="Click to upload vehicle image"
        />

        <UploadCard
          title="Plate Image"
          icon={RectangleHorizontal}
          description="Click to upload plate image"
        />
      </div>

      <div className="mt-2 flex items-center justify-between shrink-0">
        <Button 
          onClick={back} 
          className="bg-cream text-navy dark:bg-transparent dark:text-cream hover:bg-cream dark:hover:bg-lilac/80"
        >
          ← Back
        </Button>

        <div className="flex items-center gap-2 shrink-0">
            <button
            type="button"
            onClick={() => scroll("up")}
            className="p-2 rounded-full bg-lilac/60 hover:bg-lilac text-navy transition-all shadow-sm active:scale-90"
            title="Scroll Up"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
          </button>
          <button
            type="button"
            onClick={() => scroll("down")}
            className="p-2 rounded-full bg-lilac/60 hover:bg-lilac text-navy transition-all shadow-sm animate-bounce active:scale-90"
            title="Scroll Down"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </button>
        </div>

        <Button onClick={finish} className="bg-navy px-8 py-3">
          Confirm ✓
        </Button>
      </div>

    </div>
  );
}