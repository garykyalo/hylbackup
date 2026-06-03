import { useParams } from "react-router-dom";
import { useCarrierByUsdot } from "../../../../../Helpers/Carriers";
import { DataState } from "../../../components/LoadState";
import { SectionCard } from "../../../components/UIElements";
import { InlineEditActions } from "../../../components/EditButtons";
import { useState } from "react";
import { useAction } from "../../../../../Helpers/utils";

export default function CarrierProfile({}) {
  // ─────────────────────────────────────────────────────────────────────
  const { usdot } = useParams();
  const { carrier, isLoading } = useCarrierByUsdot(usdot!);
  const [showAgreementPrompt, setShowAgreementPrompt] = useState(false);

  const [editingSection, setEditingSection] = useState<
    "company" | "address" | null
  >(null);

  const [error, setError] = useState("");

  const [form, setForm] = useState<Record<string, any>>({});

  const { handleAction, loadingAction } = useAction(["carriers"]);
  const isSaving = loadingAction === "saving";
  // ─────────────────────────────────────────────────────────────────────

  if (isLoading || !carrier) {
    return (
      <DataState isLoading={isLoading} data={carrier} title="Carrier Profile" />
    );
  }

  // ── Field configs ────────────────────────────────────────────────────────
  const companyFields = [
    { label: "Company Name", key: "carrier_name", value: carrier.carrier_name },
    { label: "MC Number", key: "mc_number", value: carrier.mc_number },
    { label: "USDOT", key: "usdot", value: carrier.usdot },
    { label: "Email", key: "email", value: carrier.email },
    { label: "Phone", key: "phonenumber", value: carrier.phonenumber },
  ];

  const addressFields = [
    { label: "Street", key: "street", value: carrier.address?.street },
    { label: "City", key: "city", value: carrier.address?.city },
    { label: "State", key: "state", value: carrier.address?.state },
    { label: "ZIP", key: "zip", value: carrier.address?.zip },
    {
      label: "Country",
      key: "country",
      value: carrier.address?.country ?? "US",
    },
  ];

  // ── Handlers ─────────────────────────────────────────────────────────────
  const startEditing = (
    section: "company" | "address",
    fields: typeof companyFields,
  ) => {
    setForm(Object.fromEntries(fields.map((f) => [f.key, f.value])));
    setEditingSection(section);
  };

  const handleSave = async (fields: Record<string, any>) => {
    const action =
      editingSection === "address" ? "edit_carrier_address" : "edit_carrier";
    try {
      await handleAction(action, { id: carrier.id, ...fields }, "saving");
      setEditingSection(null);
      setError("");
      setShowAgreementPrompt(true);
    } catch (err: any) {
      if (err.message === "INVALID_ADDRESS") {
        setError(
          "The address you entered could not be verified. Please check and try again.",
        );
      }
    }
  };
  console.log("show", showAgreementPrompt);
  // ── Render helper ─────────────────────────────────────────────────────────
  const handleSend = async () => {
    await handleAction(
      "send_agreement",
      { agreement_type: "carrier_agreement", carrier_id: carrier.id },
      "send",
    );
    setShowAgreementPrompt(false);
  };

  // ── Render helper ─────────────────────────────────────────────────────────
  const renderFields = (
    fields: typeof companyFields,
    section: "company" | "address",
  ) =>
    fields.map((f) => (
      <div
        key={f.key}
        className="d-flex justify-content-between align-items-center py-2"
        style={{ borderBottom: "0.5px solid #f0f0f0" }}
      >
        <span className="text-muted" style={{ fontSize: "13px" }}>
          {f.label}
        </span>
        {editingSection === section ? (
          <input
            className="form-control form-control-sm text-end"
            style={{ width: "55%", fontSize: "13px" }}
            value={form[f.key] ?? ""}
            onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
          />
        ) : (
          <span
            className="fw-medium"
            style={{ fontSize: "13px", color: "#1a3a5c" }}
          >
            {f.value ?? "—"}
          </span>
        )}
      </div>
    ));

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div className="row g-3">
      <div className="col-12">
        {showAgreementPrompt && (
          <div
            className="d-flex align-items-center justify-content-between px-3 py-2 rounded"
            style={{ background: "#fff8e1", border: "0.5px solid #f5c842" }}
          >
            <span style={{ fontSize: "13px", color: "#7a5c00" }}>
              Carrier details have been updated. Would you like to send a new
              carrier agreement?
            </span>
            <div className="d-flex gap-2">
              <button
                className="btn btn-sm btn-warning"
                onClick={handleSend}
                disabled={loadingAction === "send"}
              >
                {loadingAction === "send" ? "Sending..." : "Yes, send"}
              </button>
              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={() => setShowAgreementPrompt(false)}
              >
                Not now
              </button>
            </div>
          </div>
        )}
      </div>
      {/* Company Info */}
      <div className="col-12 col-lg-6">
        <SectionCard
          title="Company Info"
          actions={
            <InlineEditActions
              isEditing={editingSection === "company"}
              onClick={() =>
                editingSection === "company"
                  ? setEditingSection(null)
                  : startEditing("company", companyFields)
              }
              onSave={() => handleSave(form)}
              isLoading={isSaving}
            />
          }
        >
          {renderFields(companyFields, "company")}
        </SectionCard>
      </div>
      {/* Address */}
      <div className="col-12 col-lg-6">
        <SectionCard
          title="Address"
          actions={
            <InlineEditActions
              isEditing={editingSection === "address"}
              onClick={() =>
                editingSection === "address"
                  ? (setEditingSection(null), setError(""))
                  : startEditing("address", addressFields)
              }
              onSave={() => handleSave(form)}
              isLoading={isSaving}
            />
          }
        >
          {error && (
            <p
              style={{
                fontSize: "12px",
                color: "var(--bs-danger)",
                margin: "10px 10px 8px 10px",
              }}
            >
              {error}
            </p>
          )}
          {renderFields(addressFields, "address")}
        </SectionCard>
      </div>
    </div>
  );
}
