import { FormFieldType, ITEM_FIELDS } from "./AddOrder/FormField";
import { StatusColor, Badge } from "../../../../UIElements/Badge";
// ─────────── Calculate  tarrif display───────────────────────────────────────
export const fmt = (n?: number | null) =>
  n == null || isNaN(n) || n === 0
    ? "—"
    : "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2 });

// ─────────── Order Status Badge───────────────────────────────────
const orderStatusMap: Record<string, { color: StatusColor; label: string }> = {
  new: { color: "gray", label: "New" },
  carrier_assigned: { color: "orange", label: "Carrier Assigned" },
  ratecon_sent: { color: "warning", label: "Ratecon Sent" },
  ratecon_signed: { color: "yellow", label: "Ratecon Signed" },
  shipper_sent: { color: "purple", label: "Shipper Sent" },
  shipper_signed: { color: "neutral", label: "Shipper Signed" },
};

export const OrderStatusBadge = ({ status }: { status: string }) => {
  const s = orderStatusMap[status] ?? {
    color: "gray" as StatusColor,
    label: status,
  };
  return <Badge label={s.label} color={s.color} />;
};
// ─────────── validate address───────────────────────────────────
export const validateAddress = (
  prefix: "origin" | "destination",
  data: any,
) => {
  const keys = ["address", "city", "state", "zip", "contact", "phone"] as const;
  const first = keys.find(
    (k) => !data[`${prefix}_${k}` as keyof FormFieldType],
  );
  return first ? `Please fill in the ${prefix} ${first}.` : null;
};

export const validateVehicleInfo = (data: any) => {
  const first = ITEM_FIELDS.find((f) => f.required && !data[f.key]);
  if (first) return `Please fill in the ${first.label.replace(" *", "")}.`;
  if (!data.weight) return "Please fill in the Weight.";
  return null;
};

// ─────────── reusable info field───────────────────────────────────
export const InfoField = ({
  label,
  value,
  bold = false,
}: {
  label: string;
  value: string;
  bold?: boolean;
}) => (
  <div>
    <div
      className="text-muted"
      style={{ fontSize: "11px", marginBottom: "2px" }}
    >
      {label}
    </div>
    <div
      className={bold ? "fw-semibold" : "fw-medium"}
      style={{ fontSize: bold ? "15px" : "14px", color: "#1a3a5c" }}
    >
      {value ?? "—"}
    </div>
  </div>
);

//────── reusable edit buttons  ─────────────────────────────────────────
const actionStyle = (color: string): React.CSSProperties => ({
  fontSize: 12,
  color,
  cursor: "pointer",
  fontWeight: 500,
});

export const EditAction = ({ onClick }: { onClick: () => void }) => (
  <span onClick={onClick} style={actionStyle("#1a3a5c")}>
    <i className="bi bi-pencil me-1" />
    Edit
  </span>
);

export const InlineEditActions = ({
  isEditing,
  onClick,
  onSave,
  isLoading,
}: {
  isEditing: boolean;
  onClick: () => void;
  onSave: () => void;
  isLoading: boolean;
}) =>
  isEditing ? (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <span
        onClick={!isLoading ? onSave : undefined}
        style={{
          ...actionStyle(isLoading ? "#adb5bd" : "#198754"),
          pointerEvents: isLoading ? "none" : "auto",
          cursor: isLoading ? "not-allowed" : "pointer",
        }}
      >
        <i
          className={`bi ${isLoading ? "bi-hourglass-split" : "bi-check-lg"} me-1`}
        />
        {isLoading ? "Saving..." : "Save changes"}
      </span>
      <span onClick={onClick} style={actionStyle("#dc3545")}>
        <i className="bi bi-x-lg me-1" />
        Cancel
      </span>
    </div>
  ) : (
    <EditAction onClick={onClick} />
  );
