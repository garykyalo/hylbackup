import { useState } from "react";
import { AlertMessage } from "../../../components/UIElements";

export type FlowStep = {
  label?: string;
  validate: () => string | null;
  content: React.ReactNode;
  contentWidth?: string;
};

export default function StepFlow({
  steps,
  onSubmit,
  isSubmitting = false,
  submitLabel = "Submit",
  contentWidth = "col-lg-6",
}: {
  steps: FlowStep[];
  onSubmit: () => Promise<void>;
  isSubmitting?: boolean;
  submitLabel?: string;
  contentWidth?: string;
}) {
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  //─────────────────────────────────────────────────────────────────────────────
  const progress = (step / (steps.length - 1)) * 100;
  const hasLabels = steps.some((s) => s.label);
  //─────────────────────────────────────────────────────────────────────────────
  const handleNext = () => {
    const err = steps[step].validate();
    if (err) {
      setError(err);
      return;
    }
    setError("");
    setStep((s) => s + 1);
  };
  //─────────────────────────────────────────────────────────────────────────────
  const handleBack = () => {
    setError("");
    setStep((s) => s - 1);
  };
  //─────────────────────────────────────────────────────────────────────────────
  const handleSubmit = async () => {
    const err = steps[step].validate();
    if (err) {
      setError(err);
      return;
    }
    setError("");
    try {
      await onSubmit();
    } catch (err: any) {
      setError("Something went wrong. Please try again. or Contact Admin ");
    }
  };
  console.log("steps", step);
  //─────────────────────────────────────────────────────────────────────────────
  return (
    <>
      {/* ── Step indicator (only renders if steps have labels) ───────── */}
      {hasLabels && (
        <div className="bg-white border-bottom px-4 py-3 mb-4">
          <div
            className="position-relative mb-3"
            style={{ height: "2px", backgroundColor: "#e9ecef" }}
          >
            <div
              style={{
                height: "2px",
                width: `${progress}%`,
                backgroundColor: "#1a3a5c",
                transition: "width 0.3s ease",
              }}
            />
          </div>
          <div className="d-flex justify-content-between">
            {steps.map(({ label }, i) => {
              const done = i < step;
              const active = i === step;
              return (
                <div
                  key={i}
                  className="d-flex flex-column align-items-center"
                  style={{ flex: 1 }}
                >
                  <div
                    className="d-flex align-items-center justify-content-center mb-1"
                    style={{
                      width: "24px",
                      height: "24px",
                      borderRadius: "50%",
                      fontSize: "11px",
                      fontWeight: 600,
                      backgroundColor: done || active ? "#1a3a5c" : "#e9ecef",
                      color: done || active ? "#fff" : "#adb5bd",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {done ? (
                      <i className="bi bi-check" style={{ fontSize: "12px" }} />
                    ) : (
                      i + 1
                    )}
                  </div>
                  <span
                    style={{
                      fontSize: "11px",
                      whiteSpace: "nowrap",
                      fontWeight: active ? 600 : 400,
                      color: active ? "#1a3a5c" : done ? "#495057" : "#adb5bd",
                    }}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Content ─────────────────────────────────────────────────── */}
      <div className="d-flex justify-content-center">
        <div className={steps[step].contentWidth ?? contentWidth}>
          {error && <AlertMessage type="error" message={error} />}
          {steps[step].content}
        </div>
      </div>

      {/* ── Navigation ──────────────────────────────────────────────── */}
      <div
        className="d-flex justify-content-between align-items-center pt-3 mt-4"
        style={{ borderTop: "1px solid #e9ecef" }}
      >
        <div>
          {step !== 0 && (
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm"
              style={{ fontSize: "13px" }}
              onClick={handleBack}
            >
              <i className="bi bi-arrow-left me-1" /> Back
            </button>
          )}
        </div>
        <div className="d-flex align-items-center gap-3">
          <span style={{ fontSize: "12px", color: "#adb5bd" }}>
            {step + 1} / {steps.length}
          </span>
          {step !== steps.length - 1 ? (
            <button
              type="button"
              className="btn btn-sm text-white fw-medium"
              style={{ backgroundColor: "#1a3a5c", fontSize: "13px" }}
              onClick={handleNext}
            >
              Next <i className="bi bi-arrow-right ms-1" />
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-sm text-white fw-medium"
              style={{ backgroundColor: "#198754", fontSize: "13px" }}
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-1"
                    style={{ width: "12px", height: "12px" }}
                  />
                  Processing...
                </>
              ) : (
                <>
                  <i className="bi bi-check-circle me-1" />
                  {submitLabel}
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </>
  );
}
