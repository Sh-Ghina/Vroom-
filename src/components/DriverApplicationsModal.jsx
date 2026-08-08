import { useState } from "react";
import StepOne from "../Sections/StepOne";
import StepTwo from "../Sections/StepTwo";
import StepThree from "../Sections/StepThree";
import StepFour from "../Sections/StepFour";

const initialStepOneData = {
  firstName: "",
  lastName: "",
  phone: "",
  dob: null,
  nationalId: "",
};

const initialStepTwoData = {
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
};

const initialStepThreeData = {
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
};

export default function DriverApplicationModal({ open, onClose }) {
  const [step, setStep] = useState(1);
  const [applicationId, setApplicationId] = useState(null);
  const [stepOneData, setStepOneData] = useState(initialStepOneData);
  const [stepTwoData, setStepTwoData] = useState(initialStepTwoData);
  const [stepThreeData, setStepThreeData] = useState(initialStepThreeData);

  const resetApplication = () => {
    setStep(1);
    setApplicationId(null);

    setStepOneData(initialStepOneData);
    setStepTwoData(initialStepTwoData);
    setStepThreeData(initialStepThreeData);
  };
  
  const handleClose = () => {
    resetApplication();
    onClose();
  };
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="flex h-[90vh] w-[900px] flex-col overflow-hidden rounded-3xl bg-white">
        {step === 1 && (
          <StepOne
            next={() => setStep(2)}
            cancel={handleClose}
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
              resetApplication();
              onClose();
            }}
          />
        )}
      </div>
    </div>
  );
}
