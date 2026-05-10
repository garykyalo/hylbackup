import { statusColors } from "../../../../../UIElements/Badge";

const statusBadge = {
  active: { label: "Active", color: statusColors.success },
  disabled: { label: "Disabled", color: statusColors.gray },
};

export const TeamsColumns = (
  onManage: (team: any) => void,
  agents: any[],
): {
  header: string;
  render: (team: any) => React.ReactNode;
}[] => [
  { header: "Name", render: (team) => team.name ?? "—" },
  { header: "Phone", render: (team) => team.phone ?? "—" },
  {
    header: "Members",
    render: (team) => agents.filter((a) => a.team_id === team.id).length,
  },
  {
    header: "Status",
    render: (team) => {
      const s = statusBadge[team.is_active ? "active" : "disabled"];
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
    header: "",
    render: (team) => (
      <button
        className="btn btn-sm btn-outline-secondary"
        style={{ fontSize: "12px" }}
        onClick={() => onManage(team)}
      >
        Manage
      </button>
    ),
  },
];
