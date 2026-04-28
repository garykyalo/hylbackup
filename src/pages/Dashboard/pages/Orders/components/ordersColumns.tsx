import { OrderStatusBadge } from "../OrderUtils";

// ─────────── Calculate  tarrif display───────────────────────────────────────
const fmt = (n?: number | null) =>
  n == null || isNaN(n) || n === 0
    ? "—"
    : "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2 });

// ─────────── Calculate  tarrif display───────────────────────────────────────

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
      [order.origin_address, order.origin_city, order.origin_state]
        .filter(Boolean)
        .join(", "),
  },
  {
    header: "Destination",
    render: (order: any) =>
      [
        order.destination_address,
        order.destination_city,
        order.destination_state,
      ]
        .filter(Boolean)
        .join(", "),
  },
  { header: "Carrier", render: (order: any) => order.carrier_id ?? "—" },
  { header: "Tariff", render: (order: any) => fmt(order.total_tariff) },
  { header: "Carrier Pay", render: (order: any) => fmt(order.carrier_pay) },
  { header: "Broker Fee", render: (order: any) => fmt(order.broker_fee) },
  { header: "Status", render: (order: any) => OrderStatusBadge(order.status) },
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
