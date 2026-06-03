import { useState } from "react";
import {
  useTeamsContext,
  useAgentsContext,
} from "../../../../../Helpers/Agents";
import { useAction, useInvalidate } from "../../../../../Helpers/utils";
import { SectionCard } from "../../../components/UIElements";
import { StatusPill } from "../../../../../UIElements/StatusPill";

const AGENT_FIELDS = [
  { key: "name", label: "Name", type: "text" },
  { key: "email", label: "Email", type: "email" },
  { key: "phonenumber", label: "Phone Number", type: "text" },
  {
    key: "role",
    label: "Role",
    type: "select",
    options: [
      { value: "admin", label: "Admin" },
      { value: "agent", label: "Agent" },
    ],
  },
  { key: "team_id", label: "Team", type: "select", options: [] },
];

export default function EditAgentModal({
  onClose,
  agentData,
  setSuccessMsg,
}: {
  agentData?: any;
  setSuccessMsg: (msg: string) => void;
  onClose: () => void;
}) {
  const { data: teams = [] } = useTeamsContext();
  const { data: agents = [] } = useAgentsContext();
  const [form, setForm] = useState({ ...agentData });
  const [error, setError] = useState("");
  const isEdit = !!agentData;
  const { handleAction, loadingAction } = useAction(["agents"]);
  const isLoading = loadingAction === "saving" || loadingAction === "sending";

  const fields = AGENT_FIELDS.map((f) =>
    f.key === "team_id"
      ? {
          ...f,
          options: [
            { value: "", label: "No Team" },
            ...teams.map((t: any) => ({ value: t.id, label: t.name })),
          ],
        }
      : f,
  );

  const handleChange = (key: string, value: string) =>
    setForm((prev: any) => ({ ...prev, [key]: value }));

  const invalidate = useInvalidate();

  const handleSave = async () => {
    const filteredAgents = isEdit
      ? agents.filter((a: any) => a.id !== agentData.id)
      : agents;

    if (filteredAgents.find((a: any) => a.email === form.email)) {
      setError(
        isEdit
          ? "This email is already in use by another agent."
          : "This email has already been invited.",
      );
      return;
    }

    const action = isEdit ? "edit_agent" : "send_invite";
    const loading = isEdit ? "saving" : "sending";
    const cache = isEdit ? "update" : "add";
    console.log("form", form);

    await handleAction(action, form, loading, cache);
    invalidate(["teams"]);
    setSuccessMsg(
      isEdit ? "Agent updated successfully" : "Invite sent successfully",
    );
    onClose();
  };

  return (
    <div className="overlay">
      <div
        className="modal-box bg-white p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <SectionCard
          title={isEdit ? `Edit Agent — ${agentData.name}` : "Invite New Agent"}
          actions={
            <button
              className="btn-close"
              style={{ fontSize: "12px" }}
              onClick={onClose}
            />
          }
        >
          {error && <div className="text-danger small mt-1">{error}</div>}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSave();
            }}
          >
            <div className="px-4 py-3">
              <div className="row g-3">
                {fields.map(({ key, label, type, options }) => (
                  <div className="col-6" key={key}>
                    <label
                      className="form-label fw-medium"
                      style={{ fontSize: "13px", color: "#495057" }}
                    >
                      {label}
                    </label>

                    {type === "select" ? (
                      <select
                        className="form-select form-select-sm"
                        value={form[key] ?? ""}
                        onChange={(e) => handleChange(key, e.target.value)}
                        required={key !== "team_id"}
                      >
                        <option value="" disabled>
                          Select...
                        </option>
                        {options!.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={type}
                        className="form-control form-control-sm"
                        value={form[key] ?? ""}
                        onChange={(e) => handleChange(key, e.target.value)}
                        required
                        readOnly={isEdit && key === "email"}
                      />
                    )}
                  </div>
                ))}
                {isEdit && (
                  <div className="col-6 d-flex align-items-center gap-3 mt-4">
                    <label
                      className="form-label fw-medium mb-0 mx-4"
                      style={{ fontSize: "13px", color: "#495057" }}
                    >
                      Status
                    </label>
                    <StatusPill
                      active={form.status === "active"}
                      isEditing={true}
                      onToggle={(val: boolean) =>
                        handleChange("status", val ? "active" : "disabled")
                      }
                    />
                  </div>
                )}
              </div>
            </div>

            <div
              className="d-flex justify-content-end gap-2 px-4 py-3"
              style={{ borderTop: "1px solid #e9ecef" }}
            >
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary"
                style={{ fontSize: "13px" }}
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-sm text-white"
                style={{ fontSize: "13px", backgroundColor: "#1a3a5c" }}
                disabled={isLoading}
              >
                {isLoading
                  ? isEdit
                    ? "Saving..."
                    : "Sending Invite..."
                  : isEdit
                    ? "Save Changes"
                    : "Send Invite"}
              </button>
            </div>
          </form>
        </SectionCard>
      </div>
    </div>
  );
}
