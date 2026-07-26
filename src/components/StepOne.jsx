import ProgressBar from "./ProgressBar";
import InputField from "./InputField";
import Button from "./Button";

export default function StepOne({ next, cancel }) {
  return (
    <div className="p-10">

     <p className="text-xs font-semibold uppercase tracking-[3px] text-blue">
  Driver Onboarding
</p>

<h2 className="mt-1 text-[34px] font-bold text-navy">
  Identity Verification
</h2>
    <div className="mt-10 flex items-start gap-3 rounded-2xl bg-lilac/40 p-5">
{/* <Info size={20} className="mt-0.5 text-blue" /> */}

    <p className="text-[15px] leading-7 text-blue">
        Please provide your legal name exactly as it appears on your
        government-issued driver's license.
    </p>
    </div>
      <ProgressBar step={1} />

      {/* الفورم */}

      <div className="mt-10 grid grid-cols-2 gap-6">

        <InputField
  label="First Name"
  placeholder="Enter first name"
/>

        <InputField
          label="Last Name"
          placeholder="Enter last name"
        />

        <InputField
          label="Date of Birth"
          placeholder="Enter date of birth"
        />

        <InputField
        label="Phone Number"
        placeholder="Enter phone number"
        />

      </div>

      <div className="mt-10 flex justify-between">

        <button onClick={cancel}>
          Cancel
        </button>

        <Button
          onClick={next}
          className="rounded-xl bg-navy px-8 py-3 text-white"
        >Next Step → </Button>
          


      </div>

    </div>
  );
}