import { useEffect } from "react";
import { SectionCard, FormRow } from "../../../components/UIElements";

export default function PaymentInfo({
  data,
  onChange,
}: {
  data: any;
  onChange?: (data: any) => void;
}) {
  const field = (key: string) => ({
    value: data[key] ?? "",
    onChange: (e: any) => onChange?.({ ...data, [key]: e.target.value }),
  });

  const brokerFee =
    parseFloat(data.total_tariff || "0") - parseFloat(data.carrier_pay || "0");
  const brokerFeeDisplay =
    isNaN(brokerFee) || brokerFee < 0 ? "—" : `$${brokerFee.toFixed(2)}`;

  useEffect(() => {
    if (!isNaN(brokerFee) && brokerFee >= 0) {
      onChange?.({ ...data, broker_fee: brokerFee });
    }
  }, [brokerFee]);

  return (
    <SectionCard title="Financials">
      <FormRow label="Total Tariff ($) *" col="col-md-4">
        <input
          className="form-control"
          type="number"
          placeholder="0.00"
          required
          {...field("total_tariff")}
        />
      </FormRow>

      <FormRow label="Carrier Pay ($)" col="col-md-4">
        <input
          className="form-control"
          type="number"
          placeholder="0.00"
          {...field("carrier_pay")}
        />
      </FormRow>

      <FormRow label="Broker Fee" col="col-md-4">
        <div
          className="form-control bg-light text-muted"
          style={{ pointerEvents: "none" }}
        >
          {brokerFeeDisplay}
        </div>
      </FormRow>
    </SectionCard>
  );
}
