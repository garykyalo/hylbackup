import { SectionCard } from "../../../components/UIElements";
import { useState } from "react";
import OrderItemCard from "../components/Itemcard";
import AddOrderItem from "./ItemModal";
import { FormFieldType } from "./FormField";
import { pickAddress } from "./AddressBlock";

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
  const [editingItem, setEditingItem] = useState<{
    item: FormFieldType["order_items"][number];
    index: number;
  } | null>(null);

  //────────── handle adding all items to the data ──────────────────────────────────────
  const handleAddItem = () => {
    setShowModal(true);
  };

  //────────── handle add  a single item to the list ──────────────────────────────────────

  const handleSave = (item: FormFieldType["order_items"][number]) => {
    const updatedItems =
      editingItem !== null
        ? draftitems.map((d: any, i: any) =>
            i === editingItem.index ? item : d,
          ) // replace
        : [...draftitems, item]; // append
    setDraftItems(updatedItems);
    onChange(updatedItems);
    setEditingItem(null);
    setShowModal(false);
  };
  //────────── Remove item form field ─────────────────────────
  const handleRemove = (index: number) => {
    const updatedItems = draftitems.filter((_: any, i: any) => i !== index);
    setDraftItems(updatedItems);
    onChange(updatedItems);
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
            onClick={handleAddItem}
          >
            <i className="bi bi-plus"></i>
            Add Item
          </button>
        }
      >
        <div className="p-4">
          <div className="row">
            {draftitems.length > 0 &&
              draftitems.map((item: any, index: any) => (
                <div className="col-12 col-lg-4" key={index}>
                  <OrderItemCard
                    item={item}
                    index={index}
                    onEdit={() => setEditingItem({ item, index })}
                    onRemove={() => handleRemove(index)}
                  />
                </div>
              ))}
          </div>
        </div>
      </SectionCard>
      {(showModal || editingItem !== null) && (
        <AddOrderItem
          orderOrigin={pickAddress(data, "origin")}
          orderDestination={pickAddress(data, "destination")}
          initialData={editingItem?.item ?? null}
          onSave={handleSave}
          onClose={() => {
            setShowModal(false);
            setEditingItem(null);
          }}
        />
      )}
    </>
  );
}
