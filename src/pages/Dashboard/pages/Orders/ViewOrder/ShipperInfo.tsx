import { SectionCard } from "../../../components/UIElements";
import { InfoField } from "../OrderUtils";

export default function ShipperInfo({ order }: { order: any }) {
  const shipperAddress = (shipper: any) =>
    `${shipper.billing_street}, ${shipper.billing_city}, ${shipper.billing_state} ${shipper.billing_zip}, ${shipper.billing_country}`;
  const address = shipperAddress(order.shippers);
  const shipperdetails = [
    { label: "Customer", value: order.shippers?.name },
    { label: "Company Name", value: order.shippers?.company_name },
    { label: "Billing Address", value: address },
  ];

  return (
    <>
      <div className="col-6">
        <SectionCard title="Shipment Details">
          {shipperdetails.map((f) => (
            <div className="mb-2" key={f.label}>
              <InfoField label={f.label} value={f.value} />
            </div>
          ))}
        </SectionCard>
      </div>
    </>
  );
}
