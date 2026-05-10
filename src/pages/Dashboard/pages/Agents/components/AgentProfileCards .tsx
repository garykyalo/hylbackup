import { SectionCard } from "../../../components/UIElements";

export default function AgentProfileCards({
  teamName,
  agentData,
  orderCount,
}: {
  teamName: string;
  agentData: any;
  orderCount: number;
}) {
  // ──────────────────────────────────────────────────────────────────
  return (
    <div className="row g-3">
      {/* Personal Info */}
      <div className="col-md-6">
        <SectionCard title="Agent Info">
          <Field label="Name" icon="bi-person" value={agentData.name} />
          <Field label="Email" icon="bi-envelope" value={agentData.email} />
          <Field
            label="Phone"
            icon="bi-telephone"
            value={agentData.phonenumber ?? "—"}
          />
          <Field
            label="Joined"
            icon="bi-calendar"
            value={new Date(agentData.join_date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          />
        </SectionCard>
      </div>
      {/* Account */}
      <div className="col-md-6">
        <SectionCard title="Other Details">
          <Field label="Role" icon="bi-shield" value={agentData.role} />
          <Field label="Status" icon="bi-activity" value={agentData.status} />
          <Field label="Team" icon="bi-people" value={teamName} />
          <Field label="Orders" icon="bi-box-seam" value={`${orderCount} `} />
        </SectionCard>
      </div>
    </div>
  );
}

const Field = ({
  label,
  icon,
  value,
}: {
  label: string;
  icon: string;
  value: string;
}) => (
  <div
    className="d-flex justify-content-between align-items-center py-2"
    style={{ borderBottom: "0.5px solid #f3f4f6" }}
  >
    <span
      className="d-flex align-items-center gap-2 text-muted"
      style={{ fontSize: 13 }}
    >
      <i className={`bi ${icon}`} /> {label}
    </span>
    <span style={{ fontSize: 13, fontWeight: 500 }}>{value}</span>
  </div>
);
