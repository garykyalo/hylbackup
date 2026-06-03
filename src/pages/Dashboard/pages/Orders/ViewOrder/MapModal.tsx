import { useEffect, useRef, useState } from "react";

export default function MapModal({
  order,
  onClose,
}: {
  order: any;
  onClose: () => void;
}) {
  console.log("order", order);
  const mapRef = useRef<HTMLDivElement>(null);
  const [mapReady, setMapReady] = useState(false);
  const cache = order?.route;
  const distanceMiles = cache?.distance_km
    ? Math.round(cache.distance_km * 0.621371)
    : null;

  useEffect(() => {
    if (!cache || !mapRef.current) return;
    const { encoded_polyline } = cache;
    const origin = { lat: order.origin.lat, lng: order.origin.lng };
    const destination = {
      lat: order.destination.lat,
      lng: order.destination.lng,
    };
    const intermediates = cache.stops ?? [];
    const stops = [origin, ...intermediates, destination];

    const map = new google.maps.Map(mapRef.current, {
      zoom: 6,
      center: origin,
      mapId: import.meta.env.VITE_MAP_ID,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false,
    });

    google.maps.importLibrary("marker").then((lib: any) => {
      stops.forEach((coord: any, i: number) => {
        const el = document.createElement("div");
        el.textContent = String.fromCharCode(65 + i);
        el.style.cssText =
          "background:#1a3a5c;color:white;border-radius:50%;width:24px;height:24px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:bold;";
        new lib.AdvancedMarkerElement({ position: coord, map, content: el });
      });
    });

    const path = google.maps.geometry.encoding.decodePath(encoded_polyline);
    new google.maps.Polyline({
      path,
      map,
      strokeColor: "#1a3a5c",
      strokeWeight: 3,
    });

    const bounds = new google.maps.LatLngBounds();
    stops.forEach((c: any) => bounds.extend(c));
    map.fitBounds(bounds);
    setMapReady(true);
  }, [cache]);

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
      style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1050 }}
      onClick={onClose}
    >
      <div
        className="bg-white"
        style={{
          width: 580,
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="d-flex justify-content-between align-items-center px-3 py-2 border-bottom">
          <span
            className="fw-semibold"
            style={{ fontSize: 14, color: "#1a3a5c" }}
          >
            Order {order.order_number}
          </span>
          <button className="btn btn-sm btn-light" onClick={onClose}>
            ✕
          </button>
        </div>
        <div style={{ height: 380, position: "relative" }}>
          {!mapReady && (
            <div className="position-absolute w-100 h-100 d-flex align-items-center justify-content-center">
              <p className="text-muted mb-0" style={{ fontSize: 13 }}>
                Loading map...
              </p>
            </div>
          )}
          <div ref={mapRef} style={{ width: "100%", height: "100%" }} />
        </div>
        <div
          className="px-3 py-2 border-top text-muted"
          style={{ fontSize: 13 }}
        >
          <i className="bi bi-signpost me-1" />
          Estimated distance:{" "}
          <strong>{distanceMiles ? `${distanceMiles} miles` : "—"}</strong>
        </div>
      </div>
    </div>
  );
}
