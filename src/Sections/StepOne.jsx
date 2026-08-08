import { useState, useRef } from "react";
import ProgressBar from "../components/ProgressBar";
import InputField from "../components/InputField";
import Button from "../components/Button";
import CustomDatePicker from "../common/CustomDatePicker";
import InfoBox from "../common/Info";
import { saveStepOne } from "../Service/driverService";
import { getBackendError } from "../helper/errorHandler";

export default function StepOne({
  next,
  cancel,
  applicationId,
  setApplicationId,
  formData,
  setFormData,
}) {
  // 2. حالات التحميل والخطأ
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const contentRef = useRef(null);

  const scroll = (direction) => {
    if (contentRef.current) {
      const scrollAmount = direction === "down" ? 180 : -180;
      contentRef.current.scrollBy({ top: scrollAmount, behavior: "smooth" });
    }
  };

  // 3. دالة إرسال النموذج بعد فصل كود الـ API
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setErrorMessage("");

    try {
      const response = await saveStepOne(formData, applicationId);

      console.log(response);

      const id = response.data.id;

      if (id && setApplicationId) {
        setApplicationId(id);
      }

      next(id);
    } catch (error) {
      setErrorMessage(getBackendError(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-[90vh] flex-col p-10">
      {/* Header */}
      <div className="shrink-0">
        <p className="text-xs font-semibold uppercase tracking-[3px] text-blue">
          Driver Onboarding
        </p>

        <h2 className="mt-1 text-[34px] font-bold text-navy dark:text-cream">
          Identity Verification
        </h2>

        <ProgressBar step={1} />
      </div>

      {/* المحتوى الرئيسي */}
      <form
        ref={contentRef}
        className="mt-4 flex-1 overflow-y-auto no-scrollbar pr-2"
        onSubmit={handleSubmit}
      >
        <InfoBox text="Please provide your legal name exactly as it appears on your government-issued driver's license." />

        {errorMessage && (
          <div className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-600 border border-red-200 dark:bg-red-900/20 dark:text-red-400">
            {errorMessage}
          </div>
        )}

        <div className="mt-8 grid grid-cols-2 gap-6">
          <InputField
            label="First Name"
            placeholder="Enter first name"
            value={formData.firstName}
            onChange={(e) =>
              setFormData({
                ...formData,
                firstName: e.target.value,
              })
            }
            required
          />
          <InputField
            label="Last Name"
            placeholder="Enter last name"
            value={formData.lastName}
            onChange={(e) =>
              setFormData({
                ...formData,
                lastName: e.target.value,
              })
            }
            required
          />

          <CustomDatePicker
            label="Date of Birth"
            selectedDate={formData.dob}
            onChange={(date) =>
              setFormData({
                ...formData,
                dob: date,
              })
            }
            maxDate={new Date()}
          />

          <InputField
            label="Phone Number"
            placeholder="Enter phone number"
            value={formData.phone}
            onChange={(e) =>
              setFormData({
                ...formData,
                phone: e.target.value,
              })
            }
            required
          />
        </div>

        <div className="mt-6">
          <InputField
            label="National ID"
            placeholder="ID-00000000"
            value={formData.nationalId}
            onChange={(e) =>
              setFormData({
                ...formData,
                nationalId: e.target.value,
              })
            }
            required
          />
        </div>
      </form>

      {/* Footer */}
      <div className="mt-4 flex justify-between shrink-0">
        <Button
          onClick={cancel}
          type="button"
          className="bg-cream text-navy dark:bg-transparent dark:text-cream hover:bg-cream dark:hover:bg-lilac/80"
        >
          Cancel
        </Button>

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

        <Button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-navy px-8 py-3 text-white hover:bg-navy/90 disabled:opacity-50"
        >
          {loading ? "Saving..." : "Next Step →"}
        </Button>
      </div>
    </div>
  );
}
