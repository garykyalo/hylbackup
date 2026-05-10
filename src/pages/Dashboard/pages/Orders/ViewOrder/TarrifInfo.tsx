import { useState } from "react";
import { SectionCard } from "../../../components/UIElements";
import { InfoField, fmt } from "../OrderUtils";
import { InlineEditActions } from "../../../components/EditButtons";

const inputStyle: React.CSSProperties = {
  width: "100%",
  fontSize: 13,
  padding: "5px 8px",
  border: "0.5px solid #dee2e6",
  borderRadius: 6,
  outline: "none",
  color: "#1a3a5c",
};

const FieldInput = ({
  label,
  value,
  onChange,
  disabled,
}: {
  label: string;
  value: string;
  onChange?: (v: string) => void;
  disabled?: boolean;
}) => (
  <div>
    <div style={{ fontSize: 11, color: "#6c757d", marginBottom: 4 }}>
      {label}
    </div>
    <input
      type="number"
      style={{
        ...inputStyle,
        background: disabled ? "#f8f9fa" : "#fff",
        color: disabled ? "#6c757d" : "#1a3a5c",
      }}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      disabled={disabled}
    />
  </div>
);

export default function TariffInfo({
  order,
  onSave,
}: {
  order: any;
  onSave: (data: any) => Promise<void>;
}) {
  const [editing, setEditing] = useState(false);
  const [local, setLocal] = useState({ total_tariff: "", carrier_pay: "" });
  const handleEdit = () => {
    if (!editing)
      setLocal({
        total_tariff: order.total_tariff ?? "",
        carrier_pay: order.carrier_pay ?? "",
      });
    setEditing((e) => !e);
  };

  const brokerPreview = (
    parseFloat(local.total_tariff || "0") - parseFloat(local.carrier_pay || "0")
  ).toFixed(2);
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async () => {
    setIsLoading(true);
    try {
      const data = {
        order_id: order.id,
        total_tariff: parseFloat(local.total_tariff),
        carrier_pay: parseFloat(local.carrier_pay),
        broker_fee:
          parseFloat(local.total_tariff) - parseFloat(local.carrier_pay),
      };
      await onSave(data);
      setEditing(false);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <SectionCard
      title="Tariffs"
      actions={
        <InlineEditActions
          isEditing={editing}
          onClick={handleEdit}
          onSave={handleSave}
          isLoading={isLoading}
        />
      }
    >
      <div className="row g-3">
        <div className="col-4">
          {editing ? (
            <FieldInput
              label="Total Tariff"
              value={local.total_tariff}
              onChange={(v) => setLocal((p) => ({ ...p, total_tariff: v }))}
            />
          ) : (
            <InfoField
              label="Total Tariff"
              value={fmt(order.total_tariff)}
              bold
            />
          )}
        </div>
        <div className="col-4">
          {editing ? (
            <FieldInput
              label="Carrier Pay"
              value={local.carrier_pay}
              onChange={(v) => setLocal((p) => ({ ...p, carrier_pay: v }))}
            />
          ) : (
            <InfoField
              label="Carrier Pay"
              value={fmt(order.carrier_pay)}
              bold
            />
          )}
        </div>
        <div className="col-4">
          {editing ? (
            <FieldInput label="Broker Fee" value={brokerPreview} disabled />
          ) : (
            <InfoField label="Broker Fee" value={fmt(order.broker_fee)} bold />
          )}
        </div>
      </div>
    </SectionCard>
  );
}
