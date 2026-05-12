import {
  SectionCard,
  SecondaryButton,
  PrimaryButton,
} from "../../../components/UIElements";
import { DIMENSION_FIELDS, ITEM_FIELDS } from "../AddOrder/FormField";
import AddressBlock from "../AddOrder/AddressBlock";
import VehicleInfo from "./VehicleInfo";
import { useState } from "react";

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
  data,
  onSave,
}: {
  onClose: () => void;
  tab: "vehicle" | "origin" | "destination";
  data: any;
  onSave: (data: any) => Promise<void>;
}) {
  console.log(" editing data", data);
  const [form, setForm] = useState(data);
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async () => {
    setIsLoading(true);
    try {
      await onSave(form);
    } catch (err) {
      throw err;
    } finally {
      setIsLoading(false);
    }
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
