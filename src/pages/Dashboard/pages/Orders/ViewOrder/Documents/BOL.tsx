import { useState } from "react";
import { useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { useOrderById, updateCache } from "../../../../Context";
import {
  invokeFunction,
  handleDownload,
} from "../../../../../../Helpers/utils";

export default function BOL() {
  const { orderid } = useParams();
  const { order } = useOrderById(orderid!);
  const queryClient = useQueryClient();
  const [isGenerating, setIsGenerating] = useState(false);

  if (!order) return null;
  if (!order.bol_file_path && order.status !== "shipper_signed") return null;

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const result = await invokeFunction({
        action: "generate_bol",
        data: { order_id: order.id },
      });
      updateCache(queryClient, ["orders"], result);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadFile = async () => {
    const path = order.bol_file_path?.replace("documents/", "");
    await handleDownload(path, `HYL_${order.id}_BOL`);
  };

  if (!order.bol_file_path)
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
        {isGenerating ? "Generating..." : "Generate BOL"}
      </button>
    );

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
          Bill of Lading
        </div>
        <div className="text-muted" style={{ fontSize: 11 }}>
          BOL Document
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
