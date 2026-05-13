// RouteInfo.tsx
import { useState } from "react";
import { SectionCard } from "../../../components/UIElements";
import LocationCard from "../components/Location";
import MapModal from "./MapModal";
import EditAddressModal from "./EditAddressModal";

export default function RouteInfo({ order }: { order: any }) {
  const [showMap, setShowMap] = useState(false);
  const [editingRoute, setEditingRoute] = useState<{
    data: any;
    tab: "origin" | "destination";
  } | null>(null);

  return (
    <>
      <SectionCard
        title="Route"
        actions={
          <span
            onClick={() => setShowMap(true)}
            style={{
              fontSize: 12,
              color: "#1a3a5c",
              cursor: "pointer",
              fontWeight: 500,
            }}
          >
            <i className="bi bi-map me-1" />
            View Map
          </span>
        }
      >
        <div className="row g-3">
          <div className="col-6">
            <LocationCard
              address={order.origin}
              contact={order.origin_contact}
              phone={order.origin_phone}
              label="Origin"
              onClick={() =>
                setEditingRoute({
                  tab: "origin",
                  data: {
                    address: order.origin,
                    contact: order.origin_contact,
                    phone: order.origin_phone,
                  },
                })
              }
            />
          </div>
          <div className="col-6">
            <LocationCard
              address={order.destination}
              contact={order.destination_contact}
              phone={order.destination_phone}
              label="Destination"
              onClick={() =>
                setEditingRoute({
                  tab: "destination",
                  data: {
                    address: order.destination,
                    contact: order.destination_contact,
                    phone: order.destination_phone,
                  },
                })
              }
            />
          </div>
        </div>
      </SectionCard>

      {showMap && <MapModal order={order} onClose={() => setShowMap(false)} />}
      {editingRoute && (
        <EditAddressModal
          data={editingRoute.data}
          tab={editingRoute.tab}
          order={order}
          onClose={() => setEditingRoute(null)}
        />
      )}
    </>
  );
}
