import { useNavigate } from "react-router-dom";
import TableLayout from "../../../components/TableLayout";
import { useOrdersContext } from "../../../Context";
import { getOrderColumns } from "./ordersColumns";
import PageHeader from "../../../components/PageHeader";

export default function OrdersHome() {
  const navigate = useNavigate();
  // ───────────────────────────────────────────────────────────────────────
  const { data: orders = [] } = useOrdersContext();
  const columns = getOrderColumns(navigate);
  // ───────────────────────────────────────────────────────────────────────
  return (
    <>
      <PageHeader
        title="Orders"
        description="Track and manage all freight orders."
        buttonLabel="New Order"
        onButtonClick={() => navigate("/dashboard/orders/create")}
      />
      {/* Table */}
      <TableLayout rows={orders} columns={columns} />
    </>
  );
}
