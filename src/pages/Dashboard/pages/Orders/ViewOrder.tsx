import { useParams } from "react-router-dom";
import OrderHeader from "./components/OrderHeader";
import { DataState } from "../../components/LoadState";

import CarrierInfo from "./ViewOrder/Carrierinfo/Carrierinfo";

import Documents from "./ViewOrder/Documents/Documents";
import ViewOrderItems from "./orderItems/ViewOrderItems";

import OtherInfoCard from "./ViewOrder/OtherInfo";
import RouteInfo from "./ViewOrder/RouteInfo";
import ShipperInfo from "./ViewOrder/ShipperInfo";
import TariffInfo from "./ViewOrder/TarrifInfo";

import { useOrderById } from "../../../../Helpers/Orders";
import { useAction } from "../../../../Helpers/utils";
import TeamInfo from "./ViewOrder/TeamInfo";
import OrderNotes from "./ViewOrder/OrderNotes";

export default function ViewOrder() {
  const { orderid } = useParams();
  const { order, isLoading } = useOrderById(orderid!);
  const { handleAction, loadingAction } = useAction(["orders"]);
  const saving = loadingAction === "save";

  //── Handles no carrier and loading ────────────────────────────────────────────────────────────
  if (isLoading || !order) {
    return <DataState isLoading={isLoading} data={order} title="Order" />;
  }
  //──  handle save after edit ─────────────────────────────────────────────────

  const handleSave = async (data: any) => {
    return handleAction("edit_order", data, "save");
  };
  //─────────────────────────────────────────────────────────────────────────────────────────
  return (
    <>
      <OrderHeader order={order} />
      <div className="row g-3">
        {/* ── LEFT COLUMN ── */}
        <div className="col-12 col-lg-8">
          <div className="row g-3">
            <div className="col-6">
              <ShipperInfo client={order.client} />
            </div>
            <div className="col-6">
              <TariffInfo order={order} onSave={handleSave} />
              <OtherInfoCard order={order} onSave={handleSave} />
            </div>
            <div className="col-12">
              <RouteInfo order={order} />
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div className="col-12 col-lg-4">
          <TeamInfo order={order} onSave={handleSave} saving={saving} />
          <CarrierInfo />
          <Documents />
        </div>

        {/* ── FULL WIDTH ── */}
        <div className="col-12">
          <ViewOrderItems order={order} />
          <OrderNotes order={order} />
        </div>
      </div>
    </>
  );
}
