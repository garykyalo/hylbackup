import { useState } from "react";
import { SectionCard } from "../../../components/UIElements";
import { SegmentedControl } from "../../../../../UIElements/SegmentCOntrol";
import { Badge } from "../../../../../UIElements/Badge";
import { InlineEditActions } from "../../../components/EditButtons";
import { useAuth } from "../../../../Auth/AuthContext";

export default function OtherInfoCard({
  order,
  onSave,
}: {
  order: any;
  onSave: (data: any) => Promise<void>;
}) {
  const { profile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState({
    is_lead: order.is_lead ? "yes" : "no",
    agreement_type: order.agreement_type ?? "COD",
    commission_paid: order.commission_paid ? "yes" : "no",
  });

  const handleEdit = () => {
    if (!editing)
      setForm({
        is_lead: order.is_lead ? "yes" : "no",
        agreement_type: order.agreement_type ?? "COD",
        commission_paid: order.commission_paid ? "yes" : "no",
      });
    setEditing((e) => !e);
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      await onSave({
        order_id: order.id,
        is_lead: form.is_lead === "yes",
        agreement_type: form.agreement_type,
        commission_paid: form.commission_paid === "yes",
      });
      setEditing(false);
    } finally {
      setIsLoading(false);
    }
  };

  // ── view values ───────────────────────────────────────────────────────────
  const isLead = order.is_lead ? "yes" : "no";
  const agreementType = order.agreement_type ?? "COD";
  const commissionPaid = order.commission_paid ? "yes" : "no";

  return (
    <SectionCard
      title="Other Info"
      actions={
        <InlineEditActions
          isLoading={isLoading}
          isEditing={editing}
          onClick={handleEdit}
          onSave={handleSave}
        />
      }
    >
      {editing ? (
        // ── Edit: vertical layout ───────────────────────────────────────────
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: 12, color: "#6c757d" }}>
              Was it a lead?
            </span>
            <SegmentedControl
              options={[
                { label: "Yes", value: "yes" },
                { label: "No", value: "no" },
              ]}
              value={form.is_lead}
              onChange={(v) => setForm((p) => ({ ...p, is_lead: v }))}
              semantic
            />
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: 12, color: "#6c757d" }}>
              Agreement type
            </span>
            <SegmentedControl
              options={[
                { label: "COD", value: "COD" },
                { label: "Complex", value: "COMPLEX" },
              ]}
              value={form.agreement_type}
              onChange={(v) => setForm((p) => ({ ...p, agreement_type: v }))}
            />
          </div>

          {profile?.role === "admin" && (
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: 12, color: "#6c757d" }}>
                Commission Paid?
              </span>
              <SegmentedControl
                options={[
                  { label: "Yes", value: "yes" },
                  { label: "No", value: "no" },
                ]}
                value={form.commission_paid}
                onChange={(v) => setForm((p) => ({ ...p, commission_paid: v }))}
                semantic
              />
            </div>
          )}
        </div>
      ) : (
        // ── View: horizontal grid ───────────────────────────────────────────
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              profile?.role === "admin" ? "1fr 1fr 1fr" : "1fr 1fr",
            gap: 20,
          }}
        >
          <div>
            <div style={{ fontSize: 11, color: "#6c757d", marginBottom: 8 }}>
              Was it a lead?
            </div>
            <Badge
              label={isLead === "yes" ? "Yes" : "No"}
              color={isLead === "yes" ? "success" : "danger"}
            />
          </div>

          <div>
            <div style={{ fontSize: 11, color: "#6c757d", marginBottom: 8 }}>
              Agreement type
            </div>
            <Badge label={agreementType} color="neutral" />
          </div>

          {profile?.role === "admin" && (
            <div>
              <div style={{ fontSize: 11, color: "#6c757d", marginBottom: 8 }}>
                Commission Paid?
              </div>
              <Badge
                label={commissionPaid === "yes" ? "Yes" : "No"}
                color={commissionPaid === "yes" ? "success" : "danger"}
              />
            </div>
          )}
        </div>
      )}
    </SectionCard>
  );
}
