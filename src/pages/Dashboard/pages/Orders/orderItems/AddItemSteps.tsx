import { useState } from "react";
import AddressBlock from "../AddOrder/AddressBlock";
import { FormRow } from "../../../components/UIElements";
export default function ItemAddressStep({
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
      [prefix]: orderAddress.address,
      [`${prefix}_contact`]: orderAddress.contact,
      [`${prefix}_phone`]: orderAddress.phone,
    });

  const handleToggle = (value: boolean) => {
    setUseOrder(value);
    if (value) prefill();
  };
  console.log("data in the step", data);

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
          data={{
            address: data[prefix],
            contact: data[`${prefix}_contact`],
            phone: data[`${prefix}_phone`],
          }}
          onChange={(updated) =>
            onChange({
              ...data,
              [prefix]: updated.address,
              [`${prefix}_contact`]: updated.contact,
              [`${prefix}_phone`]: updated.phone,
            })
          }
        />
      )}
    </>
  );
}
