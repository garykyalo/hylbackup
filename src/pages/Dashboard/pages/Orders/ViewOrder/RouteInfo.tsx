import { useState } from "react";
import { SectionCard } from "../../../components/UIElements";
import { useOrderById } from "../../../Context";
import { useParams } from "react-router-dom";
import MapModal from "./MapModal";
//import AddStop from "./AddStop";

const dotColor = (type: "pickup" | "delivery") =>
  type === "pickup" ? "#1a3a5c" : "#198754";

const typeLabel = (type: "pickup" | "delivery") =>
  type === "pickup"
    ? { label: "Pickup", color: "#1a3a5c" }
    : { label: "Delivery", color: "#198754" };

export default function RouteInfo() {
  const { orderid } = useParams();
  const { order } = useOrderById(orderid!);
  const [showMapModal, setShowMapModal] = useState(false);

  const stops = (order?.order_items ?? []).flatMap((item: any) => [
    {
      id: `${item.id}-pickup`,
      type: "pickup" as const,
      address: `${item.pickup_address}, ${item.pickup_city}, ${item.pickup_state} ${item.pickup_zip}`,
    },
    {
      id: `${item.id}-delivery`,
      type: "delivery" as const,
      address: `${item.delivery_address}, ${item.delivery_city}, ${item.delivery_state} ${item.delivery_zip}`,
    },
  ]);

  const mapButton = (
    <button
      className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-2"
      style={{ fontSize: "13px" }}
      onClick={() => setShowMapModal(true)}
    >
      <i className="bi bi-map"></i> View Map
    </button>
  );

  return (
    <>
      <SectionCard title="Pickup & Delivery" actions={mapButton}>
        {stops?.map((stop: any, index: any) => (
          <div key={stop.id}>
            <div className="d-flex gap-3 align-items-start mb-2">
              <div
                className="d-flex flex-column align-items-center"
                style={{ paddingTop: "10px" }}
              >
                <div
                  style={{
                    width: "12px",
                    height: "12px",
                    borderRadius: "50%",
                    backgroundColor: dotColor(stop.type),
                    flexShrink: 0,
                  }}
                />
                {index < stops.length - 1 && (
                  <div
                    style={{
                      width: "1px",
                      height: "100%",
                      minHeight: "40px",
                      backgroundColor: "#dee2e6",
                      margin: "3px 0",
                    }}
                  />
                )}
              </div>

              <div
                className="flex-grow-1 p-3 mb-1"
                style={{
                  backgroundColor: "#f8f9fa",
                  borderRadius: "10px",
                  border: "0.5px solid #dee2e6",
                }}
              >
                <span
                  className="fw-semibold d-block mb-1"
                  style={{
                    fontSize: "11px",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    color: typeLabel(stop.type).color,
                  }}
                >
                  {typeLabel(stop.type).label}
                </span>
                <div
                  className="fw-medium"
                  style={{ fontSize: "14px", color: "#1a3a5c" }}
                >
                  {stop.address}
                </div>
              </div>
            </div>
            {/** to Be addeded later  
       <AddStop index={index} totalStops={stops.length} />
       */}
          </div>
        ))}
      </SectionCard>
      {showMapModal && (
        <MapModal onClose={() => setShowMapModal(false)} stops={stops} />
      )}
    </>
  );
}
