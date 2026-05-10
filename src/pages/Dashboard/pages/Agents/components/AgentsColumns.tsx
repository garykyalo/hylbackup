import { statusColors } from "../../../../../UIElements/Badge";
const statusBadge = {
  active: { label: "Active", color: statusColors.success },
  pending: { label: "Pending Invite", color: statusColors.warning },
  disabled: { label: "Disabled", color: statusColors.gray },
};

const roleBadge = {
  admin: { label: "Admin", color: statusColors.orange },
  agent: { label: "Agent", color: statusColors.neutral },
};

export const AgentsColumns = (
  onManage: (agent: any) => void,
): {
  header: string;
  render: (agent: any) => React.ReactNode;
}[] => [
  { header: "Name", render: (agent) => agent.name ?? "—" },
  { header: "Email", render: (agent) => agent.email },
  { header: "Phone", render: (agent) => agent.phonenumber ?? "—" },
  {
    header: "Role",

    render: (agent) => {
      const r =
        roleBadge[agent.role as keyof typeof roleBadge] ?? roleBadge.agent;
      return (
        <span
          className="badge"
          style={{ background: r.color.bg, color: r.color.color }}
        >
          {r.label}
        </span>
      );
    },
  },
  {
    header: "Status",
    render: (agent) => {
      const s =
        statusBadge[agent.status as keyof typeof statusBadge] ??
        statusBadge.pending;
      return (
        <span
          className="badge"
          style={{ background: s.color.bg, color: s.color.color }}
        >
          {s.label}
        </span>
      );
    },
  },
  {
    header: "Team",
    render: (agent) =>
      agent.teams?.name ?? <span className="text-muted">Not Assigned</span>,
  },
  {
    header: "",
    render: (agent) => (
      <button
        className="btn btn-sm btn-outline-secondary"
        style={{ fontSize: "12px" }}
        onClick={() => onManage(agent)}
      >
        Manage
      </button>
    ),
  },
];
