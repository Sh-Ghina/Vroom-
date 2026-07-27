import { useState } from "react";
import ProgressBar from "./ProgressBar";
import InputField from "./InputField";
import Button from "./Button";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Info } from "lucide-react"
export default function StepOne({ next, cancel }) {
  const [startDate, setStartDate] = useState(null);
  return (
    <div className="p-10">

    <p className="text-xs font-semibold uppercase tracking-[3px] text-blue">
      Driver Onboarding
    </p>

    <h2 className="mt-1 text-[34px] font-bold text-navy">
      Identity Verification
    </h2>
    <ProgressBar step={1} />

    <div className="mt-10 flex items-start gap-3 rounded-2xl bg-lilac/40 p-5">
    <Info size={20} className="mt-0.5 text-blue" />

    <p className="text-[15px] leading-7 text-blue">
        Please provide your legal name exactly as it appears on your
        government-issued driver's license.
    </p>
    </div>
      <div className="mt-10 grid grid-cols-2 gap-6">
        <InputField
          label="First Name"
          placeholder="Enter first name"
        />
        <InputField
          label="Last Name"
          placeholder="Enter last name"
        />
       <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-navy dark:text-cream">
            Date of Birth
          </label>
          <DatePicker
  selected={startDate}
  onChange={(date) => setStartDate(date)}
  dateFormat="yyyy/MM/dd"
  placeholderText="YYYY/MM/DD"
  maxDate={new Date()}
  className="w-full rounded-xl border border-[#E4D9FF] bg-[#FAFAFF] p-3 text-[#1E2749] shadow-sm outline-none transition-all focus:border-[#273469] focus:ring-2 focus:ring-[#273469]/20"
  
  // بناء رأس مخصص وعصري للتقويم
  renderCustomHeader={({
  date,
  changeYear,
  changeMonth,
  decreaseMonth,
  increaseMonth,
  prevMonthButtonDisabled,
  nextMonthButtonDisabled,
}) => {
  const years = Array.from(
    { length: new Date().getFullYear() - 1950 + 1 },
    (_, i) => 1950 + i
  );
  
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  return (
    <div className="flex items-center justify-between px-3 py-2 bg-[#E4D9FF] rounded-t-xl">
      <button
        type="button"
        onClick={decreaseMonth}
        disabled={prevMonthButtonDisabled}
        className="text-[#1E2749] hover:bg-[#273469]/10 px-2 py-0.5 rounded-lg transition-all font-bold text-lg disabled:opacity-30"
      >
        ‹
      </button>

      <div className="flex gap-2">
        {/* قائمة الشهور */}
        <select
          value={months[date.getMonth()]}
          onChange={({ target: { value } }) => changeMonth(months.indexOf(value))}
          className="custom-select bg-[#FAFAFF] text-[#1E2749] text-xs font-bold rounded-lg px-2 py-1 border border-[#273469]/20 outline-none cursor-pointer shadow-sm hover:border-[#273469]"
        >
          {months.map((option) => (
            <option 
              key={option} 
              value={option}
              className="bg-[#FAFAFF] text-[#1E2749] py-1 font-semibold"
            >
              {option}
            </option>
          ))}
        </select>

        {/* قائمة السنوات */}
        <select
          value={date.getFullYear()}
          onChange={({ target: { value } }) => changeYear(Number(value))}
          className="custom-select bg-[#FAFAFF] text-[#1E2749] text-xs font-bold rounded-lg px-2 py-1 border border-[#273469]/20 outline-none cursor-pointer shadow-sm hover:border-[#273469]"
        >
          {years.map((option) => (
            <option 
              key={option} 
              value={option}
              className="bg-[#FAFAFF] text-[#1E2749] py-1 font-semibold"
            >
              {option}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        onClick={increaseMonth}
        disabled={nextMonthButtonDisabled}
        className="text-[#1E2749] hover:bg-[#273469]/10 px-2 py-0.5 rounded-lg transition-all font-bold text-lg disabled:opacity-30"
      >
        ›
      </button>
    </div>
  );
}}
/>
        </div>
        <InputField
        label="Phone Number"
        placeholder="Enter phone number"
        />
      </div>
      <div className="mt-10 flex justify-between">

        <Button 
        onClick={cancel}
        className="bg-cream text-navy dark:bg-transparent dark:text-cream hover:bg-cream dark:hover:bg-lilac/80">
          Cancel
        </Button>
        <Button
          onClick={next}
          className="rounded-xl bg-navy px-8 py-3 text-white"
        >
        Next Step →
        </Button>
          
      </div>
    </div>
  );
}