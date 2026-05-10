import { SectionCard } from "../../../components/UIElements";
import { InfoField } from "../OrderUtils";
import { EditAction } from "../../../components/EditButtons";

const get = (item: any, prefix: string, field: string) =>
  item[`${prefix}_${field}`] ?? "—";

export default function LocationCard({
  order,
  prefix,
  label,
  onClick,
}: {
  order: any;
  prefix: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <SectionCard title={label} actions={<EditAction onClick={onClick} />}>
      <InfoField label="Contact" value={get(order, prefix, "contact")} bold />
      <InfoField label="Phone" value={get(order, prefix, "phone")} />
      <InfoField
        label="City"
        value={`${get(order, prefix, "city")}, ${get(order, prefix, "state")} ${get(order, prefix, "zip")}`}
      />
    </SectionCard>
  );
}
