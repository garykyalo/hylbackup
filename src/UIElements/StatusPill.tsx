import { statusColors } from "./Badge";
export const StatusPill = ({
  active,
  isEditing,
  onToggle,
}: {
  active: boolean;
  isEditing?: boolean;
  onToggle?: (value: boolean) => void;
}) => {
  if (isEditing) {
    return (
      <div className="d-flex gap-2">
        <button
          className={`btn btn-sm ${active ? "btn-outline-danger" : "btn-outline-success"}`}
          style={{ fontSize: 12, borderRadius: 20 }}
          onClick={() => onToggle?.(!active)}
          type="button"
        >
          {active ? "Disable" : "Activate"}
        </button>
      </div>
    );
  }

  const s = active ? statusColors.success : statusColors.danger;
  return (
    <span className="badge" style={{ background: s.bg, color: s.color }}>
      {active ? "Active" : "Inactive"}
    </span>
  );
};
