import { useState } from "react";
import { useParams } from "react-router-dom";
import { useOrderById } from "../../../../../../Helpers/Orders";
import { handleDownload, useAction } from "../../../../../../Helpers/utils";
import AddShipperSpecialTerms from "./shipperSpecialTermsModal";

export default function ShipperAgreement() {
  const { orderid } = useParams();
  const { order } = useOrderById(orderid!);

  const { handleAction, loadingAction } = useAction(["orders"]);
  const isSending = loadingAction === "send";

  const [showModal, setShowModal] = useState(false);
  const [specialInstructions, setSpecialInstructions] = useState("");

  if (!order) return null;

  const handleSend = async () => {
    await handleAction(
      "send_agreement",
      {
        agreement_type: "shipper_agreement",
        order_id: order.id,
        special_terms: specialInstructions || null,
      },
      "send",
    );
    setShowModal(false);
  };

  const DownloadFile = async () => {
    await handleDownload(
      order.shipper_agreement.file_path,
      order.shipper_agreement.file_name,
    );
  };

  const cardStyle: React.CSSProperties = {
    background: "#fff",
    border: "0.5px solid #dee2e6",
    borderRadius: 10,
    padding: "14px 16px",
  };

  const iconWrapStyle = (bg: string): React.CSSProperties => ({
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: bg,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  });

  const actionBtnStyle: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 5,
    fontSize: 12,
    fontWeight: 500,
    cursor: "pointer",
    padding: "5px 12px",
    borderRadius: 7,
    border: "0.5px solid #dee2e6",
    background: "#f8f9fa",
    color: "#1a3a5c",
  };

  const modal = showModal && (
    <AddShipperSpecialTerms
      onClose={() => setShowModal(false)}
      shipperSpecialTerms={specialInstructions}
      setShipperSpecialTerms={setSpecialInstructions}
      onSend={handleSend}
    />
  );

  // ── State 1: Not sent ──────────────────────────────────────────────────
  if (!order.shipper_agreement) {
    return (
      <>
        {modal}
        <div style={cardStyle}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 14,
            }}
          >
            <div style={iconWrapStyle("#ede9fe")}>
              <i
                className="bi bi-file-earmark-text"
                style={{ color: "#5b21b6", fontSize: 16 }}
              />
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: "#1a3a5c" }}>
                Shipper agreement
              </div>
              <div style={{ fontSize: 11, color: "#6c757d" }}>Not yet sent</div>
            </div>
          </div>
          <button
            className="btn text-white fw-medium w-100 p-2 d-flex align-items-center justify-content-center gap-2"
            style={{
              backgroundColor: isSending ? "#6c757d" : "#1a3a5c",
              fontSize: 14,
              borderRadius: 8,
            }}
            onClick={() => setShowModal(true)}
            disabled={isSending}
          >
            <i
              className={`bi ${isSending ? "bi-hourglass-split" : "bi-send"}`}
            />
            {isSending ? "Processing..." : "Send shipper agreement"}
          </button>
        </div>
      </>
    );
  }

  // ── State 2: Awaiting signature ────────────────────────────────────────
  if (!order.shipper_agreement.signed_at) {
    return (
      <>
        {modal}
        <div style={cardStyle}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 14,
            }}
          >
            <div style={iconWrapStyle("#fef9c3")}>
              <i
                className="bi bi-clock"
                style={{ color: "#a16207", fontSize: 16 }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: "#1a3a5c" }}>
                Shipper agreement
              </div>
              <div style={{ fontSize: 11, color: "#6c757d" }}>
                Sent — awaiting signature
              </div>
            </div>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                fontSize: 12,
                fontWeight: 500,
                padding: "3px 10px",
                borderRadius: 7,
                background: "#fef9c3",
                color: "#92400e",
              }}
            >
              <i className="bi bi-clock" style={{ fontSize: 11 }} /> Pending
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button style={actionBtnStyle} onClick={() => setShowModal(true)}>
              <i className="bi bi-send" style={{ fontSize: 12 }} />{" "}
              {isSending ? "Processing..." : "Resend"}
            </button>
          </div>
        </div>
      </>
    );
  }

  // ── State 3: Signed ────────────────────────────────────────────────────
  const signedDate = new Date(
    order.shipper_agreement.signed_at,
  ).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <>
      {modal}
      <div style={cardStyle}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 14,
          }}
        >
          <div style={iconWrapStyle("#dcfce7")}>
            <i
              className="bi bi-file-earmark-check"
              style={{ color: "#15803d", fontSize: 16 }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: "#1a3a5c" }}>
              Shipper agreement
            </div>
            <div style={{ fontSize: 11, color: "#6c757d" }}>
              Signed · {signedDate}
            </div>
          </div>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              fontSize: 12,
              fontWeight: 500,
              padding: "3px 10px",
              borderRadius: 7,
              background: "#dcfce7",
              color: "#166534",
            }}
          >
            <i className="bi bi-check" style={{ fontSize: 13 }} /> Signed
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
          <button style={actionBtnStyle} onClick={DownloadFile}>
            <i className="bi bi-download" style={{ fontSize: 12 }} /> Download
          </button>
          <button style={actionBtnStyle} onClick={() => setShowModal(true)}>
            <i className="bi bi-send" style={{ fontSize: 12 }} /> Resend
          </button>
        </div>
      </div>
    </>
  );
}
