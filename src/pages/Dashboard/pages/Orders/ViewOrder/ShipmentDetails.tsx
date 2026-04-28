import { DataState } from "../../../components/LoadState";
import { useOrderById } from "../../../Context";
import { useParams } from "react-router-dom";
import { SectionCard } from "../../../components/UIElements";

const fmt = (n: number | null | undefined) =>
  n != null
    ? "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2 })
    : "—";

const InfoField = ({
  label,
  value,
  bold = false,
}: {
  label: string;
  value: string;
  bold?: boolean;
}) => (
  <div>
    <div
      className="text-muted"
      style={{ fontSize: "11px", marginBottom: "2px" }}
    >
      {label}
    </div>
    <div
      className={bold ? "fw-semibold" : "fw-medium"}
      style={{ fontSize: bold ? "15px" : "14px", color: "#1a3a5c" }}
    >
      {value ?? "—"}
    </div>
  </div>
);

export default function ShipmentDetails() {
  const { orderid } = useParams();
  const { order, isLoading } = useOrderById(orderid!);

  if (isLoading || !order)
    return <DataState isLoading={isLoading} data={order} title="Order" />;

  const shipperAddress = (shipper: any) =>
    `${shipper.billing_street}, ${shipper.billing_city}, ${shipper.billing_state} ${shipper.billing_zip}, ${shipper.billing_country}`;
  const address = shipperAddress(order.shippers);
  const details = [
    { label: "Customer", value: order.shippers?.name },
    { label: "Origin", value: order.origin_address },
    { label: "Destination", value: order.destination_address },
    { label: "Transport Type", value: order.transport_type },
    { label: "Source", value: order.source },
    { label: "Billing Address", value: address },
  ];

  const financials = [
    { label: "Total Tariff", value: fmt(order.total_tariff) },
    { label: "Carrier Pay", value: fmt(order.carrier_pay) },
    { label: "Broker Fee", value: fmt(order.broker_fee) },
  ];

  return (
    <SectionCard title="Shipment Details">
      <div className="row g-3 mb-3">
        {details.map((f) => (
          <div className="col-6 col-md-4" key={f.label}>
            <InfoField label={f.label} value={f.value} />
          </div>
        ))}
      </div>
      <hr className="my-3" />
      <div className="row g-3">
        {financials.map((f) => (
          <div className="col-4" key={f.label}>
            <InfoField label={f.label} value={f.value} bold />
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
