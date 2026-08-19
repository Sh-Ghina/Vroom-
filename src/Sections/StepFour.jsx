import { useEffect, useState } from "react";
import { User, Car, FileText, X } from "lucide-react";
import Button from "../components/Button";
import {
  getStepFourReview,
  confirmDriverApplication,
  cancelDriverApplication,
} from "../Service/driverService";
import { getBackendError } from "../helper/errorHandler";
import { DocumentItem, InfoItem } from "../components/DocumentItem";

const BASE_URL = "http://localhost:8000";

export default function StepFour({ applicationId, back, finish }) {
  const [reviewData, setReviewData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  const handleSubmit = async () => {
    if (!applicationId) {
      setErrorMessage("Application ID is missing.");
      return;
    }

    try {
      setSubmitting(true);
      setErrorMessage("");

      const response = await confirmDriverApplication(applicationId);
      console.log("APPLICATION CONFIRMED:", response);

      finish();
    } catch (err) {
      console.error("Confirm Application Error:", err);
      setErrorMessage(getBackendError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = async () => {
    if (!applicationId) {
      setErrorMessage("Application ID is missing.");
      return;
    }

    try {
      setCancelling(true);
      setErrorMessage("");

      const response = await cancelDriverApplication(applicationId);
      console.log("APPLICATION CANCELLED:", response);

      finish();
    } catch (err) {
      console.error("Cancel Application Error:", err);
      setErrorMessage(getBackendError(err));
    } finally {
      setCancelling(false);
      setShowCancelConfirm(false);
    }
  };

  useEffect(() => {
    const fetchReview = async () => {
      try {
        setLoading(true);
        setErrorMessage("");

        const response = await getStepFourReview(applicationId);
        console.log("STEP 4 DATA:", response?.data);

        const data = response?.data?.data ?? response?.data ?? response;
        console.log("FINAL REVIEW DATA:", data);

        setReviewData(data);
      } catch (err) {
        console.error("Step 4 Error:", err);
        setErrorMessage(getBackendError(err));
      } finally {
        setLoading(false);
      }
    };

    if (applicationId) {
      fetchReview();
    }
  }, [applicationId]);

  const getFileUrl = (file) => {
    if (!file) return null;
    if (file.startsWith("http")) return file;
    return `${BASE_URL}${file}`;
  };

  if (loading) {
    return (
      <div className="flex h-[90vh] items-center justify-center">
        <p className="text-navy dark:text-cream">Loading application...</p>
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="flex h-[90vh] items-center justify-center p-8">
        <div className="rounded-xl bg-red-50 p-4 text-red-600">
          {errorMessage}
        </div>
      </div>
    );
  }

  if (!reviewData) return null;

  const driverDocuments = reviewData.driver_documents || [];
  const vehicleDocuments = reviewData.vehicle_documents || [];
  const vehicleImages = reviewData.vehicle_images || [];

  const allDocuments = [
    ...driverDocuments,
    ...vehicleDocuments,
    ...vehicleImages,
  ];

  const documentExists = (type) =>
    allDocuments.some((document) => document.document_type === type);

  const getDocument = (type) =>
    allDocuments.find((document) => document.document_type === type);

  return (
    <div className="relative flex h-[90vh] flex-col overflow-hidden p-8 dark:bg-blue">
      <button
        type="button"
        onClick={() => setShowCancelConfirm(true)}
        disabled={submitting || cancelling}
        className="absolute top-6 right-6 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-lilac/30 text-navy transition hover:bg-red-500 hover:text-white dark:bg-navy dark:text-cream dark:hover:bg-red-500"
      >
        <X size={20} />
      </button>

      <div className="shrink-0 pr-10">
        <p className="text-xs font-semibold uppercase tracking-[3px] text-blue dark:text-cream">
          Driver Onboarding
        </p>

        <h2 className="mt-1 text-[32px] font-bold text-navy dark:text-cream">
          Review Your Application
        </h2>
      </div>

      <div className="mt-6 flex-1 overflow-y-auto pr-2 no-scrollbar">
        {/* ================= PERSONAL ================= */}
        <section className="mb-8">
          <div className="mb-3 flex items-center gap-2">
            <User size={22} className="text-blue dark:text-cream" />
            <h3 className="text-xl font-semibold text-navy dark:text-cream">
              Personal Information
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-6 rounded-2xl bg-lilac/30 p-5 md:grid-cols-4">
            <InfoItem
              label="Full Name"
              value={`${reviewData.first_name || ""} ${reviewData.last_name || ""}`}
            />
            <InfoItem label="Birthdate" value={reviewData.birthdate} />
            <InfoItem label="Phone Number" value={reviewData.phone_number} />
            <InfoItem label="National ID" value={reviewData.national_id} />
          </div>
        </section>

        {/* ================= VEHICLE ================= */}
        <section className="mb-8">
          <div className="mb-3 flex items-center gap-2">
            <Car size={22} className="text-blue dark:text-cream" />
            <h3 className="text-xl font-semibold text-navy dark:text-cream">
              Vehicle Information
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-6 rounded-2xl bg-lilac/30 p-5 md:grid-cols-4">
            <InfoItem
              label="Car Brand"
              value={reviewData.car_brand_name || reviewData.custom_brand_name}
            />
            <InfoItem
              label="Car Model"
              value={reviewData.car_model_name || reviewData.custom_model_name}
            />
            <InfoItem label="Plate Number" value={reviewData.plate_number} />
            <InfoItem label="Year" value={reviewData.manufacture_year} />
            <InfoItem
              label="Color"
              value={
                reviewData.color === "OTHERS"
                  ? reviewData.custom_color_name
                  : reviewData.color
              }
            />
            <InfoItem label="Seats" value={reviewData.seats_num} />
            <InfoItem
              label="Distinctive Signs"
              value={reviewData.distinctive_signs}
            />
            <InfoItem label="Driver Notes" value={reviewData.driver_notes} />
          </div>
        </section>

        {/* ================= DOCUMENTS ================= */}
        <section className="mb-8">
          <div className="mb-4 flex items-center gap-2">
            <FileText size={22} className="text-blue dark:text-cream" />
            <h3 className="text-xl font-semibold text-navy dark:text-cream">
              Uploaded Documents
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <DocumentItem
              title="Profile Photo"
              document={getDocument("Profile Photo")}
              uploaded={documentExists("Profile Photo")}
              onClick={() =>
                setSelectedImage(getFileUrl(getDocument("Profile Photo")?.file))
              }
            />
            <DocumentItem
              title="Driver's License"
              document={getDocument("License")}
              uploaded={documentExists("License")}
              onClick={() =>
                setSelectedImage(getFileUrl(getDocument("License")?.file))
              }
            />
            <div className="grid grid-cols-1 gap-3">
              <DocumentItem
                title="National ID - Front"
                uploaded={documentExists("National ID Front")}
                onClick={() =>
                  setSelectedImage(
                    getFileUrl(getDocument("National ID Front")?.file),
                  )
                }
              />
              <DocumentItem
                title="National ID - Back"
                uploaded={documentExists("National ID Back")}
                onClick={() =>
                  setSelectedImage(
                    getFileUrl(getDocument("National ID Back")?.file),
                  )
                }
              />
            </div>
            <DocumentItem
              title="Vehicle Registration"
              uploaded={documentExists("Vehicle Registration / Istimara")}
              onClick={() =>
                setSelectedImage(
                  getFileUrl(
                    getDocument("Vehicle Registration / Istimara")?.file,
                  ),
                )
              }
            />
            <DocumentItem
              title="Vehicle Insurance"
              uploaded={documentExists("Commercial Insurance Policy")}
              onClick={() =>
                setSelectedImage(
                  getFileUrl(getDocument("Commercial Insurance Policy")?.file),
                )
              }
            />
            <DocumentItem
              title="Vehicle Permit"
              uploaded={documentExists("Transport Authority Operation Permit")}
              onClick={() =>
                setSelectedImage(
                  getFileUrl(
                    getDocument("Transport Authority Operation Permit")?.file,
                  ),
                )
              }
            />
            <DocumentItem
              title="Vehicle Inspection"
              uploaded={documentExists("Technical Inspection Certificate")}
              onClick={() =>
                setSelectedImage(
                  getFileUrl(
                    getDocument("Technical Inspection Certificate")?.file,
                  ),
                )
              }
            />
            <DocumentItem
              title="Vehicle - Front"
              uploaded={documentExists("Front External Angle")}
              onClick={() =>
                setSelectedImage(
                  getFileUrl(getDocument("Front External Angle")?.file),
                )
              }
            />
            <DocumentItem
              title="Vehicle - Back"
              uploaded={documentExists("Rear External Angle")}
              onClick={() =>
                setSelectedImage(
                  getFileUrl(getDocument("Rear External Angle")?.file),
                )
              }
            />
            <DocumentItem
              title="Vehicle - Side"
              uploaded={documentExists("Side External Profile")}
              onClick={() =>
                setSelectedImage(
                  getFileUrl(getDocument("Side External Profile")?.file),
                )
              }
            />
            <DocumentItem
              title="Vehicle - Interior"
              uploaded={documentExists("Internal Passenger Cab View")}
              onClick={() =>
                setSelectedImage(
                  getFileUrl(getDocument("Internal Passenger Cab View")?.file),
                )
              }
            />
          </div>
        </section>

        {selectedImage && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="relative max-h-[90vh] max-w-[90vw] rounded-2xl bg-cream p-3 shadow-2xl dark:bg-navy"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="absolute -right-3 -top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-navy text-white shadow-lg transition hover:scale-105 dark:bg-cream dark:text-navy"
              >
                <X size={20} />
              </button>

              <img
                src={selectedImage}
                alt="Uploaded document"
                className="max-h-[85vh] max-w-[85vw] rounded-xl object-contain"
              />
            </div>
          </div>
        )}

        <div className="mb-4 rounded-xl border border-lilac bg-lilac/20 p-4 text-sm text-navy dark:text-cream">
          By submitting your application, you confirm that all provided
          information is accurate. Our fleet management team will review your
          documents within 24–48 hours.
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between border-t border-lilac/30 pt-4">
        <Button
          onClick={back}
          disabled={submitting || cancelling}
          className="bg-cream text-navy py-2.5 px-6 dark:bg-transparent dark:text-cream hover:bg-cream dark:hover:bg-lilac/80"
        >
          ← Back
        </Button>

        <Button
          onClick={handleSubmit}
          disabled={submitting || cancelling}
          className="bg-navy px-8 py-2.5 text-cream hover:bg-blue"
        >
          {submitting ? "Submitting..." : "Submit Application ✓"}
        </Button>
      </div>

      {showCancelConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 ">
          <div className="w-full max-w-md rounded-2xl bg-[#FAFAFF] p-6 shadow-2xl transition-all dark:bg-[#1E2749] border border-lilac/30 dark:border-blue">
            <h3 className="text-xl font-bold text-blue dark:text-[#FAFAFF]">
              Cancel Application?
            </h3>

            <p className="mt-2 text-sm text-slate-600 dark:text-lilac/80">
              Are you sure you want to cancel this application? All entered
              details will be lost and cannot be undone.
            </p>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowCancelConfirm(false)}
                disabled={cancelling}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-dark transition hover:bg-lilac/20 dark:text-[#FAFAFF] dark:hover:bg-blue/40"
              >
                Go Back
              </button>

              <button
                type="button"
                onClick={handleCancel}
                disabled={cancelling}
                className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-700 active:scale-95 disabled:opacity-50"
              >
                {cancelling ? "Cancelling..." : "Yes, Cancel"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
