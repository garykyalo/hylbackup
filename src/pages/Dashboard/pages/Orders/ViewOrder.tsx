import { useParams } from "react-router-dom";
import OrderHeader from "./components/OrderHeader";
import { DataState } from "../../components/LoadState";
import { useOrderById } from "../../Context";
import CarrierInfo from "./ViewOrder/Carrierinfo/Carrierinfo";

import Documents from "./ViewOrder/Documents/Documents";
import ViewOrderItems from "./orderItems/ViewOrderItems";
import { useQueryClient } from "@tanstack/react-query";

import OtherInfoCard from "./ViewOrder/OtherInfo";
import RouteInfo from "./ViewOrder/RouteInfo";
import ShipperInfo from "./ViewOrder/ShipperInfo";
import TariffInfo from "./ViewOrder/TarrifInfo";

import { invokeFunction } from "../../../../Helpers/utils";
import { updateCache } from "../../Context";

export default function ViewOrder() {
  const queryClient = useQueryClient();

  const { orderid } = useParams();
  const { order, isLoading } = useOrderById(orderid!);
  //── Handles no carrier and loading ────────────────────────────────────────────────────────────
  if (isLoading || !order) {
    return <DataState isLoading={isLoading} data={order} title="Order" />;
  }
  //──  handle save after edit ─────────────────────────────────────────────────
  console.log("order", order);

  const handleSave = async (data: any) => {
    try {
      const { action = "edit_order", ...rest } = data;
      const result = await invokeFunction({ action: action, data: rest });
      updateCache(queryClient, ["orders"], [result]);
    } catch (err) {
      throw err;
    } finally {
    }
  };
  //─────────────────────────────────────────────────────────────────────────────────────────
  return (
    <>
      <div>
        <OrderHeader />
        <div className="row g-3">
          {/* ── LEFT COLUMN ── */}
          <div className="col-12 col-lg-8">
            <div className="row">
              <ShipperInfo order={order} />

              <div className="col-6">
                <TariffInfo order={order} onSave={handleSave} />
                <OtherInfoCard order={order} onSave={handleSave} />
              </div>

              <RouteInfo order={order} onSave={handleSave} />
            </div>
          </div>
          {/* ── RIGHT COLUMN ── */}
          <div className="col-12 col-lg-4">
            {/* Carrier */}
            <CarrierInfo />
            {/* Documents */}
            <Documents />
          </div>
          <ViewOrderItems order={order} />
        </div>
      </div>
    </>
  );
}
