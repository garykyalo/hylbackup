import { SectionCard } from "../../../components/UIElements";
import { InfoField } from "../OrderUtils";

export default function ShipperInfo({ client }: { client: any }) {
  const shipperAddress = (clientaddress: any) =>
    `${clientaddress.street}, ${clientaddress.city}, ${clientaddress.state} ${clientaddress.zip}, ${clientaddress.country}`;
  const address = shipperAddress(client?.address);
  const shipperdetails = [
    { label: "Customer", value: client.name },
    { label: "Company Name", value: client.company_name },
    { label: "Billing Address", value: address },
  ];

  return (
    <>
      <SectionCard title="Shipment Details">
        {shipperdetails.map((f) => (
          <div className="mb-2" key={f.label}>
            <InfoField label={f.label} value={f.value} />
          </div>
        ))}
      </SectionCard>
    </>
  );
}
