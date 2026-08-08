import { useState } from "react";
import StepOne from "./StepOne";
import StepTwo from "./StepTwo";
import StepThree from "./StepThree";
import StepFour from "./StepFour";

export default function DriverApplicationModal({ open, onClose }) {
  const [step, setStep] = useState(1);
  const [applicationId, setApplicationId] = useState(null);

  const [stepOneData, setStepOneData] = useState({
  firstName: "",
  lastName: "",
  phone: "",
  dob: null,
  nationalId: "",
});

const [stepTwoData, setStepTwoData] = useState({
  car_brand: "",
  car_model: "",
  custom_brand_name: "",
  custom_model_name: "",
  plate_number: "",
  manufacture_year: "",
  color: "WHITE",
  custom_color_name: "",
  seats_num: 4,
  distinctive_signs: "",
  driver_notes: "",
});

const [stepThreeData, setStepThreeData] = useState({
  licenseExpiry: null,
  registrationExpiry: null,
  insuranceExpiry: null,
  permitExpiry: null,
  inspectionExpiry: null,

  profilePhoto: null,
  driverLicense: null,

  nationalIdFront: null,
  nationalIdBack: null,

  vehicleRegistration: null,
  vehicleInsurance: null,
  vehiclePermit: null,
  vehicleInspection: null,

  vehicleFront: null,
  vehicleBack: null,
  vehicleSide: null,
  vehicleInterior: null,
});

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="flex h-[90vh] w-[900px] flex-col overflow-hidden rounded-3xl bg-white">
        {step === 1 && (
          <StepOne
            next={() => setStep(2)}
            cancel={onClose}
            formData={stepOneData}
            setFormData={setStepOneData}
            applicationId={applicationId}
            setApplicationId={setApplicationId}
          />
        )}

        {step === 2 && (
          <StepTwo
            next={() => setStep(3)}
            back={() => setStep(1)}
            applicationId={applicationId}
            formData={stepTwoData}
            setFormData={setStepTwoData}
          />
        )}
        {step === 3 && (
        <StepThree
          back={() => setStep(2)}
          finish={() => setStep(4)}
          applicationId={applicationId}
          formData={stepThreeData}
          setFormData={setStepThreeData}
        />
        )}
        {step === 4 && (
          <StepFour
            applicationId={applicationId}
            back={() => setStep(3)}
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
