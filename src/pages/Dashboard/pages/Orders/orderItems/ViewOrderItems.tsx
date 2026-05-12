import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { SectionCard } from "../../../components/UIElements";
import ItemCardUI from "./ItemCardUI";
import EditItemModal from "./editItemModal";
import { invokeFunction } from "../../../../../Helpers/utils";
import { updateCache } from "../../../../../Helpers/utils";
import AddOrderItem from "./addItemModal";
import { getAddress } from "../OrderUtils";
import { sliceItemData } from "./itemUtils";
//───────────────────────────────────────────────────────────────────────

export default function ViewOrderItems({ order }: { order: any }) {
  //────────────────────────────────────────────────────────────────────────────────────
  const queryClient = useQueryClient();
  const orderitems = order?.order_items;
  const [showModal, setShowModal] = useState(false);

  const [editingItem, setEditingItem] = useState<{
    data: any;
    tab: "vehicle" | "origin" | "destination";
  } | null>(null);

  //────────────────────────────────────────────────────────────────────────────────────
  const handleSave = async (data: any) => {
    const action =
      editingItem?.tab === "vehicle"
        ? "edit_order_item"
        : "edit_order_item_address";
    const result = await invokeFunction({ action: action, data });
    updateCache(queryClient, ["orders"], result);
    setEditingItem(null);
  };
  //────────────────────────────────────────────────────────────────────────────────────
  const handleAddItem = async (data: any) => {
    const result = await invokeFunction({
      action: "add_order_item",
      data: { ...data, order_id: order.id },
    });
    updateCache(queryClient, ["orders"], result);
    setShowModal(false);
  };
  //────────────────────────────────────────────────────────────────────────────────────
  const handleRemove = async (item: any) => {
    if (orderitems.length === 1) {
      window.alert("An order must have at least one item.");
      return;
    }
    if (!window.confirm("Remove this item? This cannot be undone.")) return;
    const result = await invokeFunction({
      action: "delete_order_item",
      data: { id: item.id },
    });
    updateCache(queryClient, ["orders"], result);
  };

  //────────────────────────────────────────────────────────────────────────────────────
  return (
    <>
      <SectionCard
        title="Order Items"
        actions={
          <button
            className="btn btn-sm btn-outline-secondary mb-3 d-flex align-items-center justify-content-center"
            style={{ fontSize: "13px" }}
            type="button"
            onClick={() => setShowModal(true)}
          >
            <i className="bi bi-plus"></i> Add Item
          </button>
        }
      >
        <div className="p-4">
          <div className="row">
            {orderitems.map((item: any, index: any) => (
              <div className="col-12 col-lg-6" key={index}>
                <ItemCardUI
                  item={item}
                  index={index}
                  onEdit={(tab) =>
                    setEditingItem({ data: sliceItemData(item, tab), tab })
                  }
                  onRemove={() => handleRemove(item)}
                />
              </div>
            ))}
          </div>
        </div>
      </SectionCard>
      {editingItem && (
        <EditItemModal
          data={editingItem.data}
          tab={editingItem.tab}
          onClose={() => setEditingItem(null)}
          onSave={handleSave}
        />
      )}
      {showModal && (
        <AddOrderItem
          orderOrigin={getAddress(order, "origin")}
          orderDestination={getAddress(order, "destination")}
          initialData={null}
          onSave={handleAddItem}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}
