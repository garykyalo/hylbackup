import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { useAgentsContext, useTeamsContext } from "../../../../Helpers/Agents";
import { SectionCard } from "../../components/UIElements";
import { AgentsColumns } from "../Agents/components/AgentsColumns";
import TableLayout from "../../components/TableLayout";
import { statusColors } from "../../../../UIElements/Badge";
import { useAction } from "../../../../Helpers/utils";
import { InlineEditActions } from "../../components/EditButtons";

// ──────────────────────────────────────────────────────────────────

const memberColumns = AgentsColumns(() => {}).filter((col) =>
  ["Name", "Status"].includes(col.header),
);

const fields = [
  { label: "Name", icon: "bi-person", key: "name", type: "text" },
  { label: "Phone", icon: "bi-telephone", key: "phone", type: "text" },
  { label: "Status", icon: "bi-circle", key: "is_active", type: "boolean" },
];

// ──────────────────────────────────────────────────────────────────

const StatusPill = ({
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

// ──────────────────────────────────────────────────────────────────

export default function ViewTeam() {
  const navigate = useNavigate();
  const { teamid } = useParams();

  const { handleAction, loadingAction } = useAction(["teams"]);
  const isSaving = loadingAction === "saving";

  const { data: teams = [] } = useTeamsContext();
  const { data: agents = [] } = useAgentsContext();

  const team = teams.find((t) => t.id === Number(teamid));
  const members = agents.filter((a) => a.team === Number(teamid));

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    name: team?.name ?? "",
    phone: team?.phone ?? "",
    is_active: team?.is_active ?? true,
  });

  if (!team) return <div>Team not found</div>;
  // ──────────────────────────────────────────────────────────────────

  const handleSave = async () => {
    try {
      await handleAction("edit_team", form, "saving");
      setIsEditing(false);
    } catch (err: any) {
      // handle error if needed
    }
  };
  // ──────────────────────────────────────────────────────────────────
  const resetForm = () => {
    setForm({
      name: team.name,
      phone: team.phone ?? "",
      is_active: team.is_active,
    });
    setIsEditing(false);
  };

  return (
    <>
      <button
        className="btn btn-sm btn-outline-secondary mb-3 d-flex align-items-center gap-1"
        style={{ fontSize: "13px" }}
        onClick={() => navigate("/dashboard/teams")}
      >
        <i className="bi bi-arrow-left" /> Back to Teams
      </button>

      {/* Header Card */}
      <div
        className="card border shadow-sm mb-3"
        style={{ borderRadius: "12px" }}
      >
        <div className="card-body p-4">
          <h5 className="fw-semibold mb-1" style={{ color: "#1a3a5c" }}>
            {team.name}
          </h5>
          <div className="text-muted" style={{ fontSize: "13px" }}>
            <strong>Registered on:</strong>{" "}
            {new Date(team.created_at).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
            {" · "}
            <strong>Members:</strong> {members.length}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="row g-3">
        <div className="col-md-5">
          <SectionCard
            title="Team Info"
            actions={
              <InlineEditActions
                isEditing={isEditing}
                onClick={isEditing ? resetForm : () => setIsEditing(true)}
                onSave={handleSave}
                isLoading={isSaving}
              />
            }
          >
            {fields.map((f) => (
              <div
                key={f.key}
                className="d-flex justify-content-between align-items-center py-2"
                style={{ borderBottom: "0.5px solid #f3f4f6" }}
              >
                <span
                  className="d-flex align-items-center gap-2 text-muted"
                  style={{ fontSize: 13 }}
                >
                  <i className={`bi ${f.icon}`} /> {f.label}
                </span>

                {f.type === "boolean" ? (
                  <StatusPill
                    active={form.is_active}
                    isEditing={isEditing}
                    onToggle={(val) =>
                      setForm((p) => ({ ...p, is_active: val }))
                    }
                  />
                ) : isEditing ? (
                  <input
                    className="form-control form-control-sm"
                    style={{ maxWidth: 180 }}
                    value={form[f.key as keyof typeof form] as string}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, [f.key]: e.target.value }))
                    }
                  />
                ) : (
                  <span style={{ fontSize: 13, fontWeight: 500 }}>
                    {(form[f.key as keyof typeof form] as string) || "—"}
                  </span>
                )}
              </div>
            ))}
          </SectionCard>
        </div>

        <div className="col-md-7">
          <SectionCard title="Team Members">
            {members.length > 0 ? (
              <TableLayout rows={members} columns={memberColumns} />
            ) : (
              <p className="text-muted" style={{ fontSize: 13 }}>
                No members in this team.
              </p>
            )}
          </SectionCard>
        </div>
      </div>
    </>
  );
}
