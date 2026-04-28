import { useNavigate, useParams } from "react-router-dom";
import { useCarrierByUsdot } from "../../../../Context";
import { DataState } from "../../../../components/LoadState";

import {
  CoiBadge,
  AgreementBadge,
  getInitials,
  CarrierStatusBadge,
  W9Badge,
} from "../../Helpers";
import ActionButtons from "./ActionButtons";

//── Main Component ────────────────────────────────────────────────────────────────────────────────────
export default function ViewHeader() {
  const navigate = useNavigate();
  const { usdot } = useParams();
  const { carrier, isLoading } = useCarrierByUsdot(usdot!);

  //── Handles no carrier and loading ────────────────────────────────────────────────────────────
  if (isLoading || !carrier) {
    return <DataState isLoading={isLoading} data={carrier} title="Carrier" />;
  }

  return (
    <>
      <button
        className="btn btn-sm btn-outline-secondary mb-3 d-flex align-items-center gap-1"
        style={{ fontSize: "13px" }}
        onClick={() => navigate("/dashboard/carriers")}
      >
        <i className="bi bi-arrow-left" /> Back to Carriers
      </button>

      <div
        className="card border shadow-sm mb-3"
        style={{ borderRadius: "12px" }}
      >
        <div className="card-body p-4 ">
          <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
            {/* Avatar + name */}
            <div className="d-flex align-items-center gap-3">
              <div
                className="d-flex align-items-center justify-content-center rounded-circle text-white fw-bold"
                style={{
                  width: "52px",
                  height: "52px",
                  fontSize: "18px",
                  backgroundColor: "#1a3a5c",
                  flexShrink: 0,
                }}
              >
                {getInitials(carrier.carrier_name)}
              </div>
              <div>
                <div className="d-flex align-items-center gap-2 mb-1">
                  <h5 className="fw-semibold mb-0" style={{ color: "#1a3a5c" }}>
                    {carrier.carrier_name}
                  </h5>
                </div>
                <div className="text-muted" style={{ fontSize: "13px" }}>
                  <strong>MC:</strong> #{carrier.mc_number} ·{" "}
                  <strong>DOT:</strong> #{carrier.usdot}
                </div>
              </div>
            </div>
            <CarrierStatusBadge status={carrier.status} />

            {/* Actions */}
            <ActionButtons />
          </div>
          {/* Compliance strip */}
          <div
            className="d-flex flex-wrap gap-2 mt-3 pt-3"
            style={{ borderTop: "0.5px solid #dee2e6" }}
          >
            <W9Badge carrier={carrier} />
            <CoiBadge carrier={carrier} />
            <AgreementBadge carrier={carrier} />
          </div>
        </div>
      </div>
    </>
  );
}
