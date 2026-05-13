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
  { header: "Customer", render: (order: any) => order.client?.name },
  {
    header: "Origin",
    render: (order: any) =>
      [order.origin.city, order.origin.state, order.origin.zip]
        .filter(Boolean)
        .join("  "),
  },
  {
    header: "Destination",
    render: (order: any) =>
      [order.destination.city, order.destination.state, order.destination.zip]
        .filter(Boolean)
        .join("  "),
  },
  {
    header: "Assigned Agent",
    render: (order: any) => order.agent?.name ?? "—",
  },
  {
    header: "Carrier",
    render: (order: any) => order.carrier?.carrier_name ?? "—",
  },
  {
    header: "Dispatch Date",
    render: (order: any) =>
      order.dispatch_date
        ? new Date(order.dispatch_date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })
        : "—",
  },

  { header: "Tariff", render: (order: any) => fmt(order.total_tariff) },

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
