import { useState } from "react";
import { SectionCard } from "../../../components/UIElements";

type Carrier = {
  carrier_name: string;
  usdot: string;
  mc_number: string;
};

export default function RejectCarrierModal({
  carrier,
  onClose,
  onConfirm,
}: {
  carrier: Carrier;
  onClose: () => void;
  onConfirm: (payload: { blacklist: boolean; reason: string }) => Promise<void>;
}) {
  const [blacklist, setBlacklist] = useState(false);
  const [reason, setReason] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleConfirm = async () => {
    setIsSubmitting(true);
    try {
      await onConfirm({ blacklist, reason });
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  const actionLabel = isSubmitting
    ? "Processing..."
    : blacklist
      ? "Reject & Blacklist"
      : "Reject Carrier";

  const actionColor = blacklist ? "#dc3545" : "#6c757d";

  return (
    <div className="overlay">
      <div
        className="modal-box bg-white p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <SectionCard
          title="Reject Carrier"
          className="mb-0 border-0 shadow-none"
        >
          {/* Carrier summary */}
          <div
            className="rounded p-3 mb-3 d-flex gap-4"
            style={{ backgroundColor: "#f8f9fa", fontSize: "13px" }}
          >
            <div>
              <div className="text-muted mb-1">Carrier</div>
              <div className="fw-semibold" style={{ color: "#1a3a5c" }}>
                {carrier.carrier_name}
              </div>
            </div>
            <div>
              <div className="text-muted mb-1">USDOT</div>
              <div className="fw-medium">{carrier.usdot || "—"}</div>
            </div>
            <div>
              <div className="text-muted mb-1">MC#</div>
              <div className="fw-medium">{carrier.mc_number || "—"}</div>
            </div>
          </div>

          {/* Reason field */}
          <div className="mb-3">
            <label
              className="form-label"
              style={{ fontSize: "13px", fontWeight: 500 }}
            >
              Reason <span className="text-muted fw-normal">(optional)</span>
            </label>
            <textarea
              className="form-control"
              rows={3}
              placeholder="Provide a reason for rejection..."
              style={{ fontSize: "13px", resize: "none" }}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </div>

          {/* Blacklist toggle */}
          <div
            className="form-check d-flex align-items-center gap-2 p-3 rounded mb-4"
            style={{
              backgroundColor: blacklist ? "#fff5f5" : "#f8f9fa",
              border: `1px solid ${blacklist ? "#f5c2c7" : "#dee2e6"}`,
              transition: "all 0.15s ease",
              cursor: "pointer",
            }}
            onClick={() => setBlacklist((v) => !v)}
          >
            <input
              className="form-check-input mt-0"
              type="checkbox"
              id="blacklistCheck"
              checked={blacklist}
              onChange={(e) => setBlacklist(e.target.checked)}
              onClick={(e) => e.stopPropagation()}
              style={{ cursor: "pointer" }}
            />
            <label
              className="form-check-label mb-0"
              htmlFor="blacklistCheck"
              style={{
                fontSize: "13px",
                fontWeight: 500,
                cursor: "pointer",
                color: blacklist ? "#dc3545" : "#495057",
              }}
            >
              Also blacklist this carrier
              <span
                className="d-block fw-normal mt-1"
                style={{ fontSize: "12px", color: "#6c757d" }}
              >
                Prevents assignment to any future loads. Only management can
                undo this.
              </span>
            </label>
          </div>

          {/* Actions */}
          <div className="d-flex justify-content-end gap-2">
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm"
              style={{ fontSize: "13px" }}
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-sm text-white fw-medium"
              style={{
                backgroundColor: actionColor,
                fontSize: "13px",
                transition: "background-color 0.15s ease",
              }}
              onClick={handleConfirm}
              disabled={isSubmitting}
            >
              {actionLabel}
            </button>
          </div>
        </SectionCard>
      </div>{" "}
    </div>
  );
}
