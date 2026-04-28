import { SectionCard, FormRow } from "../../../components/UIElements";
import { useState } from "react";
export const ADDRESS_FIELDS = [
  {
    key: "address",
    label: "Address",
    placeholder: "e.g. 123 Main St",
    required: true,
  },
  { key: "city", label: "City", placeholder: "e.g. Boston", required: true },
  { key: "state", label: "State", placeholder: "e.g. MA", required: true },
  { key: "zip", label: "Zip", placeholder: "e.g. 02101", required: true },
  {
    key: "contact",
    label: "Contact",
    placeholder: "e.g. John Doe",
    required: true,
  },
  {
    key: "phone",
    label: "Phone",
    placeholder: "e.g. 555-000-1234",
    required: true,
  },
];

export default function AddressBlock({
  title,
  prefix,
  data,
  onChange,
}: {
  title: string;
  prefix: "origin" | "destination";
  data: any;
  onChange?: (data: any) => void;
}) {
  return (
    <SectionCard title={title}>
      {ADDRESS_FIELDS.map(({ key, label, placeholder, required }) => (
        <FormRow key={key} label={`${label}${required ? " *" : ""}`}>
          <input
            className="form-control"
            placeholder={placeholder}
            value={data[`${prefix}_${key}`] ?? ""}
            onChange={(e) =>
              onChange?.({ ...data, [`${prefix}_${key}`]: e.target.value })
            }
          />
        </FormRow>
      ))}
    </SectionCard>
  );
}

// ────────────Specific for Item Addresses ──────────────────────────────────────

export function ItemAddressStep({
  title,
  prefix,
  data,
  onChange,
  orderAddress,
}: {
  title: string;
  prefix: "origin" | "destination";
  data: any;
  onChange: (data: any) => void;
  orderAddress?: any;
}) {
  const [useOrder, setUseOrder] = useState<boolean | null>(null);
  const prefill = () =>
    onChange({
      ...data,
      ...Object.fromEntries(
        ADDRESS_FIELDS.map(({ key }) => [
          `${prefix}_${key}`,
          orderAddress[key],
        ]),
      ),
    });

  const handleToggle = (value: boolean) => {
    setUseOrder(value);
    if (value) prefill();
  };

  return (
    <>
      {orderAddress && (
        <FormRow label={`Use order ${prefix} address?`}>
          <div
            className="d-flex gap-0"
            style={{
              border: "1px solid #dee2e6",
              borderRadius: "8px",
              overflow: "hidden",
              width: "fit-content",
            }}
          >
            {[
              { label: "Yes", value: true },
              { label: "No", value: false },
            ].map(({ label, value }) => {
              const active = useOrder === value;
              const activeColor = value ? "#198754" : "#dc3545";
              return (
                <button
                  key={label}
                  type="button"
                  className="btn btn-sm px-4"
                  style={{
                    fontSize: "13px",
                    fontWeight: 500,
                    borderRadius: 0,
                    border: "none",
                    backgroundColor: active ? activeColor : "#fff",
                    color: active ? "#fff" : "#495057",
                    transition: "all 0.15s ease",
                  }}
                  onClick={() => handleToggle(value)}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </FormRow>
      )}

      {useOrder !== null && (
        <AddressBlock
          title={title}
          prefix={prefix}
          data={data}
          onChange={onChange}
        />
      )}
    </>
  );
}

//────────── Pick address for item prefilling─────────────────────────
export const pickAddress = (data: any, prefix: "origin" | "destination") =>
  Object.fromEntries(
    ADDRESS_FIELDS.map(({ key }) => [key, data[`${prefix}_${key}`]]),
  );
