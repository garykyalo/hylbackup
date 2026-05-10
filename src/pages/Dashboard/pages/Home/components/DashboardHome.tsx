import { useNavigate } from "react-router-dom";
//import StatsCard from "./StatsCard";
import { useOrdersContext } from "../../../../../Helpers/Orders";
import { getOrderColumns } from "../../Orders/components/ordersColumns";
import TableLayout from "../../../components/TableLayout";

const alerts = [
  {
    id: 1,
    type: "danger",
    icon: "bi bi-shield-exclamation",
    message: "Swift Freight LLC — COI expires in 5 days.",
  },
  {
    id: 2,
    type: "warning",
    icon: "bi bi-person-check",
    message: "2 carriers pending management approval.",
  },
  {
    id: 3,
    type: "warning",
    icon: "bi bi-file-earmark-x",
    message: "Order #HYL-0889 — Rate Con not yet sent.",
  },
];

export default function DashboardHome() {
  const navigate = useNavigate();
  // ───────────────────────────────────────────────────────────────────────
  const { data: orders = [] } = useOrdersContext();

  const lastFiveOrders = [...orders]
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    )
    .slice(0, 5);

  const columns = getOrderColumns(navigate);
  // ───────────────────────────────────────────────────────────────────────
  return (
    <div className="dash-wrap">
      {/* Header */}
      <div className="dash-header mb-4">
        <h1>Dashboard</h1>
        <p>Overview of all logistics operations</p>
      </div>

      {/* Stats 
      <StatsCard />
      */}

      {/* Alerts 
      {alerts.length > 0 && (
        <div className="mb-4">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`alert alert-${alert.type} d-flex align-items-center gap-2 py-2 px-3 mb-2`}
              style={{ borderRadius: "10px", fontSize: "14px" }}
            >
              <i className={alert.icon}></i>
              <span>{alert.message}</span>
            </div>
          ))}
        </div>
      )}
*/}
      {/* Quick Actions */}
      <div className="d-flex flex-wrap gap-2 mb-4">
        <button
          className="btn text-white fw-medium d-flex align-items-center gap-2"
          style={{ backgroundColor: "#1a3a5c", fontSize: "14px" }}
          onClick={() => navigate("/dashboard/orders/create")}
        >
          <i className="bi bi-plus-lg"></i> New Order
        </button>
        <button
          className="btn btn-outline-secondary fw-medium d-flex align-items-center gap-2"
          style={{ fontSize: "14px" }}
          onClick={() => navigate("/dashboard/carriers")}
        >
          <i className="bi bi-truck-front"></i> Add Carrier
        </button>
      </div>

      {/* Recent Orders */}
      <div
        className="card border shadow-sm mb-4"
        style={{ borderRadius: "12px", overflow: "hidden" }}
      >
        <div
          className="d-flex justify-content-between align-items-center px-4 py-3 border-bottom"
          style={{ backgroundColor: "#f8f9fa" }}
        >
          <span
            className="fw-semibold"
            style={{ color: "#1a3a5c", fontSize: "15px" }}
          >
            Recent Orders
          </span>
          <button
            className="btn btn-sm btn-outline-secondary"
            style={{ fontSize: "13px" }}
            onClick={() => navigate("/dashboard/orders")}
          >
            View All
          </button>
        </div>

        <div className="table-responsive">
          <TableLayout rows={lastFiveOrders} columns={columns} />
        </div>
      </div>
    </div>
  );
}
