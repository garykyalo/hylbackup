import { FormFieldType, ITEM_FIELDS } from "./AddOrder/FormField";

// ─────────── Order Status Badge───────────────────────────────────
const map: Record<string, { bg: string; color: string; label: string }> = {
  new: { bg: "#f3f4f6", color: "#374151", label: "New" },
  carrier_assigned: {
    bg: "#ffedd5",
    color: "#9a3412",
    label: "Carrier Assigned",
  },
  ratecon_sent: { bg: "#fef3c7", color: "#92400e", label: "Ratecon Sent" },
  ratecon_signed: { bg: "#fef9c3", color: "#854d0e", label: "Ratecon Signed" },
  shipper_sent: { bg: "#ede9fe", color: "#5b21b6", label: "Shipper Sent" },
  shipper_signed: { bg: "#dbeafe", color: "#1e40af", label: "Shipper Signed" },
  confirmed: { bg: "#d1fae5", color: "#065f46", label: "Confirmed" },
  in_transit: { bg: "#e0f2fe", color: "#0369a1", label: "In Transit" },
  delivered: { bg: "#d1fae5", color: "#065f46", label: "Delivered" },
  cancelled: { bg: "#fee2e2", color: "#991b1b", label: "Cancelled" },
};
export const OrderStatusBadge = (status: string) => {
  const s = map[status] ?? { bg: "#f3f4f6", color: "#374151", label: status };
  return (
    <span
      className="badge fw-medium"
      style={{
        backgroundColor: s.bg,
        color: s.color,
        fontSize: "12px",
        padding: "4px 10px",
        borderRadius: "20px",
      }}
    >
      {s.label}
    </span>
  );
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
