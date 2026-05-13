// EditItemModal.tsx
import {
  SectionCard,
  SecondaryButton,
  PrimaryButton,
} from "../../../components/UIElements";
import { DIMENSION_FIELDS, ITEM_FIELDS } from "../AddOrder/FormField";
import AddressBlock from "../AddOrder/AddressBlock";
import VehicleInfo from "./VehicleInfo";
import { useState } from "react";
import { useAction } from "../../../../../Helpers/utils";
import { sliceItemData } from "./itemUtils";

export const VEHICLE_KEYS = [
  "id",
  "order_id",
  "runs",
  "weight",
  ...ITEM_FIELDS.map((f) => f.key),
  ...DIMENSION_FIELDS.map((f) => f.prefix),
];

export default function EditItemModal({
  onClose,
  tab,
  item,
}: {
  onClose: () => void;
  tab: "vehicle" | "origin" | "destination";

  item: any;
}) {
  const [form, setForm] = useState<any>(sliceItemData(item, tab));
  const { handleAction, loadingAction } = useAction(["orders"]);
  const isLoading = loadingAction === "save";

  const handleSave = async () => {
    let payload = form;

    if (tab !== "vehicle") {
      payload = {
        id: item.id,
        order_id: item.order_id,
        [tab]: form.address,
        [`${tab}_contact`]: form.contact,
        [`${tab}_phone`]: form.phone,
      };
    } else {
      payload.id = item.id;
      payload.order_id = item.order_id;
    }

    const action =
      tab === "vehicle" ? "edit_order_item" : "edit_order_item_address";
    await handleAction(action, payload, "save");
    onClose();
  };

  return (
    <div className="overlay">
      <div
        className="modal-box bg-white p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <SectionCard title="" className="mb-0 border-0 shadow-none">
          {tab === "vehicle" && <VehicleInfo data={form} onChange={setForm} />}
          {(tab === "origin" || tab === "destination") && (
            <AddressBlock
              title={tab === "origin" ? "Edit Origin" : "Edit Destination"}
              data={form}
              onChange={setForm}
            />
          )}
          <div className="d-flex justify-content-end gap-2">
            <SecondaryButton label="Cancel" icon="bi-x-lg" onClick={onClose} />
            <PrimaryButton
              label={isLoading ? "Saving..." : "Save Changes"}
              icon={isLoading ? "bi-hourglass-split" : "bi-check-lg"}
              onClick={handleSave}
              disabled={isLoading}
            />
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
