// ViewOrderItems.tsx
import { useState } from "react";
import { SectionCard } from "../../../components/UIElements";
import ItemCardUI from "./ItemCardUI";
import EditItemModal from "./editItemModal";
import { useAction } from "../../../../../Helpers/utils";
import AddOrderItem from "./addItemModal";
import { getAddress } from "../OrderUtils";
import { sliceItemData } from "./itemUtils";

export default function ViewOrderItems({ order }: { order: any }) {
  const orderitems = order?.order_items;
  const [showModal, setShowModal] = useState(false);

  const [editingItem, setEditingItem] = useState<{
    item: any;
    data: any;
    tab: "vehicle" | "origin" | "destination";
  } | null>(null);

  const { handleAction, loadingAction } = useAction(["orders"]);

  const handleAddItem = async (data: any) => {
    await handleAction(
      "add_order_item",
      { ...data, order_id: order.id },
      "save",
    );
    setShowModal(false);
  };

  const handleRemove = async (item: any) => {
    if (orderitems.length === 1) {
      window.alert("An order must have at least one item.");
      return;
    }
    if (!window.confirm("Remove this item? This cannot be undone.")) return;
    await handleAction("delete_order_item", { id: item.id }, "delete");
  };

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
                    setEditingItem({
                      item,
                      data: sliceItemData(item, tab),
                      tab,
                    })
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
          tab={editingItem.tab}
          item={editingItem.item}
          onClose={() => setEditingItem(null)}
        />
      )}
      {showModal && (
        <AddOrderItem
          orderOrigin={getAddress(order, "origin")}
          orderDestination={getAddress(order, "destination")}
          onSave={handleAddItem}
          onClose={() => setShowModal(false)}
          isLoading={loadingAction === "save"}
        />
      )}
    </>
  );
}
