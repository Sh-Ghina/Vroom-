import { useState } from "react";
import StepOne from "./StepOne";
import StepTwo from "./StepTwo";
import StepThree from "./StepThree";

export default function DriverApplicationModal({ open, onClose }) {
  const [step, setStep] = useState(1);
  const [applicationId, setApplicationId] = useState(null);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    dob: null,
    nationalId: "",
  });

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="flex h-[90vh] w-[900px] flex-col overflow-hidden rounded-3xl bg-white">
        {step === 1 && (
          <StepOne
            next={() => setStep(2)}
            cancel={onClose}
            formData={formData}
            setFormData={setFormData}
            applicationId={applicationId}
            setApplicationId={setApplicationId}
          />
        )}

        {step === 2 && (
          <StepTwo next={() => setStep(3)} back={() => setStep(1)} />
        )}

        {step === 3 && (
          <StepThree
            back={() => setStep(2)}
            finish={() => {
              onClose();
              setStep(1);
            }}
          />
        )}
      </div>
    </div>
  );
}
