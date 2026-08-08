//import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function CustomDatePicker({ label, selectedDate, onChange , maxDate , minDate }) {
  const currentYear = new Date().getFullYear();

  const years = Array.from(
    { length: currentYear + 10 - 1950 + 1 },
    (_, i) => 1950 + i
  );

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label className="text-sm font-semibold text-navy dark:text-cream">
          {label}
        </label>
      )}

      <DatePicker
        selected={selectedDate}
        onChange={onChange}
        dateFormat="yyyy/MM/dd"
        placeholderText="YYYY/MM/DD"
        minDate={minDate}
        maxDate={maxDate}
        className="w-full rounded-xl border border-lilac bg-cream p-3 text-navy shadow-sm outline-none transition-all focus:border-blue focus:ring-2 focus:ring-blue/20 dark:bg-navy dark:text-cream"
        renderCustomHeader={({
          date,
          changeYear,
          changeMonth,
          decreaseMonth,
          increaseMonth,
          prevMonthButtonDisabled,
          nextMonthButtonDisabled,
        }) => (
          <div className="flex items-center justify-between rounded-t-xl bg-lilac/50 px-3 py-2">
            <button
              type="button"
              onClick={decreaseMonth}
              disabled={prevMonthButtonDisabled}
              className="rounded-lg px-2 py-0.5 text-lg font-bold text-navy transition-all hover:bg-navy/10 disabled:opacity-30 dark:text-cream"
            >
              ‹
            </button>

            <div className="flex gap-2">
              {/* قائمة الشهور بدون سكرول */}
              <select
                value={months[date.getMonth()]}
                onChange={({ target: { value } }) =>
                  changeMonth(months.indexOf(value))
                }
                className="no-scrollbar cursor-pointer rounded-lg border border-navy/20 bg-cream px-2 py-1 text-xs font-bold text-navy shadow-sm outline-none hover:border-navy dark:bg-navy dark:text-cream"
              >
                {months.map((option) => (
                  <option
                    key={option}
                    value={option}
                    className="bg-cream py-1 font-semibold text-navy dark:bg-navy dark:text-cream"
                  >
                    {option}
                  </option>
                ))}
              </select>

              {/* قائمة السنوات بدون سكرول */}
              <select
                value={date.getFullYear()}
                onChange={({ target: { value } }) => changeYear(Number(value))}
                className="no-scrollbar cursor-pointer rounded-lg border border-navy/20 bg-cream px-2 py-1 text-xs font-bold text-navy shadow-sm outline-none hover:border-navy dark:bg-navy dark:text-cream"
              >
                {years.map((option) => (
                  <option
                    key={option}
                    value={option}
                    className="bg-cream py-1 font-semibold text-navy dark:bg-navy dark:text-cream"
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
              className="rounded-lg px-2 py-0.5 text-lg font-bold text-navy transition-all hover:bg-navy/10 disabled:opacity-30 dark:text-cream"
            >
              ›
            </button>
          </div>
        )}
      />
    </div>
  );
}