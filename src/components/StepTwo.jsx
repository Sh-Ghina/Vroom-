import ProgressBar from "./ProgressBar";
import InputField from "./InputField";
import SelectField from "./SelectField";
import TextAreaField from "./TextAreaField";
import Button from "./Button";
import { vehicleColors } from "../Data/VehicleData";
import { useState , useRef} from "react";

export default function StepTwo({ next, back }) {
  const [vehicleColor, setVehicleColor] = useState("");

  const contentRef = useRef(null);

  // دالة لتحريك السكرول عند الضغط على الأسهم
  const scroll = (direction) => {
    if (contentRef.current) {
      const scrollAmount = direction === "down" ? 180 : -180;
      contentRef.current.scrollBy({ top: scrollAmount, behavior: "smooth" });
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
      className="mt-6 flex-1 overflow-y-auto no-scrollbar pr-2 relative transition-all"
      >  
      <div className="mt-2 grid grid-cols-2 gap-7">

        <div>
        <InputField
            label="National ID"
            placeholder="ID-00000000"
        />
        </div>

        <div>
          <InputField label="Plate Number" placeholder="ABC-1234" />
        </div>

        <div>
          <InputField label="Manufacture Year" placeholder="2023" />
        </div>

        <div>
         <SelectField
          label="Vehicle Color"
          value={vehicleColor}
          onChange={(option) => setVehicleColor(option.value)}
          options={vehicleColors}
          placeholder="Select Color"
        />
        </div>

        <div>
          <InputField label="Seats Number" placeholder="4" />
        </div>

        <div>
          <InputField label="Distinctive Signs" placeholder="Tinted Glass..." />
        </div>
        
      </div>

      <div className="mt-8">
        <TextAreaField
            label="Driver Notes"
            placeholder="Any additional information..."
        />

      </div>
    </div>
    
      <div className="mt-4 flex justify-between">

        <Button onClick={back} 
        className="bg-cream text-navy dark:bg-transparent dark:text-cream hover:bg-cream dark:hover:bg-lilac/80">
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
        <Button
          onClick={next}
          className=" bg-navy px-8 py-3 "
        >
          Next Step →
        </Button>

      </div>

    </div>
  );
}