import { useState } from "react";
import ConfirmCarrierAssignment from "./ConfirmCarrierAssignment";
import { useCarriersContext } from "../../../../../../Helpers/Carriers";

const isEligible = (c: any) => {
  const isApproved = c.status === "approved";
  const hasW9 = !!c.w9;
  const hasValidCoi = !!c.coi && new Date(c.coi.expires_at) > new Date();
  const hasSigned =
    c.agreement?.status === "signed" &&
    new Date(c.agreement.expires_at) > new Date();
  return isApproved && hasW9 && hasValidCoi && hasSigned;
};

export default function AssignCarrierModal({
  onClose,
  onAssign,
  isAssigning,
}: {
  onClose: () => void;
  onAssign: (carrier: any) => void;
  isAssigning: any;
}) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<any>(null);
  const { data: carriers = [] } = useCarriersContext();
  console.log("carriers", carriers);

  const filtered = (carriers as any[])
    .filter(isEligible)
    .filter((c) =>
      c.carrier_name?.toLowerCase().includes(search.toLowerCase()),
    );

  console.log("filtered carriers", filtered);
  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
      style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1050 }}
      onClick={onClose}
    >
      <div
        className="bg-white p-4"
        style={{
          width: "520px",
          borderRadius: "16px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h6 className="fw-semibold mb-0" style={{ color: "#1a3a5c" }}>
            {selected ? "Confirm Carrier" : "Assign Carrier"}
          </h6>
          <button
            className="btn btn-sm btn-light"
            style={{ borderRadius: "8px" }}
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <hr className="mt-0 mb-3" />

        {!selected ? (
          <>
            <input
              className="form-control mb-3"
              placeholder="Search carrier..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ fontSize: "13px" }}
              autoFocus
            />
            <div style={{ maxHeight: "300px", overflowY: "auto" }}>
              {filtered.length === 0 ? (
                <p
                  className="text-muted text-center py-3"
                  style={{ fontSize: "13px" }}
                >
                  No eligible carriers found.
                </p>
              ) : (
                filtered.map((c) => (
                  <div
                    key={c.id}
                    className="d-flex justify-content-between align-items-center px-3 py-2 rounded"
                    style={{ cursor: "pointer", fontSize: "13px" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.backgroundColor = "#f8f9fa")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor = "transparent")
                    }
                    onClick={() => setSelected(c)}
                  >
                    <div className="fw-medium" style={{ color: "#1a3a5c" }}>
                      {c.carrier_name}
                    </div>
                    <div className="text-muted">MC #{c.mc_number}</div>
                  </div>
                ))
              )}
            </div>
          </>
        ) : (
          <ConfirmCarrierAssignment
            carrier={selected}
            onBack={() => setSelected(null)}
            onAssign={onAssign}
            isAssigning={isAssigning}
          />
        )}
      </div>
    </div>
  );
}
