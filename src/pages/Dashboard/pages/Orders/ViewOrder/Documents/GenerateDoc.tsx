// GenerateDocumentButton.tsx
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  invokeFunction,
  handleDownload,
} from "../../../../../../Helpers/utils";
import { updateCache } from "../../../../Context";

interface Props {
  orderId: string;
  filePath?: string | null;
  action: "generate_bol" | "generate_invoice";
  label: string;
  filePrefix: string;
  subLabel?: string;
}

export default function GenerateDocumentButton({
  orderId,
  filePath,
  action,
  label,
  filePrefix,
  subLabel,
}: Props) {
  const queryClient = useQueryClient();
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const result = await invokeFunction({
        action,
        data: { order_id: orderId },
      });
      updateCache(queryClient, ["orders"], result);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadFile = async () => {
    const path = filePath?.replace("documents/", "");
    await handleDownload(path!, `HYL_${orderId}_${filePrefix}`);
  };

  // State 2 — file not yet generated
  if (!filePath)
    return (
      <button
        className="btn text-white fw-medium w-100 p-2 d-flex align-items-center justify-content-center gap-2"
        style={{
          backgroundColor: isGenerating ? "#6c757d" : "#1a3a5c",
          fontSize: 14,
        }}
        onClick={handleGenerate}
        disabled={isGenerating}
      >
        <i
          className={`bi ${isGenerating ? "bi-hourglass-split" : "bi-file-earmark-plus"}`}
        />
        {isGenerating ? "Generating..." : `Generate ${label}`}
      </button>
    );

  // State 3 — file exists, show download card
  return (
    <div
      className="d-flex align-items-center gap-3 p-3"
      style={{
        border: "0.5px solid #dee2e6",
        borderRadius: 10,
        backgroundColor: "#fff",
      }}
    >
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
        className="flex-shrink-0"
        style={{
          fontSize: 12,
          color: "#065f46",
          fontWeight: 500,
          cursor: "pointer",
        }}
        onClick={handleDownloadFile}
      >
        <i className="bi bi-download me-1" /> Download
      </span>
    </div>
  );
}
