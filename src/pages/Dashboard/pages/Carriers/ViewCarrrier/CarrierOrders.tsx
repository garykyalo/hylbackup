import { orderColumns } from "./OrderColumns";
import { useNavigate } from "react-router-dom";
import TableLayout from "../../../components/TableLayout";
const orders = [
  {
    id: "1",
    order_number: "ORD-1001",
    created_at: "2026-04-10T08:30:00Z",
    customer_name: "Acme Corp",
    origin_city: "Dallas, TX",
    destination_city: "Atlanta, GA",
    total_tariff: 2500,
    status: "in_transit",
  },
  {
    id: "2",
    order_number: "ORD-1002",
    created_at: "2026-04-09T10:15:00Z",
    customer_name: "Global Retailers",
    origin_city: "Chicago, IL",
    destination_city: "Houston, TX",
    total_tariff: 1800,
    status: "delivered",
  },
  {
    id: "3",
    order_number: "ORD-1003",
    created_at: "2026-04-08T14:45:00Z",
    customer_name: "Fresh Foods Ltd",
    origin_city: "Los Angeles, CA",
    destination_city: "Phoenix, AZ",
    total_tariff: 3200,
    status: "pending",
  },
  {
    id: "4",
    order_number: "ORD-1004",
    created_at: "2026-04-07T09:20:00Z",
    customer_name: "Tech Distributors Inc",
    origin_city: "San Jose, CA",
    destination_city: "Seattle, WA",
    total_tariff: 4100,
    status: "cancelled",
  },
];

export default function CarrierOrders() {
  const navigate = useNavigate();
  return (
    <>
      {orders.length === 0 ? (
        <div
          className="card border shadow-sm p-5 text-center text-muted"
          style={{ borderRadius: "12px", fontSize: "14px" }}
        >
          No orders assigned to this carrier yet.
        </div>
      ) : (
        <TableLayout rows={orders} columns={orderColumns(navigate)} />
      )}
    </>
  );
}
