import { SectionCard } from "../../../components/UIElements";
import { useState } from "react";
import AddOrderItem from "./addItemModal";
import { FormFieldType } from "../AddOrder/FormField";
import { pickAddress } from "../AddOrder/AddressBlock";
import ItemCardUI from "./ItemCardUI";
import EditItemModal from "./editItemModal";

// ──────────────────────────────────────────────────────────────────────

export default function OrderItems({
  data,
  onChange,
}: {
  data: any;
  onChange: (updated: FormFieldType["order_items"]) => void;
}) {
  const [showModal, setShowModal] = useState(false);
  const [draftitems, setDraftItems] = useState(data.order_items);
  //─────────────────────────────────────────────────────────────────────────
  const [editingItem, setEditingItem] = useState<{
    item: any;
    index: number;
    tab: "vehicle" | "origin" | "destination";
  } | null>(null);
  //─────────────────────────────────────────────────────────────────────────
  const handleSave = (item: FormFieldType["order_items"][number]) => {
    const updatedItems = [...draftitems, item];
    setDraftItems(updatedItems);
    onChange(updatedItems);
    setShowModal(false);
  };
  //─────────────────────────────────────────────────────────────────────────
  const handleEdit = (item: FormFieldType["order_items"][number]) => {
    const updatedItems = draftitems.map((d: any, i: any) =>
      i === editingItem!.index ? item : d,
    );
    setDraftItems(updatedItems);
    onChange(updatedItems);
    setEditingItem(null);
  };
  //─────────────────────────────────────────────────────────────────────────
  const handleRemove = (index: number) => {
    const updatedItems = draftitems.filter((_: any, i: any) => i !== index);
    setDraftItems(updatedItems);
    onChange(updatedItems);
  };
  //─────────────────────────────────────────────────────────────────────────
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
            {draftitems.map((item: any, index: any) => (
              <div className="col-12 col-lg-6" key={index}>
                <ItemCardUI
                  item={item}
                  index={index}
                  onEdit={(tab) => setEditingItem({ item, index, tab })}
                  onRemove={() => handleRemove(index)}
                />
              </div>
            ))}
          </div>
        </div>
      </SectionCard>
      {editingItem && (
        <EditItemModal
          item={editingItem.item}
          tab={editingItem.tab}
          onClose={() => setEditingItem(null)}
          onSave={handleEdit}
        />
      )}
      {showModal && (
        <AddOrderItem
          orderOrigin={pickAddress(data, "origin")}
          orderDestination={pickAddress(data, "destination")}
          initialData={null}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}
