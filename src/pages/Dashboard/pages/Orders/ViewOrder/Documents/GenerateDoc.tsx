// GenerateDocumentButton.tsx
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  invokeFunction,
  handleDownload,
} from "../../../../../../Helpers/utils";
import { updateCache } from "../../../../../../Helpers/Cache";

interface Props {
  orderId: string;
  filePath?: string | null;
  action: "generate_bol" | "generate_invoice";
  send_action?: "send_bol" | "send_invoice";
  label: string;
  filePrefix: string;
  subLabel?: string;
}

export default function GenerateDocumentButton({
  orderId,
  filePath,
  action,
  send_action,
  label,
  filePrefix,
  subLabel,
}: Props) {
  //─────────────────────────────────────────────────────────────────────────────────────────
  const queryClient = useQueryClient();
  const [processing, setProcessing] = useState<
    "downloading" | "regenerating" | "sending" | null
  >(null);
  //─────────────────────────────────────────────────────────────────────────────────────────
  const handleGenerate = async () => {
    setProcessing("regenerating");
    try {
      const result = await invokeFunction({
        action,
        data: { order_id: orderId },
      });
      updateCache(queryClient, ["orders"], result);
    } finally {
      setProcessing(null);
    }
  };
  //─────────────────────────────────────────────────────────────────────────────────────────
  const handleDownloadFile = async () => {
    setProcessing("downloading");
    try {
      const path = filePath?.replace("documents/", "");
      await handleDownload(path!, `HYL_${orderId}_${filePrefix}`);
    } finally {
      setProcessing(null);
    }
  };
  //─────────────────────────────────────────────────────────────────────────────────────────
  const handleSend = async () => {
    setProcessing("sending");

    try {
      const payload = {
        action: send_action,
        data: { order_id: orderId },
      };

      const result = await invokeFunction(payload);
    } finally {
      setProcessing(null);
    }
  };
  //─────────────────────────────────────────────────────────────────────────────────────────

  // State 1 — file not yet generated
  if (!filePath)
    return (
      <button
        className="btn text-white fw-medium w-100 p-2 d-flex align-items-center justify-content-center gap-2"
        style={{
          backgroundColor:
            processing === "regenerating" ? "#6c757d" : "#1a3a5c",
          fontSize: 14,
        }}
        onClick={handleGenerate}
        disabled={!!processing}
      >
        <i
          className={`bi ${processing === "regenerating" ? "bi-hourglass-split" : "bi-arrow-clockwise"}`}
        />
        {processing === "regenerating" ? "Generating..." : `Generate ${label}`}
      </button>
    );

  // State 2 — file exists, show download card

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
          disabled={!!processing}
        >
          <i className="bi bi-download" />
          {processing === "downloading" ? "Downloading..." : "Download"}
        </button>
        <button
          className="btn btn-sm flex-fill d-flex align-items-center justify-content-center gap-2"
          style={{ fontSize: 12, border: "0.5px solid #dee2e6" }}
          onClick={handleGenerate}
          disabled={!!processing}
        >
          <i
            className={`bi ${processing === "regenerating" ? "bi-hourglass-split" : "bi-arrow-clockwise"}`}
          />
          {processing === "regenerating" ? "Regenerating..." : "Regenerate"}
        </button>
        <button
          className="btn btn-sm flex-fill d-flex align-items-center justify-content-center gap-2"
          style={{ fontSize: 12, border: "0.5px solid #dee2e6" }}
          onClick={handleSend}
          disabled={!!processing}
        >
          <i
            className={`bi ${processing === "sending" ? "bi-hourglass-split" : "bi-send"}`}
            style={
              processing !== "sending"
                ? { transform: "rotate(42deg)", display: "inline-block" }
                : undefined
            }
          />
          {processing === "sending" ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
}
