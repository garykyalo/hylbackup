import { useState } from "react";
import { useTeamsContext } from "../../../../../Helpers/Agents";
import { useAction } from "../../../../../Helpers/utils";
const AGENT_FIELDS = [
  { key: "name", label: "Name", type: "text" },
  { key: "email", label: "Email", type: "text" },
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
  {
    key: "status",
    label: "Status",
    type: "select",
    options: [
      { value: "active", label: "Active" },
      { value: "inactive", label: "Inactive" },
    ],
  },
  { key: "team_id", label: "Team", type: "select", options: [] },
];

export default function EditAgentModal({
  onClose,
  agentData,
}: {
  agentData: any;
  onClose: () => void;
}) {
  //───────────────────────────────────────────────────────────────────
  const { data: teams = [] } = useTeamsContext();
  const [form, setForm] = useState({ ...agentData });

  const { handleAction, loadingAction } = useAction(["agents"]);
  const isSaving = loadingAction === "saving";
  //───────────────────────────────────────────────────────────────────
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
  //───────────────────────────────────────────────────────────────────
  const handleChange = (key: string, value: string) =>
    setForm((prev: any) => ({ ...prev, [key]: value }));

  //───────────────────────────────────────────────────────────────────

  const handleSave = async () => {
    await handleAction("edit_agent", form, "saving");
  };
  //───────────────────────────────────────────────────────────────────
  return (
    <div className="overlay">
      <div
        className="modal-box bg-white p-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="d-flex justify-content-between align-items-center px-4 py-3"
          style={{ borderBottom: "1px solid #e9ecef" }}
        >
          <h6 className="fw-semibold mb-0" style={{ color: "#1a3a5c" }}>
            Edit Agent — {agentData.name}
          </h6>
          <button
            className="btn-close"
            style={{ fontSize: "12px" }}
            onClick={onClose}
          />
        </div>

        {/* Body */}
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
                  >
                    {options!.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    className="form-control form-control-sm"
                    value={form[key] ?? ""}
                    onChange={(e) => handleChange(key, e.target.value)}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div
          className="d-flex justify-content-end gap-2 px-4 py-3"
          style={{ borderTop: "1px solid #e9ecef" }}
        >
          <button
            className="btn btn-sm btn-outline-secondary"
            style={{ fontSize: "13px" }}
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="btn btn-sm text-white"
            style={{ fontSize: "13px", backgroundColor: "#1a3a5c" }}
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
