import { FormRow } from "../../../components/UIElements";
import { useState } from "react";

type UploadState = "idle" | "uploading" | "success" | "error";

export function UploadCard({
  fileLabel,
  dateLabel,
  date,
  onDateChange,
  onFileChange,
  onSubmit,
  minDate,
  maxDate,
  defaultValue,
  buttontitle,
}: {
  fileLabel: string;
  dateLabel: string;
  date?: string;
  minDate?: string;
  maxDate?: string;
  defaultValue?: string;
  onDateChange?: (date: string) => void;
  onFileChange?: (file: File | null) => void;
  onSubmit: () => Promise<void>;
  buttontitle: string;
}) {
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploadState("uploading");
    setMessage(null);
    try {
      await onSubmit();
      setUploadState("success");
      setMessage("Uploaded successfully.");
    } catch (err: any) {
      setUploadState("error");
      setMessage(err?.message ?? "Something went wrong.");
    } finally {
      setUploadState((s) => (s === "uploading" ? "idle" : s));
    }
  };

  const disabled = uploadState === "uploading";
  const label = disabled ? "Uploading..." : buttontitle;

  return (
    <form
      className="p-3 rounded"
      style={{ backgroundColor: "#f8f9fa", border: "1px dashed #ced4da" }}
      onSubmit={handleSubmit}
    >
      {message && (
        <div
          className={`alert py-2 small ${uploadState === "success" ? "alert-success" : "alert-danger"}`}
        >
          <i
            className={`bi me-2 ${uploadState === "success" ? "bi-check-circle" : "bi-exclamation-circle"}`}
          />
          {message}
        </div>
      )}
      <FormRow label={fileLabel}>
        <input
          type="file"
          className="form-control form-control-sm mb-2"
          accept=".pdf"
          onChange={(e) => onFileChange?.(e.target.files?.[0] || null)}
          required
        />
      </FormRow>
      <FormRow label={dateLabel}>
        <input
          type="date"
          className="form-control form-control-sm"
          value={date}
          min={minDate}
          max={maxDate}
          defaultValue={defaultValue}
          onChange={(e) => onDateChange?.(e.target.value)}
          required
        />
      </FormRow>
      <button
        type="submit"
        disabled={disabled}
        className="btn btn-sm w-100 fw-medium text-white"
        style={{ backgroundColor: disabled ? "#6c757d" : "#1a3a5c" }}
      >
        <i
          className={`bi me-1 ${disabled ? "bi-hourglass-split" : "bi-upload"}`}
        />
        {label}
      </button>
    </form>
  );
}
