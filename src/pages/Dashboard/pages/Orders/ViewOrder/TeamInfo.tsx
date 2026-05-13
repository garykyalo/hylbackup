import { SectionCard } from "../../../components/UIElements";
import { useState } from "react";
import { useAuth } from "../../../../../pages/Auth/AuthContext";
import { useTeamsContext } from "../../../../../Helpers/Agents";

export default function TeamInfo({
  order,
  onSave,
  saving,
}: {
  order: any;
  onSave: (data: any) => Promise<void>;
  saving: boolean;
}) {
  const { profile } = useAuth();
  const isAdmin = profile?.role === "admin";

  const [showSelect, setShowSelect] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState<string>(order.team_id || "");

  const { data: teams } = useTeamsContext();

  const handleSave = async () => {
    await onSave({
      order_id: order.id,
      team_id: selectedTeam ? Number(selectedTeam) : null,
    });
    setShowSelect(false);
  };

  return (
    <SectionCard
      title="TEAM"
      actions={
        isAdmin && (
          <button
            className="btn btn-sm btn-outline-secondary"
            onClick={() => setShowSelect(true)}
            disabled={saving}
          >
            {order.team ? "Change" : "Assign"}
          </button>
        )
      }
    >
      <p className="mb-0 fw-medium">{order.team?.name || "No Team"}</p>

      {showSelect && (
        <div className="mt-3">
          <select
            className="form-select"
            value={selectedTeam}
            onChange={(e) => setSelectedTeam(e.target.value)}
            disabled={saving}
            autoFocus
          >
            <option value="">No Team</option>
            {teams?.map((team) => (
              <option key={team.id} value={team.id}>
                {team.name}
              </option>
            ))}
          </select>
          <div className="d-flex gap-2 mt-2">
            <button
              className="btn btn-sm btn-primary"
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? "Saving..." : "Save"}
            </button>
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => setShowSelect(false)}
              disabled={saving}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </SectionCard>
  );
}
