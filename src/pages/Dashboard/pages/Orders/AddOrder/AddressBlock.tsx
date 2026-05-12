import { SectionCard, FormRow } from "../../../components/UIElements";

export const ADDRESS_FIELDS = [
  {
    key: "street",
    label: "Address",
    placeholder: "e.g. 123 Main St",
    required: true,
  },
  { key: "city", label: "City", placeholder: "e.g. Boston", required: true },
  { key: "state", label: "State", placeholder: "e.g. MA", required: true },
  { key: "zip", label: "Zip", placeholder: "e.g. 02101", required: true },
];

export const CONTACT_FIELDS = [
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
  data,
  onChange,
}: {
  title: string;
  data: { address: any; contact: string; phone: string };
  onChange?: (data: any) => void;
}) {
  return (
    <SectionCard title={title}>
      {ADDRESS_FIELDS.map(({ key, label, placeholder, required }) => (
        <FormRow key={key} label={`${label}${required ? " *" : ""}`}>
          <input
            className="form-control"
            placeholder={placeholder}
            value={data.address?.[key] ?? ""}
            onChange={(e) =>
              onChange?.({
                ...data,
                address: { ...data.address, [key]: e.target.value },
              })
            }
          />
        </FormRow>
      ))}
      {CONTACT_FIELDS.map(({ key, label, placeholder, required }) => (
        <FormRow key={key} label={`${label}${required ? " *" : ""}`}>
          <input
            className="form-control"
            placeholder={placeholder}
            value={data[key as "contact" | "phone"] ?? ""}
            onChange={(e) => onChange?.({ ...data, [key]: e.target.value })}
          />
        </FormRow>
      ))}
    </SectionCard>
  );
}
