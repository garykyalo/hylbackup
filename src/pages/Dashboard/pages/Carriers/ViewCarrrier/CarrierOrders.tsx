import { useNavigate, useParams } from "react-router-dom";
import TableLayout from "../../../components/TableLayout";
import { useOrdersContext } from "../../../../../Helpers/Orders";
import { useCarrierByUsdot } from "../../../../../Helpers/Carriers";
import { getOrderColumns } from "../../Orders/components/ordersColumns";
export default function CarrierOrders() {
  const navigate = useNavigate();
  const { data: orders = [] } = useOrdersContext();
  const { usdot } = useParams();
  const { carrier } = useCarrierByUsdot(usdot!);
  const carrierOrders = orders.filter((o: any) => o.carrier_id === carrier?.id);
  const columns = getOrderColumns(navigate);

  return (
    <>
      {carrierOrders.length === 0 ? (
        <div
          className="card border shadow-sm p-5 text-center text-muted"
          style={{ borderRadius: "12px", fontSize: "14px" }}
        >
          No orders assigned to this carrier yet.
        </div>
      ) : (
        <TableLayout rows={carrierOrders} columns={columns} />
      )}
    </>
  );
}
