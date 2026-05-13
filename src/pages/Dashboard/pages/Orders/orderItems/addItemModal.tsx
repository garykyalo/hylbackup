import { useState } from "react";
import { SectionCard, SecondaryButton } from "../../../components/UIElements";

import StepFlow, { FlowStep } from "../AddOrder/StepsWrapper";
import VehicleInfo from "./VehicleInfo";
import ItemAddressStep from "./AddItemSteps";
import { validateAddress, validateVehicleInfo } from "../OrderUtils";
import { FormFieldType } from "../AddOrder/FormField";
import { getAddress } from "../OrderUtils";

// ─────────────────────────────────────────────────────────────────────────────
export default function AddOrderItem({
  orderOrigin,
  orderDestination,

  onSave,
  onClose,
  isLoading = false,
}: {
  onSave: (item: FormFieldType["order_items"][number]) => void;
  onClose: () => void;
  orderOrigin: any;
  orderDestination: any;
  isLoading?: boolean;
}) {
  const [draft, setDraft] = useState({});

  const steps: FlowStep[] = [
    {
      validate: () => validateVehicleInfo(draft),
      content: <VehicleInfo data={draft} onChange={setDraft} />,
    },
    {
      validate: () => validateAddress(getAddress(draft, "origin")),
      content: (
        <ItemAddressStep
          key="origin"
          title="Item Pickup"
          prefix="origin"
          data={draft}
          onChange={setDraft}
          orderAddress={orderOrigin}
        />
      ),
    },
    {
      validate: () => validateAddress(getAddress(draft, "destination")),
      content: (
        <ItemAddressStep
          key="destination"
          title="Item Destination"
          prefix="destination"
          data={draft}
          onChange={setDraft}
          orderAddress={orderDestination}
        />
      ),
    },
  ];

  return (
    <div className="overlay">
      <div
        className="modal-box bg-white p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <SectionCard
          title="Add Order Item"
          className="mb-0 border-0 shadow-none"
          actions={
            <SecondaryButton
              label="Cancel"
              icon="bi-x-circle"
              onClick={onClose}
            />
          }
        >
          <StepFlow
            steps={steps}
            onSubmit={async () => onSave(draft)}
            submitLabel="Add Item"
            contentWidth="col-12"
            isSubmitting={isLoading}
          />
        </SectionCard>
      </div>
    </div>
  );
}
