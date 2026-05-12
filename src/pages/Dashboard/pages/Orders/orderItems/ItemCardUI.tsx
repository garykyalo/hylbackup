import LocationCard from "../components/Location";
import { dims, cellStyle, labelStyle, valueStyle } from "./itemUtils";

export default function ItemCardUI({
  item,
  index,
  onEdit,
  onRemove,
}: {
  item: any;
  index: number;
  onEdit: (tab: "vehicle" | "origin" | "destination") => void;
  onRemove: () => void;
}) {
  return (
    <div
      className="card border shadow-sm mb-3"
      style={{ borderRadius: 12, overflow: "hidden" }}
    >
      {/* ── Header ── */}
      <div
        className="d-flex align-items-center justify-content-between px-3 py-2"
        style={{ background: "#f8f9fa", borderBottom: "0.5px solid #dee2e6" }}
      >
        <span style={{ fontSize: 12, fontWeight: 500, color: "#6c757d" }}>
          {item.lot_number ? `Lot # : ${item.lot_number}` : `Item ${index + 1}`}
        </span>
        <span
          onClick={onRemove}
          style={{
            fontSize: 12,
            color: "#dc3545",
            cursor: "pointer",
            fontWeight: 500,
          }}
        >
          <i className="bi bi-trash3 me-1" /> Remove Item
        </span>
      </div>

      <div className="p-3">
        {/* ── Vehicle name + runs badge + edit ── */}
        <div className="d-flex justify-content-between align-items-start mb-1">
          <div>
            <div className="d-flex align-items-center gap-2 mb-1">
              <div style={{ fontSize: 15, fontWeight: 500, color: "#1a3a5c" }}>
                {[item.year, item.make, item.model].filter(Boolean).join(" ") ||
                  "—"}
              </div>
              <span
                className="badge"
                style={{
                  fontSize: 11,
                  background: item.runs ? "#d1fae5" : "#fee2e2",
                  color: item.runs ? "#065f46" : "#991b1b",
                  fontWeight: 500,
                }}
              >
                {item.runs ? "Runs" : "No Run"}
              </span>
              {item.vehicle_type && (
                <span
                  className="badge"
                  style={{
                    fontSize: 11,
                    background: "#f1f0fe",
                    color: "#3c3489",
                    fontWeight: 500,
                  }}
                >
                  {item.vehicle_type}
                </span>
              )}
            </div>
            <div style={{ fontSize: 12, color: "#6c757d" }}>
              VIN: {item.vin || "—"}
            </div>
          </div>
          <span
            onClick={() => onEdit("vehicle")}
            style={{
              fontSize: 11,
              color: "#1a3a5c",
              cursor: "pointer",
              fontWeight: 500,
              whiteSpace: "nowrap",
            }}
          >
            ✎ Edit
          </span>
        </div>

        {/* ── Dims ── */}
        <div
          className="mt-3"
          style={{
            display: "flex",
            border: "0.5px solid #dee2e6",
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          {dims(item).map((d, i) => (
            <div
              key={d.label}
              style={{
                ...cellStyle,
                borderRight: i < 3 ? "0.5px solid #dee2e6" : "none",
              }}
            >
              <div style={labelStyle}>{d.label}</div>
              <div style={valueStyle}>{d.value}</div>
            </div>
          ))}
        </div>

        <hr style={{ margin: "12px 0", borderColor: "#dee2e6" }} />

        {/* ── Route ── */}
        <div className="row g-2">
          <div className="col-6">
            <LocationCard
              address={item.origin}
              contact={item.origin_contact}
              phone={item.origin_phone}
              label="Origin"
              onClick={() => onEdit("origin")}
            />
          </div>
          <div className="col-6">
            <LocationCard
              address={item.destination}
              contact={item.destination_contact}
              phone={item.destination_phone}
              label="Destination"
              onClick={() => onEdit("destination")}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
