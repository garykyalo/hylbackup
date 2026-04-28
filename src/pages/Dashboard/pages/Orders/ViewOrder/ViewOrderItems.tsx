import { useState } from "react";
import { SectionCard } from "../../../components/UIElements";
import { useOrderById } from "../../../Context";
import { useParams } from "react-router-dom";
import MapModal from "./MapModal";
import OrderItemCard from "../components/Itemcard";

export default function ViewOrderItems() {
  const { orderid } = useParams();
  const { order } = useOrderById(orderid!);
  const [showMapModal, setShowMapModal] = useState(false);
  const orderitems = order?.order_items;
  const mapButton = (
    <button
      className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-2"
      style={{ fontSize: "13px" }}
      onClick={() => setShowMapModal(true)}
    >
      <i className="bi bi-map"></i> View Map
    </button>
  );

  return (
    <>
      <SectionCard title="Order Items" actions={mapButton}>
        <div className="p-4">
          <div className="row">
            {orderitems.length > 0 &&
              orderitems.map((item: any, index: any) => (
                <div className="col-12 col-lg-6" key={index}>
                  <OrderItemCard item={item} index={index} />
                </div>
              ))}
          </div>
        </div>
      </SectionCard>
      {showMapModal && (
        <MapModal onClose={() => setShowMapModal(false)} order={order} />
      )}
    </>
  );
}
