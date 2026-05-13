import { useState } from "react";
import { useAction, handleDownload } from "../../../../../../Helpers/utils";

interface Props {
  orderId: string;
  filePath?: string | null;
  fileName?: string | null;
  action: "generate_bol" | "generate_invoice";
  send_action: "send_bol" | "send_invoice";
  label: string;

  subLabel?: string;
}

export default function GenerateDocumentButton({
  orderId,
  filePath,
  fileName,
  action,
  send_action,
  label,

  subLabel,
}: Props) {
  const [isDownloading, setIsDownloading] = useState(false);
  const { handleAction, loadingAction } = useAction(["orders"]);

  const isRegenerating = loadingAction === "regenerating";
  const isSending = loadingAction === "sending";
  const isBusy = isDownloading || isRegenerating || isSending;

  const handleDownloadFile = async () => {
    setIsDownloading(true);
    try {
      const path = filePath?.replace("documents/", "");
      await handleDownload(path!, fileName!);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleSend = async () => {
    await handleAction(
      send_action,
      { order_id: orderId, invoice_path: filePath },
      "sending",
    );
  };

  const handleGenerate = async () => {
    await handleAction(action, { order_id: orderId }, "regenerating");
  };

  // State 1 — file not yet generated
  if (!filePath)
    return (
      <button
        className="btn text-white fw-medium w-100 p-2 d-flex align-items-center justify-content-center gap-2"
        style={{
          backgroundColor: isRegenerating ? "#6c757d" : "#1a3a5c",
          fontSize: 14,
        }}
        onClick={handleGenerate}
        disabled={isBusy}
      >
        <i
          className={`bi ${isRegenerating ? "bi-hourglass-split" : "bi-arrow-clockwise"}`}
        />
        {isRegenerating ? "Generating..." : `Generate ${label}`}
      </button>
    );

  // State 2 — file exists
  return (
    <div
      className="d-flex flex-column gap-2 p-3"
      style={{
        border: "0.5px solid #dee2e6",
        borderRadius: 10,
        backgroundColor: "#fff",
      }}
    >
      <div className="d-flex align-items-center gap-3">
        <div
          className="d-flex align-items-center justify-content-center rounded flex-shrink-0"
          style={{ width: 34, height: 34, backgroundColor: "#dcfce7" }}
        >
          <i
            className="bi bi-file-earmark-text"
            style={{ color: "#166534", fontSize: 15 }}
          />
        </div>
        <div className="flex-grow-1">
          <div className="fw-medium" style={{ fontSize: 13, color: "#1a3a5c" }}>
            {label}
          </div>
          <div className="text-muted" style={{ fontSize: 11 }}>
            {subLabel ?? `${label} Document`}
          </div>
        </div>
        <span
          className="badge"
          style={{
            fontSize: 11,
            background: "#dcfce7",
            color: "#166534",
            fontWeight: 500,
            padding: "3px 8px",
            borderRadius: 4,
          }}
        >
          Ready
        </span>
      </div>

      <div className="d-flex gap-2 mt-1">
        <button
          className="btn btn-sm flex-fill d-flex align-items-center justify-content-center gap-2"
          style={{ fontSize: 12, border: "0.5px solid #dee2e6" }}
          onClick={handleDownloadFile}
          disabled={isBusy}
        >
          <i className="bi bi-download" />
          {isDownloading ? "Downloading..." : "Download"}
        </button>
        <button
          className="btn btn-sm flex-fill d-flex align-items-center justify-content-center gap-2"
          style={{ fontSize: 12, border: "0.5px solid #dee2e6" }}
          onClick={handleGenerate}
          disabled={isBusy}
        >
          <i
            className={`bi ${isRegenerating ? "bi-hourglass-split" : "bi-arrow-clockwise"}`}
          />
          {isRegenerating ? "Regenerating..." : "Regenerate"}
        </button>
        <button
          className="btn btn-sm flex-fill d-flex align-items-center justify-content-center gap-2"
          style={{ fontSize: 12, border: "0.5px solid #dee2e6" }}
          onClick={handleSend}
          disabled={isBusy}
        >
          <i
            className={`bi ${isSending ? "bi-hourglass-split" : "bi-send"}`}
            style={
              !isSending
                ? { transform: "rotate(42deg)", display: "inline-block" }
                : undefined
            }
          />
          {isSending ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
}
