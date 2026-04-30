import { useState } from "react";
import { SectionCard } from "../../../components/UIElements";
import { SegmentedControl } from "../../../../../UIElements/SegmentCOntrol";
import { Badge } from "../../../../../UIElements/Badge";
import { InlineEditActions } from "../OrderUtils";

export default function OtherInfoCard({
  order,
  onSave,
}: {
  order: any;
  onSave: (data: any) => Promise<void>;
}) {
  // ──────────────────────────────────────────────────────────────────────────────
  const [editing, setEditing] = useState(false);
  const [localLead, setLocalLead] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [localAgreement, setLocalAgreement] = useState<string | null>(null);

  const isLead = localLead ?? (order.is_lead ? "yes" : "no");
  const agreementType = localAgreement ?? order.agreement_type ?? "COD";
  console.log("here", agreementType, isLead);

  const handleSave = async () => {
    setIsLoading(true);
    try {
      const data = {
        order_id: order.id,
        is_lead: isLead,
        agreement_type: agreementType,
      };
      await onSave(data);
    } finally {
      setIsLoading(false);
      setLocalLead(null);
      setLocalAgreement(null);
      setEditing(false);
    }
  };

  // ───────────────────────────────────────────────────────────────────────────────
  return (
    <SectionCard
      title="Other Info"
      actions={
        <InlineEditActions
          isLoading={isLoading}
          isEditing={editing}
          onClick={() => setEditing((e) => !e)}
          onSave={handleSave}
        />
      }
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div>
          <div style={{ fontSize: 11, color: "#6c757d", marginBottom: 8 }}>
            Was it a lead?
          </div>
          {editing ? (
            <SegmentedControl
              options={[
                { label: "Yes", value: "yes" },
                { label: "No", value: "no" },
              ]}
              value={localLead ?? isLead}
              onChange={setLocalLead}
              semantic
            />
          ) : (
            <Badge
              label={isLead === "yes" ? "Yes" : "No"}
              color={isLead === "yes" ? "success" : "danger"}
            />
          )}
        </div>
        <div>
          <div style={{ fontSize: 11, color: "#6c757d", marginBottom: 8 }}>
            Agreement type
          </div>
          {editing ? (
            <SegmentedControl
              options={[
                { label: "COD", value: "COD" },
                { label: "Complex", value: "COMPLEX" },
              ]}
              value={localAgreement ?? agreementType}
              onChange={setLocalAgreement}
            />
          ) : (
            <Badge label={agreementType} color="neutral" />
          )}
        </div>
      </div>
    </SectionCard>
  );
}
