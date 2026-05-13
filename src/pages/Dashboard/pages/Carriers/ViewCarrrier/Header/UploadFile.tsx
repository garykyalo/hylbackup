import { FormRow } from "../../../../components/UIElements";
import { uploadDoc } from "../../../../../../Helpers/utils";
import { useAction } from "../../../../../../Helpers/utils";

import { useState } from "react";

export default function UploadDocument({
  carrier,
  setShowUpload,
  fileLabel,
  dateLabel,
  pathkey,
}: {
  carrier: any;
  setShowUpload: React.Dispatch<React.SetStateAction<boolean>>;
  fileLabel: string;
  dateLabel: string;
  pathkey: "w9" | "coi" | "agreement";
}) {
  //──────────────────────────────────────────────────────────────
  const [message, setMessage] = useState<string | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const today = new Date().toISOString().split("T")[0];
  const [file, setFile] = useState<File | null>(null);
  //───────────────────────────────────────────────────────────────────────────
  const { handleAction, loadingAction, setLoadingAction } = useAction([
    "carriers",
  ]);
  const uploading = loadingAction === "uploading";
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingAction("uploading");
    try {
      const uploaddata = await uploadDoc(file!, pathkey, carrier);

      if (!uploaddata) throw new Error("File upload failed.");
      await handleAction(
        "add_carrier_doc",
        {
          type: pathkey,
          carrier_id: carrier.id,
          expires_at: date,
          file_path: uploaddata.path,
          file_name: uploaddata.displayName,
        },
        "uploading",
      );
      setShowUpload(false);
    } catch (err: any) {
      setMessage(err?.message ?? "Something went wrong.");
    } finally {
      setLoadingAction(null);
    }
  };

  //────────────────────────────────────────────────────────────────────────────────────────────
  if (pathkey === "agreement") {
    const agreementExpired =
      carrier?.agreement &&
      carrier.agreement.expires_at !== null &&
      new Date(carrier.agreement.expires_at) < new Date();
    const coiValidAndApproved =
      carrier?.coi?.status === "approved" &&
      new Date(carrier.coi.expires_at) > new Date();
    const showAgreementButton =
      carrier?.status === "approved" &&
      (!carrier?.agreement || agreementExpired) &&
      coiValidAndApproved;

    if (!showAgreementButton) return null;

    return (
      <button
        className="btn btn-sm fw-medium text-white w-100 my-3"
        style={{ backgroundColor: "#1a3a5c", fontSize: "12px" }}
        disabled={loadingAction !== null}
        onClick={() =>
          handleAction(
            "send_agreement",
            { agreement_type: "carrier_agreement", carrier_id: carrier.id },
            "agreement",
          )
        }
      >
        <i className="bi bi-send me-2" />
        {loadingAction === "agreement"
          ? "Processing..."
          : "Send Carrier Agreement"}
      </button>
    );
  }
  //──────────────────────────────────────────────────────────────────────────────────────────
  return (
    <>
      {message && (
        <p className="text-danger mt-2 mb-1" style={{ fontSize: 12 }}>
          {message}
        </p>
      )}
      <form
        className="p-3 rounded"
        style={{
          backgroundColor: "#f8f9fa",
          border: "1px dashed #ced4da",
        }}
        onSubmit={handleSubmit}
      >
        <FormRow label={fileLabel}>
          <input
            type="file"
            className="form-control form-control-sm mb-2"
            accept=".pdf"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            required
          />
        </FormRow>
        {pathkey === "coi" && (
          <FormRow label={dateLabel}>
            <input
              type="date"
              className="form-control form-control-sm"
              value={date ?? ""}
              min={today}
              onChange={(e) => setDate(e.target.value || null)}
              required
            />
          </FormRow>
        )}
        <button
          type="submit"
          disabled={uploading}
          className="btn btn-sm w-100 fw-medium text-white"
          style={{ backgroundColor: uploading ? "#6c757d" : "#1a3a5c" }}
        >
          <i
            className={`bi me-3 ${uploading ? "bi-hourglass-split" : "bi-upload"}`}
          />
          {uploading ? "Uploading document..." : "Upload"}
        </button>
      </form>
    </>
  );
}
