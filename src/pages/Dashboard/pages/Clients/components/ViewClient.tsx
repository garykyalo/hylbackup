import { InfoField } from "../../Orders/OrderUtils";

export default function ViewClient({
  client,
  onEdit,
}: {
  client: any;
  onEdit: () => void;
}) {
  const shipperAddress = (shipper: any) =>
    `${shipper.addresses.street}, ${shipper.addresses.city}, ${shipper.addresses.state} ${shipper.addresses.zip}, ${shipper.addresses.country}`;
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
      <div className="row">
        {shipperdetails.map((f) => (
          <div className="mb-2 col-6" key={f.label}>
            <InfoField label={f.label} value={f.value} />
          </div>
        ))}
      </div>
    </>
  );
}
