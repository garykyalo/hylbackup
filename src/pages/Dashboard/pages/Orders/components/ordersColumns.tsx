import { OrderStatusBadge, fmt } from "../OrderUtils";

// ─────────── Get Orders ───────────────────────────────────────
export const getOrderColumns = (navigate: any) => [
  {
    header: "Order #",
    render: (order: any) => (
      <span className="fw-semibold" style={{ color: "#1a3a5c" }}>
        HYL-{order.id}
      </span>
    ),
  },
  {
    header: "Date",
    render: (order: any) => (
      <span className="text-muted">
        {new Date(order.created_at).toLocaleDateString()}
      </span>
    ),
  },
  { header: "Customer", render: (order: any) => order.shippers?.name },
  {
    header: "Origin",
    render: (order: any) =>
      [order.origin_city, order.origin_state, order.origin_zip]
        .filter(Boolean)
        .join("  "),
  },
  {
    header: "Destination",
    render: (order: any) =>
      [order.destination_city, order.destination_state, order.destination_zip]
        .filter(Boolean)
        .join("  "),
  },
  {
    header: "Assigned Agent",
    render: (order: any) => order.agents?.name ?? "—",
  },
  {
    header: "Carrier",
    render: (order: any) => order.carriers?.carrier_name ?? "—",
  },

  { header: "Tariff", render: (order: any) => fmt(order.total_tariff) },
  { header: "Carrier Pay", render: (order: any) => fmt(order.carrier_pay) },
  { header: "Broker Fee", render: (order: any) => fmt(order.broker_fee) },
  {
    header: "Shipper Status",
    render: (order: any) => (
      <OrderStatusBadge
        status={order.shipper_agreement?.status ?? "Not Sent"}
      />
    ),
  },
  {
    header: "RateCon Status",
    render: (order: any) => (
      <OrderStatusBadge
        status={order.ratecon_agreement?.status ?? "Not Sent"}
      />
    ),
  },
  {
    header: "",
    render: (order: any) => (
      <button
        className="btn btn-sm btn-outline-secondary"
        style={{ fontSize: "12px" }}
        onClick={() => navigate(`/dashboard/orders/${order.id}`)}
      >
        View
      </button>
    ),
  },
];
