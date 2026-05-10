import { useState } from "react";
import PageHeader from "../../../components/PageHeader";
import TableLayout from "../../../components/TableLayout";
import { AgentsColumns } from "./AgentsColumns";
import AddUser from "./AddAgent";
import { useAgentsContext } from "../../../../../Helpers/Agents";
import { useNavigate } from "react-router-dom";

export default function AgentsHome() {
  const [showModal, setShowModal] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const navigate = useNavigate();

  // ───────────────────────────────────────────────────────────────
  const { data: rawAgents = [] } = useAgentsContext();

  const statusOrder: Record<string, number> = {
    active: 0,
    pending: 1,
    disabled: 2,
  };
  const roleOrder: Record<string, number> = { admin: 0, agent: 1 };

  const agents = [...rawAgents].sort((a, b) => {
    const statusDiff =
      (statusOrder[a.status] ?? 3) - (statusOrder[b.status] ?? 3);
    if (statusDiff !== 0) return statusDiff;
    return (roleOrder[a.role] ?? 2) - (roleOrder[b.role] ?? 2);
  });
  // ──────────────────────────────────────────────────────────────────

  return (
    <>
      <PageHeader
        title="Agents "
        description="Manage team members and their access."
        buttonLabel="Add Agent"
        onButtonClick={() => setShowModal(true)}
      />
      {/* Success Alert */}
      {successMsg && (
        <div
          className="alert alert-success d-flex align-items-center gap-2 py-2 px-3 mb-3"
          style={{ borderRadius: "10px", fontSize: "14px" }}
        >
          <span>✓</span>
          <span>
            Agent has been added. <strong>{successMsg}</strong>
          </span>
        </div>
      )}
      {/* Success Alert */}

      <TableLayout
        rows={agents}
        columns={AgentsColumns((agent) =>
          navigate(`/dashboard/agents/${agent.id}`),
        )}
      />
      {showModal && (
        <AddUser
          agents={agents}
          setShowModal={setShowModal}
          setSuccessMsg={setSuccessMsg}
        />
      )}
    </>
  );
}
