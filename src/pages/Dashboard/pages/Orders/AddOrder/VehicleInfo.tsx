import { SectionCard, FormRow } from "../../../components/UIElements";
import { DIMENSION_FIELDS, ITEM_FIELDS } from "./FormField";

export default function VehicleInfo({
  data,
  onChange,
}: {
  data: any;
  onChange?: (data: any) => void;
}) {
  const field = (key: string) => ({
    value: data[key] ?? "",
    onChange: (e: any) => onChange?.({ ...data, [key]: e.target.value }),
  });

  const weightDisplay = data.weight
    ? Number(data.weight.toString().replace(/,/g, "")).toLocaleString()
    : "";

  return (
    <SectionCard title="Vehicle Details">
      {/* ── Standard text fields ───────────────────────────────────── */}
      {ITEM_FIELDS.map(({ key, label, placeholder, col, required }) => (
        <FormRow key={key} label={label} col={col}>
          <input
            className="form-control"
            placeholder={placeholder}
            required={required}
            {...field(key)}
          />
        </FormRow>
      ))}

      {/* ── Weight (comma-formatted + lbs) ────────────────────────── */}
      <FormRow label="Weight *" col="col-md-4">
        <div className="input-group">
          <input
            className="form-control"
            placeholder="e.g. 28,000"
            value={weightDisplay}
            onChange={(e) => {
              const raw = e.target.value.replace(/,/g, "");
              if (/^\d*$/.test(raw)) onChange?.({ ...data, weight: raw });
            }}
          />
          <span className="input-group-text">lbs</span>
        </div>
      </FormRow>

      {/* ── Dimensions (ft + in pairs) ─────────────────────────────── */}
      {DIMENSION_FIELDS.map(({ prefix, label }) => {
        const total = parseInt(data[prefix]) || 0;
        const ft = Math.floor(total / 12);
        const inches = total % 12;

        const handleChange = (unit: "ft" | "in", value: string) => {
          const newFt = unit === "ft" ? parseInt(value) || 0 : ft;
          const newIn = unit === "in" ? parseInt(value) || 0 : inches;
          onChange?.({ ...data, [prefix]: newFt * 12 + newIn });
        };

        return (
          <FormRow key={prefix} label={label} col="col-md-6">
            <div className="d-flex gap-2">
              <div className="input-group">
                <input
                  className="form-control"
                  placeholder="0"
                  value={ft || ""}
                  onChange={(e) => handleChange("ft", e.target.value)}
                />
                <span className="input-group-text">ft</span>
              </div>
              <div className="input-group">
                <input
                  className="form-control"
                  placeholder="0"
                  value={inches || ""}
                  onChange={(e) => handleChange("in", e.target.value)}
                />
                <span className="input-group-text">in</span>
              </div>
            </div>
          </FormRow>
        );
      })}

      {/* ── Vehicle  RUns  ───────────────────────────────────── */}

      <FormRow label="Does Vehicle Run">
        <div
          className="d-flex gap-0"
          style={{
            border: "1px solid #dee2e6",
            borderRadius: "8px",
            overflow: "hidden",
            width: "fit-content",
          }}
        >
          {[
            { label: "Yes", value: true },
            { label: "No", value: false },
          ].map(({ label, value }) => {
            const active = (data.runs ?? true) === value;
            const activeColor = value ? "#198754" : "#dc3545";
            return (
              <button
                key={label}
                type="button"
                className="btn btn-sm px-4"
                style={{
                  fontSize: "13px",
                  fontWeight: 500,
                  borderRadius: 0,
                  border: "none",
                  backgroundColor: active ? activeColor : "#fff",
                  color: active ? "#fff" : "#495057",
                  transition: "all 0.15s ease",
                }}
                onClick={() => onChange?.({ ...data, runs: value })}
              >
                {label}
              </button>
            );
          })}
        </div>
      </FormRow>
    </SectionCard>
  );
}
