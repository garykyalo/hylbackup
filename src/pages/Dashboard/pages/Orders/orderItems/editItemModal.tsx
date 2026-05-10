import { SectionCard } from "../../../components/UIElements";
import { SecondaryButton, PrimaryButton } from "../../../components/UIElements";
import AddressBlock, { ADDRESS_FIELDS } from "../AddOrder/AddressBlock";
import { DIMENSION_FIELDS, ITEM_FIELDS } from "../AddOrder/FormField";
import VehicleInfo from "./VehicleInfo";
import { useState } from "react";

// ─────────────────────────────────────────────────────────

export const VEHICLE_KEYS = [
  "id",
  "order_id",
  "runs",
  "weight",
  ...ITEM_FIELDS.map((f) => f.key),
  ...DIMENSION_FIELDS.map((f) => f.prefix),
];
// ── ──────────────────────────────────────────────────────
export const ORIGIN_KEYS = [
  "id",
  "order_id",
  ...ADDRESS_FIELDS.map((f) => `origin_${f.key}`),
];
export const DESTINATION_KEYS = [
  "id",
  "order_id",
  ...ADDRESS_FIELDS.map((f) => `destination_${f.key}`),
];
// ── ──────────────────────────────────────────────────────
export default function EditItemModal({
  onClose,
  tab,
  item,
  onSave,
}: {
  onClose: () => void;
  tab: "vehicle" | "origin" | "destination";
  item: any;
  onSave: (data: any) => Promise<void>;
}) {
  // ── ──────────────────────────────────────────────────────

  const [isLoading, setIsLoading] = useState(false);

  const slice = (obj: any, keys: string[]) =>
    Object.fromEntries(keys.map((k) => [k, obj[k]]));

  const tabData = {
    vehicle: slice(item, VEHICLE_KEYS),
    origin: slice(item, ORIGIN_KEYS),
    destination: slice(item, DESTINATION_KEYS),
  }[tab];

  const [form, setForm] = useState(tabData);

  // ── ──────────────────────────────────────────────────────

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
    <>
      <div className="overlay">
        <div
          className="modal-box bg-white p-4"
          onClick={(e) => e.stopPropagation()}
        >
          <SectionCard
            title=""
            className="mb-0 border-0 shadow-none"
            actions={
              <>
                <div className="d-flex justify-content-end gap-2">
                  <SecondaryButton
                    label="Cancel"
                    icon="bi-x-lg"
                    onClick={onClose}
                  />
                  <PrimaryButton
                    label={isLoading ? "Saving..." : "Save Changes"}
                    icon={isLoading ? "bi-hourglass-split" : "bi-check-lg"}
                    onClick={handleSave}
                    disabled={isLoading}
                  />
                </div>
              </>
            }
          >
            {tab === "vehicle" && (
              <VehicleInfo data={form} onChange={setForm} />
            )}
            {tab === "origin" && (
              <AddressBlock
                key="origin"
                title="Edit Item Origin"
                prefix="origin"
                data={form}
                onChange={setForm}
              />
            )}
            {tab === "destination" && (
              <AddressBlock
                key="destination"
                title="Edit Item Destination"
                prefix="destination"
                data={form}
                onChange={setForm}
              />
            )}
          </SectionCard>
        </div>{" "}
      </div>
    </>
  );
}
