import { SectionCard } from "../../../components/UIElements";

const OPTIONS = [
  {
    value: "COD",
    icon: "bi-cash-coin",
    description: "COD TYpe of agreement",
  },
  {
    value: "COMPLEX",
    icon: "bi-file-earmark-text",
    description: "Complex Type of Agreement",
  },
];

export default function AgreementType({
  data,
  onChange,
}: {
  data: any;
  onChange?: (data: any) => void;
}) {
  return (
    <SectionCard title="Agreement Type">
      <p className="text-muted mb-3" style={{ fontSize: "13px" }}>
        This determines which agreements will be sent to the customer.
      </p>
      <div className="d-flex gap-3">
        {OPTIONS.map(({ value, icon, description }) => {
          const active = data.agreement_type === value;
          return (
            <div
              key={value}
              onClick={() => onChange?.({ ...data, agreement_type: value })}
              style={{
                flex: 1,
                border: `2px solid ${active ? "#1a3a5c" : "#dee2e6"}`,
                borderRadius: "10px",
                padding: "20px",
                cursor: "pointer",
                backgroundColor: active ? "#f0f4f8" : "#fff",
                transition: "all 0.15s ease",
              }}
            >
              <i
                className={`bi ${icon}`}
                style={{
                  fontSize: "24px",
                  color: active ? "#1a3a5c" : "#adb5bd",
                }}
              />
              <div
                className="fw-semibold mt-2"
                style={{
                  fontSize: "14px",
                  color: active ? "#1a3a5c" : "#495057",
                }}
              >
                {value}
              </div>
              <div className="text-muted mt-1" style={{ fontSize: "12px" }}>
                {description}
              </div>
              {active && (
                <div
                  className="mt-2"
                  style={{
                    fontSize: "12px",
                    color: "#1a3a5c",
                    fontWeight: 500,
                  }}
                >
                  <i className="bi bi-check-circle-fill me-1" />
                  Selected
                </div>
              )}
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}
