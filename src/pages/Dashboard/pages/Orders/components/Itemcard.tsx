import { SecondaryButton } from "../../../components/UIElements";
import { FormFieldType } from "../AddOrder/FormField";

type OrderItemCardProps = {
  item: FormFieldType["order_items"][number];
  index: number;
  onEdit?: () => void;
  onRemove?: () => void;
};

export default function OrderItemCard({
  item,
  index,
  onEdit,
  onRemove,
}: OrderItemCardProps) {
  const toFtIn = (inches: string) => {
    const n = parseFloat(inches);
    if (!n || isNaN(n)) return "---";
    const ft = Math.floor(n / 12);
    const i = Math.round(n % 12);
    return ft > 0 ? `${ft}' ${i}''` : `${i}''`;
  };
  const dims = [
    { label: "Length", val: item.length },
    { label: "Width", val: item.width },
    { label: "Height", val: item.height },
  ];

  const locations = [
    {
      label: "Origin",
      address: item.origin_address,
      city: item.origin_city,
      state: item.origin_state,
      zip: item.origin_zip,
      contact: item.origin_contact,
      phone: item.origin_phone,
      border: true,
    },
    {
      label: "Destination",
      address: item.destination_address,
      city: item.destination_city,
      state: item.destination_state,
      zip: item.destination_zip,
      contact: item.destination_contact,
      phone: item.destination_phone,
      border: false,
    },
  ];

  return (
    <div
      className="card border shadow-sm mb-3"
      style={{ borderRadius: "12px", overflow: "hidden" }}
    >
      {/* ── Header ── */}
      <div
        className="d-flex align-items-center justify-content-between px-4 py-2"
        style={{
          backgroundColor: "#f8f9fa",
          borderBottom: "0.5px solid #dee2e6",
        }}
      >
        <div className="d-flex align-items-center gap-2">
          <span style={{ fontSize: "12px", fontWeight: 500, color: "#6c757d" }}>
            Item #{index + 1}
          </span>
          <span
            className="badge"
            style={{
              fontSize: "11px",
              backgroundColor: item.runs ? "#d1e7dd" : "#f8d7da",
              color: item.runs ? "#0f5132" : "#842029",
              fontWeight: 500,
            }}
          >
            {item.runs ? "Runs" : "No Run"}
          </span>
          {item.vehicle_type && (
            <span
              className="badge"
              style={{
                fontSize: "11px",
                backgroundColor: "#e9ecef",
                color: "#495057",
                fontWeight: 500,
              }}
            >
              {item.vehicle_type}
            </span>
          )}
        </div>
        {item.lot_number && (
          <span style={{ fontSize: "12px", color: "#6c757d" }}>
            Lot #{item.lot_number}
          </span>
        )}
      </div>

      <div className="px-4 py-3">
        {/* ── Vehicle ── */}
        <div
          style={{
            borderBottom: "0.5px solid #dee2e6",
            paddingBottom: "12px",
            marginBottom: "12px",
          }}
        >
          <div className="d-flex flex-wrap gap-3">
            {dims.map(
              ({ label, val }) =>
                val && (
                  <span
                    key={label}
                    style={{ fontSize: "12px", color: "#6c757d" }}
                  >
                    {label}: {toFtIn(val)}
                  </span>
                ),
            )}
          </div>
        </div>

        {/* ── Origin / Destination ── */}
        <div className="row g-0">
          {locations.map(
            ({ label, address, city, state, zip, contact, phone, border }) => (
              <div
                key={label}
                className="col-6"
                style={{
                  borderRight: border ? "0.5px solid #dee2e6" : undefined,
                  paddingRight: border ? "16px" : undefined,
                  paddingLeft: !border ? "16px" : undefined,
                }}
              >
                <p
                  className="mb-2"
                  style={{
                    fontSize: "10px",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    color: "#6c757d",
                  }}
                >
                  {label}
                </p>
                <p
                  className="mb-1"
                  style={{ fontSize: "13px", color: "#212529" }}
                >
                  {address}
                </p>
                <p
                  className="mb-2"
                  style={{ fontSize: "12px", color: "#6c757d" }}
                >
                  {city}, {state} {zip}
                </p>
                {contact && (
                  <p
                    className="mb-0"
                    style={{ fontSize: "12px", color: "#6c757d" }}
                  >
                    {contact}
                  </p>
                )}
                {phone && (
                  <p
                    className="mb-0"
                    style={{ fontSize: "12px", color: "#6c757d" }}
                  >
                    {phone}
                  </p>
                )}
              </div>
            ),
          )}
        </div>

        {/* ── Actions ── */}
        {(onEdit || onRemove) && (
          <div
            className="d-flex justify-content-end gap-2 mt-3 pt-3"
            style={{ borderTop: "0.5px solid #dee2e6" }}
          >
            {onRemove && (
              <SecondaryButton
                label="Remove"
                icon="bi-trash"
                onClick={onRemove}
              />
            )}
            {onEdit && (
              <SecondaryButton label="Edit" icon="bi-pencil" onClick={onEdit} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
