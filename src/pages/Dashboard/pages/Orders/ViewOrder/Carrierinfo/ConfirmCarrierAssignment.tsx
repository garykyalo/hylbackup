// ConfirmCarrierAssignment.tsx
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useOrderById } from "../../../../../../Helpers/Orders";
import {
  PrimaryButton,
  SecondaryButton,
} from "../../../../components/UIElements";

const TRAILER_TYPES = [
  "Hotshot",
  "Flatbed",
  "Step Deck",
  "RGN",
  "Car Hauler",
  "Van",
];

export type CarrierAssignmentPayload = {
  id: string;
  carrier_id: string;
  eta_pickup: string;
  eta_delivery: string;
  trailer_type: string;
  ratecon_special_terms: string;
};

export default function ConfirmCarrierAssignment({
  carrier,
  onBack,
  onAssign,
  isAssigning,
}: {
  carrier: any;
  onBack: () => void;
  onAssign: (payload: CarrierAssignmentPayload) => void;
  isAssigning: boolean;
}) {
  const [etaPickup, setEtaPickup] = useState("");
  const [etaDelivery, setEtaDelivery] = useState("");
  const [trailerType, setTrailerType] = useState("");
  const [rateconSpecialTerms, setRateconSpecialTerms] = useState("");
  const { orderid } = useParams();
  const { order } = useOrderById(orderid!);

  const isReady = etaPickup && etaDelivery && trailerType;
  // ── handle assign  ────────────────────────────────────────────────
  const handleAssign = async () => {
    if (!isReady) return;
    const payload = {
      id: order.id,
      carrier_id: carrier.id,
      eta_pickup: etaPickup,
      eta_delivery: etaDelivery,
      trailer_type: trailerType,
      ratecon_special_terms: rateconSpecialTerms,
    };
    onAssign(payload);
  };

  return (
    <>
      {/* Carrier summary */}
      <div
        className="p-3 rounded mb-3"
        style={{ backgroundColor: "#f8f9fa", border: "0.5px solid #dee2e6" }}
      >
        <div
          className="fw-semibold mb-1"
          style={{ color: "#1a3a5c", fontSize: "15px" }}
        >
          {carrier.carrier_name}
        </div>
        <div className="text-muted mb-2" style={{ fontSize: "12px" }}>
          MC #{carrier.mc_number} · DOT #{carrier.usdot}
        </div>
        <div className="text-muted mb-1" style={{ fontSize: "13px" }}>
          <i className="bi bi-envelope me-2" />
          {carrier.email}
        </div>
        <div className="text-muted" style={{ fontSize: "13px" }}>
          <i className="bi bi-telephone me-2" />
          {carrier.phonenumber}
        </div>
      </div>

      {/* ETA fields */}
      <div className="row g-3 mb-3">
        <div className="col-6">
          <label className="form-label" style={{ fontSize: "12px" }}>
            ETA Pickup
          </label>
          <input
            type="date"
            className="form-control form-control-sm"
            min={new Date().toISOString().split("T")[0]}
            value={etaPickup}
            onChange={(e) => setEtaPickup(e.target.value)}
          />
        </div>
        <div className="col-6">
          <label className="form-label" style={{ fontSize: "12px" }}>
            ETA Delivery
          </label>
          <input
            type="date"
            className="form-control form-control-sm"
            min={new Date().toISOString().split("T")[0]}
            value={etaDelivery}
            onChange={(e) => setEtaDelivery(e.target.value)}
          />
        </div>
      </div>

      {/* Trailer type pills */}
      <div className="mb-3">
        <label className="form-label" style={{ fontSize: "12px" }}>
          Trailer Type
        </label>
        <div className="d-flex flex-wrap gap-2">
          {TRAILER_TYPES.map((type) => {
            const active = trailerType === type;
            return (
              <span
                key={type}
                onClick={() => setTrailerType(type)}
                style={{
                  fontSize: "12px",
                  padding: "5px 12px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  border: active ? "2px solid #1a3a5c" : "0.5px solid #dee2e6",
                  backgroundColor: active ? "#e8eef4" : "transparent",
                  color: active ? "#1a3a5c" : "#6c757d",
                  fontWeight: active ? 600 : 400,
                  transition: "all 0.15s ease",
                }}
              >
                {type}
              </span>
            );
          })}
        </div>
      </div>

      {/* RateCon special terms */}
      <div className="mb-4">
        <label className="form-label" style={{ fontSize: "12px" }}>
          Special Terms{" "}
        </label>
        <textarea
          className="form-control form-control-sm"
          rows={3}
          placeholder=""
          value={rateconSpecialTerms}
          onChange={(e) => setRateconSpecialTerms(e.target.value)}
          style={{ fontSize: "13px", resize: "vertical" }}
        />
      </div>

      {/* Actions */}
      <div className="d-flex gap-2 justify-content-end">
        <SecondaryButton label="Back" icon="bi-arrow-left" onClick={onBack} />
        <PrimaryButton
          label={isAssigning ? "Assigning..." : "Assign Carrier"}
          icon="bi-check-lg"
          onClick={handleAssign}
          disabled={!isReady || isAssigning}
        />
      </div>
    </>
  );
}
