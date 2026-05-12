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
export const validateAddress = (data: {
  address: any;
  contact: string;
  phone: string;
}) => {
  const fields = ["street", "city", "state", "zip"] as const;

  const missing =
    fields.find((f) => !data.address?.[f]) ||
    (!data.contact && "contact") ||
    (!data.phone && "phone");

  return missing ? `Please fill in the ${missing}.` : null;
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
//────────── Pick Address────────────────────────

export const getAddress = (form: any, prefix: "origin" | "destination") => ({
  address: form[prefix],
  contact: form[`${prefix}_contact`],
  phone: form[`${prefix}_phone`],
});
