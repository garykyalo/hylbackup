// ─── Order columns for TableLayout ───────────────────────────────────────────
const fmt = (n: number) =>
  "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2 });

const statusBadge = (status: string) => {
  const map: Record<string, { bg: string; color: string }> = {
    "In Transit": { bg: "#dbeafe", color: "#1e40af" },
    Delivered: { bg: "#d1fae5", color: "#065f46" },
    "Pending Carrier": { bg: "#fef3c7", color: "#92400e" },
    Cancelled: { bg: "#fee2e2", color: "#991b1b" },
  };
  const s = map[status] ?? { bg: "#f3f4f6", color: "#374151" };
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
      {status}
    </span>
  );
};

export const orderColumns = (navigate: (path: string) => void) => [
  {
    header: "Order #",
    render: (o: any) => (
      <span
        className="fw-semibold"
        style={{ color: "#1a3a5c", fontSize: "14px" }}
      >
        {o.order_number}
      </span>
    ),
  },
  {
    header: "Date",
    render: (o: any) => (
      <span className="text-muted" style={{ fontSize: "13px" }}>
        {o.created_at?.slice(0, 10)}
      </span>
    ),
  },
  {
    header: "Customer",
    render: (o: any) => (
      <span style={{ fontSize: "14px" }}>{o.customer_name}</span>
    ),
  },
  {
    header: "Origin",
    render: (o: any) => (
      <span style={{ fontSize: "14px" }}>{o.origin_city}</span>
    ),
  },
  {
    header: "Destination",
    render: (o: any) => (
      <span style={{ fontSize: "14px" }}>{o.destination_city}</span>
    ),
  },
  {
    header: "Tariff",
    render: (o: any) => (
      <span style={{ fontSize: "14px" }}>{fmt(o.total_tariff)}</span>
    ),
  },
  {
    header: "Status",
    render: (o: any) => statusBadge(o.status),
  },
  {
    header: "",
    render: (o: any) => (
      <button
        className="btn btn-sm btn-outline-secondary"
        style={{ fontSize: "12px" }}
        onClick={() => navigate(`/dashboard/orders/${o.id}`)}
      >
        View
      </button>
    ),
  },
];
