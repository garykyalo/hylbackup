import { useParams } from "react-router-dom";
import OrderHeader from "./components/OrderHeader";
import ShipmentDetails from "./ViewOrder/ShipmentDetails";
import { DataState } from "../../components/LoadState";
import { useOrderById } from "../../Context";

import CarrierInfo from "./ViewOrder/Carrierinfo/Carrierinfo";

import Documents from "./ViewOrder/Documents/Documents";
import ViewOrderItems from "./ViewOrder/ViewOrderItems";

export default function ViewOrder() {
  const { orderid } = useParams();

  const { order, isLoading } = useOrderById(orderid!);
  //── Handles no carrier and loading ────────────────────────────────────────────────────────────
  if (isLoading || !order) {
    return <DataState isLoading={isLoading} data={order} title="Order" />;
  }
  //── Mode and buttons ────────────────────────────────────
  const mode = "view";
  const handleRateCon = () => {};
  //── Handles no carrier and loading ────────────────────────────────────
  return (
    <>
      <div>
        <OrderHeader
          mode={mode}
          primaryLabel="Send Rate Con"
          onPrimaryAction={handleRateCon}
        />
        <div className="row g-3">
          {/* ── LEFT COLUMN ── */}
          <div className="col-12 col-lg-8">
            {/* Shipment Details */}
            <ShipmentDetails />
            {/* Stops */}
            <ViewOrderItems />
          </div>
          {/* ── RIGHT COLUMN ── */}
          <div className="col-12 col-lg-4">
            {/* Carrier */}
            <CarrierInfo />
            {/* Documents */}
            <Documents />
          </div>
        </div>
      </div>
    </>
  );
}
