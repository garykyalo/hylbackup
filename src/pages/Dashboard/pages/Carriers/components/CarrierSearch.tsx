import { useState } from "react";
import { FormRow } from "../../../components/UIElements";
import { useCarriersContext } from "../../../../../Helpers/Carriers";
import { DataState } from "../../../components/LoadState";
import { invokeFunction } from "../../../../../Helpers/utils";

export default function SearchCarriers({
  onFound,
  setFormData,
}: {
  onFound: () => void;
  setFormData: (data: any) => void;
}) {
  const { data: carriers = [], isLoading } = useCarriersContext();
  const [usdot, setUsdot] = useState("");
  const [searching, setSearching] = useState(false);
  const [message, setMessage] = useState<any>(null);
  if (isLoading || !carriers)
    return <DataState isLoading={true} data={carriers} title="Carriers" />;

  // Filter existing carriers as user types
  const filtered = usdot
    ? (carriers as any[]).filter((c) => c.usdot?.includes(usdot))
    : [];

  const exactMatch = (carriers as any[]).some((c) => c.usdot === usdot);

  const handleSearchCarrier = async () => {
    setSearching(true);
    setMessage(null);
    try {
      // ────────────────────────────────────
      const res = await invokeFunction({
        action: "carrier_search",
        data: { usdot: usdot },
      });

      // ────────────────────────────────────
      const carrierData = JSON.parse(res.json);
      if (!carrierData.USDOT) {
        return setMessage({
          type: "error",
          text: "Carrier not found. Please enter manually.",
        });
      }
      setFormData({
        carrier_name: carrierData["Legal Name"] || "",
        mc_number: carrierData.MC === "N" ? "" : carrierData.MC || "",
        usdot: carrierData.USDOT || "",
        street: carrierData.street || "",
        city: carrierData.city || "",
        state: carrierData.state || "",
        zip: carrierData.zip || "",
        country: carrierData.country || "US",
      });

      onFound();
    } catch (err: any) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setSearching(false);
    }
  };

  return (
    <>
      <p className="text-muted small mb-3">
        Type in carrier's USDOT to search the directory or click on the button
        to create a carrier manually.
      </p>

      {message && (
        <div
          className={`alert ${message.type === "error" ? "alert-danger" : "alert-warning"} py-2 mb-3`}
          style={{ fontSize: "14px" }}
        >
          {message.text}
        </div>
      )}

      <FormRow label="Carrier Directory Lookup">
        <div className="position-relative">
          <input
            type="text"
            className="form-control"
            placeholder="Search USDOT"
            style={{ fontSize: "14px" }}
            value={usdot}
            onChange={(e) => {
              setUsdot(e.target.value);
              setMessage(null);
            }}
          />
          {/* Live filter dropdown */}
          {filtered.length > 0 && (
            <div
              className="border rounded shadow-sm position-absolute w-100 bg-white"
              style={{ zIndex: 10, top: "100%", fontSize: "13px" }}
            >
              {filtered.map((c: any) => (
                <div
                  key={c.id}
                  className="px-3 py-2"
                  style={{ cursor: "default" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#f8f9fa")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "transparent")
                  }
                >
                  <div className="fw-medium" style={{ color: "#1a3a5c" }}>
                    {c.carrier_name}
                  </div>
                  <div className="text-muted" style={{ fontSize: "12px" }}>
                    USDOT: {c.usdot} · MC: {c.mc_number}
                  </div>
                  <span
                    className="badge"
                    style={{
                      backgroundColor: "#fef3c7",
                      color: "#92400e",
                      fontSize: "11px",
                    }}
                  >
                    Already exists
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </FormRow>

      {/* Only show Search Carrier button when no exact match */}
      {usdot && !exactMatch && (
        <div className="d-flex justify-content-end mt-2">
          <button
            type="button"
            className="btn text-white fw-medium"
            style={{ backgroundColor: "#1a3a5c" }}
            disabled={searching}
            onClick={handleSearchCarrier}
          >
            {searching ? "Searching..." : "Search Carrier"}
          </button>
        </div>
      )}
    </>
  );
}
