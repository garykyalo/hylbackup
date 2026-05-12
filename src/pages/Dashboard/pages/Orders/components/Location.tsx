import { SectionCard } from "../../../components/UIElements";
import { InfoField } from "../OrderUtils";
import { EditAction } from "../../../components/EditButtons";

export default function LocationCard({
  address,
  contact,
  phone,
  label,
  onClick,
}: {
  address: any;
  contact: string;
  phone: string;
  label: string;

  onClick: () => void;
}) {
  return (
    <SectionCard title={label} actions={<EditAction onClick={onClick} />}>
      <InfoField label="Contact" value={contact} bold />
      <InfoField label="Phone" value={phone} />
      <InfoField
        label="City"
        value={`${address.city}, ${address.state} ${address.zip}`}
      />
    </SectionCard>
  );
}
