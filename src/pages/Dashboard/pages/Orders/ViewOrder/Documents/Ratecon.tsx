import { useState } from "react";
import { useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { useOrderById } from "../../../../../../Helpers/Orders";
import { updateCache } from "../../../../../../Helpers/Cache";
import {
  invokeFunction,
  handleDownload,
} from "../../../../../../Helpers/utils";

export default function RateCon() {
  const { orderid } = useParams();
  const { order } = useOrderById(orderid!);
  const queryClient = useQueryClient();
  const [isSending, setIsSending] = useState(false);

  const HIDDEN = ["new"];

  if (!order || HIDDEN.includes(order.status)) return null;

  const handleSend = async () => {
    setIsSending(true);
    try {
      const result = await invokeFunction({
        action: "send_agreement",
        data: { agreement_type: "ratecon_agreement", order_id: order.id },
      });
      updateCache(queryClient, ["orders"], result);
    } finally {
      await new Promise((r) => setTimeout(r, 2000));
      setIsSending(false);
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    }
  };
  // ── Handle download  ──────────────────────────────────────────────────────
  const DownloadFile = async () => {
    const ratecon = order.order_agreements?.find(
      (a: any) => a.agreement_type === "ratecon",
    );
    const rateconPath = ratecon?.file_path?.replace("documents/", "");
    const filename = `HYL_${order.id}_ratecon`;

    await handleDownload(rateconPath, filename);
  };

  // ── State 1: Send ──────────────────────────────────────────────────────
  if (order.status === "carrier_assigned")
    return (
      <>
        <button
          className="btn text-white fw-medium w-100 p-2 d-flex align-items-center justify-content-center gap-2"
          style={{
            backgroundColor: isSending ? "#6c757d" : "#1a3a5c",
            fontSize: 14,
          }}
          onClick={handleSend}
          disabled={isSending}
        >
          <i className={`bi ${isSending ? "bi-hourglass-split" : "bi-send"}`} />
          {isSending ? "Processing..." : "Send Rate Con"}
        </button>
        <hr />
      </>
    );

  // ── State 2: Awaiting ──────────────────────────────────────────────────
  if (order.status === "ratecon_sent")
    return (
      <>
        <div
          className="d-flex align-items-center gap-2 text-muted"
          style={{ fontSize: 13 }}
        >
          <i className="bi bi-clock text-warning" /> Ratecon sent — awaiting
          signature
        </div>
        <hr />
      </>
    );

  // ── State 3: Download ──────────────────────────────────────────────────
  return (
    <>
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
          style={{ width: 34, height: 34, backgroundColor: "#fef3c7" }}
        >
          <i
            className="bi bi-file-earmark-check"
            style={{ color: "#92400e", fontSize: 15 }}
          />
        </div>
        <div className="flex-grow-1">
          <div className="fw-medium" style={{ fontSize: 13, color: "#1a3a5c" }}>
            Rate Con PDF
          </div>
          <div className="text-muted" style={{ fontSize: 11 }}>
            Carrier confirmation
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
          onClick={DownloadFile}
        >
          <i className="bi bi-download me-1" /> Download
        </span>
      </div>
      <hr />
    </>
  );
}
