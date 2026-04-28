import { useParams } from "react-router-dom";
import { useCarrierByUsdot } from "../../../Context";
import { DataState } from "../../../components/LoadState";
import { SectionCard } from "../../../components/UIElements";

// ──────── component ──────────────────────────────────────────────────────
export default function CarrierProfile({}) {
  const { usdot } = useParams();
  const { carrier, isLoading } = useCarrierByUsdot(usdot!);

  //── Handles no carrier and loading ──────────────────────────────────────
  if (isLoading || !carrier) {
    return (
      <DataState isLoading={isLoading} data={carrier} title="Carrier Profiel" />
    );
  }

  //────────────────────────────────────────────────────────────────────────
  const Companyinfo = [
    { label: "Company Name", value: carrier.carrier_name },
    { label: "MC Number", value: carrier.mc_number },
    { label: "USDOT", value: carrier.usdot },
    { label: "Email", value: carrier.email },
    { label: "Phone", value: carrier.phonenumber },
    { label: "Trailer Type", value: carrier.trailer_type ?? "—" },
  ];

  const Address = [
    { label: "Street", value: carrier.street },
    { label: "City", value: carrier.city },
    { label: "State", value: carrier.state },
    { label: "ZIP", value: carrier.zip },
    { label: "Country", value: carrier.country ?? "USA" },
  ];

  return (
    <>
      {/* ══ TAB: PROFILE & CONTACTS ══ */}
      <div className="row g-3">
        {/* Company Info */}
        <div className="col-12 col-lg-6">
          <SectionCard title="Company Info">
            {Companyinfo.map((f) => (
              <div
                key={f.label}
                className="d-flex justify-content-between py-2"
                style={{ borderBottom: "0.5px solid #f0f0f0" }}
              >
                <span className="text-muted" style={{ fontSize: "13px" }}>
                  {f.label}
                </span>
                <span
                  className="fw-medium"
                  style={{ fontSize: "13px", color: "#1a3a5c" }}
                >
                  {f.value}
                </span>
              </div>
            ))}
          </SectionCard>
        </div>

        {/* Address + Notes */}
        <div className="col-12 col-lg-6">
          <SectionCard title="Address" className="mb-3">
            {Address.map((f) => (
              <div
                key={f.label}
                className="d-flex justify-content-between py-2"
                style={{ borderBottom: "0.5px solid #f0f0f0" }}
              >
                <span className="text-muted" style={{ fontSize: "13px" }}>
                  {f.label}
                </span>
                <span
                  className="fw-medium"
                  style={{ fontSize: "13px", color: "#1a3a5c" }}
                >
                  {f.value ?? "—"}
                </span>
              </div>
            ))}
          </SectionCard>
        </div>
      </div>
    </>
  );
}
