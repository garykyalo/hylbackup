// EditAddressModal.tsx
import {
  SectionCard,
  SecondaryButton,
  PrimaryButton,
} from "../../../components/UIElements";
import AddressBlock from "../AddOrder/AddressBlock";
import { useState } from "react";
import { useAction } from "../../../../../Helpers/utils";

export default function EditAddressModal({
  onClose,
  tab,
  data,
  order,
}: {
  onClose: () => void;
  tab: "origin" | "destination";
  data: any;
  order: any;
}) {
  const [form, setForm] = useState(data);
  const { handleAction, loadingAction } = useAction(["orders"]);
  const isLoading = loadingAction === "save";

  const handleSave = async () => {
    const payload = {
      [tab]: form.address,
      [`${tab}_contact`]: form.contact,
      [`${tab}_phone`]: form.phone,
      id: order.id,
    };
    await handleAction("edit_order_address", payload, "save");
    onClose();
  };

  return (
    <div className="overlay">
      <div
        className="modal-box bg-white p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <SectionCard title="" className="mb-0 border-0 shadow-none">
          <AddressBlock
            title={tab === "origin" ? "Edit Origin" : "Edit Destination"}
            data={form}
            onChange={setForm}
          />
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
