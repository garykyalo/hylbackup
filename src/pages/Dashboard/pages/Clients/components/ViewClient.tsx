import { SecondaryButton, SectionCard } from "../../../components/UIElements";
import { InfoField } from "../../Orders/OrderUtils";

export default function ViewClient({
  client,
  onEdit,
}: {
  client: any;
  onEdit: () => void;
}) {
  const shipperAddress = (shipper: any) =>
    `${shipper.billing_street}, ${shipper.billing_city}, ${shipper.billing_state} ${shipper.billing_zip}, ${shipper.billing_country}`;
  const address = shipperAddress(client);
  const shipperdetails = [
    { label: "Customer", value: client.name },
    { label: "Company Name", value: client.company_name },
    { label: "Email", value: client.email },
    { label: "Phone", value: client.phone },
    { label: "Assigned Agent", value: client.agents?.name },
    { label: "Billing Address", value: address },
  ];

  return (
    <>
      <SectionCard
        title="Shipment Details"
        actions={
          <SecondaryButton
            label="Edit Client"
            icon="bi-pencil"
            onClick={onEdit}
          />
        }
      >
        <div className="row">
          {shipperdetails.map((f) => (
            <div className="mb-2 col-6" key={f.label}>
              <InfoField label={f.label} value={f.value} />
            </div>
          ))}
        </div>
      </SectionCard>
    </>
  );
}
