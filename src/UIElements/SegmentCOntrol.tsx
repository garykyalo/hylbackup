export const SegmentedControl = ({
  options,
  value,
  onChange,
  semantic = false,
}: {
  options: { label: string; value: string }[];
  value: string;
  onChange: (val: string) => void;
  semantic?: boolean;
}) => (
  <div
    style={{
      display: "inline-flex",
      border: "0.5px solid #dee2e6",
      borderRadius: 999,
      overflow: "hidden",
    }}
  >
    {options.map(({ label, value: optVal }, i) => {
      const active = value === optVal;
      let activeBg = "#dbeafe";
      let activeColor = "#1e40af";
      if (semantic) {
        activeBg = optVal === "yes" ? "#198754" : "#dc3545";
        activeColor = "#fff";
      }
      return (
        <button
          key={optVal}
          type="button"
          onClick={() => onChange(optVal)}
          style={{
            fontSize: 13,
            fontWeight: 500,
            padding: "6px 20px",
            border: "none",
            borderLeft: i > 0 ? "0.5px solid #dee2e6" : "none",
            background: active ? activeBg : "#fff",
            color: active ? activeColor : "#6c757d",
            cursor: "pointer",
            transition: "background 0.12s, color 0.12s",
          }}
        >
          {label}
        </button>
      );
    })}
  </div>
);
