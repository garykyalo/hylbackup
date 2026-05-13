import { useParams } from "react-router-dom";
import { useOrderById } from "../../../../../../Helpers/Orders";
import { handleDownload } from "../../../../../../Helpers/utils";
import { useAction } from "../../../../../../Helpers/utils";
export default function RateCon() {
  const { orderid } = useParams();
  const { order } = useOrderById(orderid!);
  const { handleAction, loadingAction } = useAction(["orders"]);
  const isSending = loadingAction === "send";
  const HIDDEN = ["new"];

  if (!order || HIDDEN.includes(order.status)) return null;

  const handleSend = async () => {
    await handleAction(
      "send_agreement",
      { agreement_type: "ratecon_agreement", order_id: order.id },
      "send",
    );
  };
  // ── Handle download  ──────────────────────────────────────────────────────
  const DownloadFile = async () => {
    await handleDownload(
      order.ratecon_agreement.file_path,
      order.ratecon_agreement.file_name,
    );
  };

  // ── State 1: Send ──────────────────────────────────────────────────────
  if (order.carrier && !order.ratecon_agreement)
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
  if (order.ratecon_agreement && !order.ratecon_agreement.signed_at)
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
