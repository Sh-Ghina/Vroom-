import ProgressBar from "./ProgressBar";

export default function StepTwo({ next, back }) {
  return (
    <div className="p-10">

      <p className="text-xs font-semibold uppercase tracking-[3px] text-blue">
        Driver Onboarding
      </p>

      <h2 className="mt-1 text-[34px] font-bold text-navy">
        Vehicle Information
      </h2>

      <ProgressBar step={2} />

      <div className="mt-10 grid grid-cols-2 gap-7">

        <div>
          <label className="mb-2 block text-[13px] font-semibold uppercase tracking-[2px] text-dark">
            National ID
          </label>

          <input
            placeholder="ID-00000000"
            className="h-14 w-full rounded-2xl border border-lilac bg-cream px-5"
          />
        </div>

        <div>
          <label className="mb-2 block text-[13px] font-semibold uppercase tracking-[2px] text-dark">
            Plate Number
          </label>

          <input
            placeholder="ABC-1234"
            className="h-14 w-full rounded-2xl border border-lilac bg-cream px-5"
          />
        </div>

        <div>
          <label className="mb-2 block text-[13px] font-semibold uppercase tracking-[2px] text-dark">
            Manufacture Year
          </label>

          <input
            type="number"
            placeholder="2023"
            className="h-14 w-full rounded-2xl border border-lilac bg-cream px-5"
          />
        </div>

        <div>
          <label className="mb-2 block text-[13px] font-semibold uppercase tracking-[2px] text-dark">
            Vehicle Color
          </label>

          <select className="h-14 w-full rounded-2xl border border-lilac bg-cream px-5">

            <option>Select Color</option>

            <option>White</option>
            <option>Black</option>
            <option>Silver</option>
            <option>Blue</option>

          </select>
        </div>

        <div>
          <label className="mb-2 block text-[13px] font-semibold uppercase tracking-[2px] text-dark">
            Seats Number
          </label>

          <input
            placeholder="4"
            className="h-14 w-full rounded-2xl border border-lilac bg-cream px-5"
          />
        </div>

        <div>
          <label className="mb-2 block text-[13px] font-semibold uppercase tracking-[2px] text-dark">
            Distinctive Signs
          </label>

          <input
            placeholder="Tinted Glass..."
            className="h-14 w-full rounded-2xl border border-lilac bg-cream px-5"
          />
        </div>

      </div>

      <div className="mt-8">

        <label className="mb-2 block text-[13px] font-semibold uppercase tracking-[2px] text-dark">
          Driver Notes
        </label>

        <textarea
          rows={4}
          placeholder="Any additional information..."
          className="w-full rounded-2xl border border-lilac bg-cream p-5"
        />

      </div>

      <div className="mt-10 flex justify-between">

        <button
          onClick={back}
          className="rounded-2xl px-6 py-3 text-dark"
        >
          ← Back
        </button>

        <button
          onClick={next}
          className="rounded-2xl bg-navy px-10 py-3 text-white shadow-lg"
        >
          Next Step →
        </button>

      </div>

    </div>
  );
}