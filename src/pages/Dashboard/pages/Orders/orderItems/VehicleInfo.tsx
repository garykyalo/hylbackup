import { SectionCard, FormRow } from "../../../components/UIElements";
import { DIMENSION_FIELDS, ITEM_FIELDS } from "../AddOrder/FormField";
import { SegmentedControl } from "../../../../../UIElements/SegmentCOntrol";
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
        <SegmentedControl
          options={[
            { label: "Yes", value: "yes" },
            { label: "No", value: "no" },
          ]}
          value={data.runs ? "yes" : "no"}
          onChange={(val) => onChange?.({ ...data, runs: val === "yes" })}
          semantic
        />
      </FormRow>
    </SectionCard>
  );
}
