import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../../Auth/AuthContext";
import { useAgentsContext } from "../../../../Helpers/Agents";
import { useOrdersContext } from "../../../../Helpers/Orders";
import AgentsHeader from "./components/Agentsheader";
import { useState } from "react";
import AgentProfileCards from "./components/AgentProfileCards ";
import TableLayout from "../../components/TableLayout";
import { getOrderColumns } from "../Orders/components/ordersColumns";
import EditAgentModal from "./components/EditAgentModal";

export default function ViewAgent({
  isOwnProfile = false,
}: {
  isOwnProfile?: boolean;
}) {
  const navigate = useNavigate();
  const [showEditModal, setShowEditModal] = useState(false);
  // ───────────────────────────────────────────────────────────────────
  const [activeTab, setActiveTab] = useState<"profile" | "orders">("profile");
  const [successMsg, setSuccessMsg] = useState("");
  const { agentid } = useParams();
  const { profile } = useAuth();
  const { data: agents = [] } = useAgentsContext();
  const { data: orders = [] } = useOrdersContext();

  // ───────────────────────────────────────────────────────────────────
  const targetId = isOwnProfile ? profile?.id : agentid;
  const agentData = agents.find((a: any) => a.id === targetId);

  if (!agentData) return null;
  // ───────────────────────────────────────────────────────────────────

  const agentOrders = orders.filter((o: any) => o.agent === agentData.id);
  const teamName = agentData?.teams?.name ?? "Not Assigned";
  const columns = getOrderColumns(navigate);
  // ───────────────────────────────────────────────────────────────────
  return (
    <>
      <AgentsHeader
        isOwnProfile={isOwnProfile}
        agentData={agentData}
        orderCount={agentOrders.length}
        setShowEditModal={setShowEditModal}
      />
      {successMsg && (
        <div
          className="alert alert-success d-flex align-items-center gap-2 py-2 px-3 mb-3"
          style={{ borderRadius: "10px", fontSize: "14px" }}
        >
          <span>✓</span>
          <span>
            <strong>{successMsg}</strong>
          </span>
        </div>
      )}

      {/* Tabs  */}
      <div className="d-flex gap-1 mb-3">
        {["profile", "orders"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className="btn btn-sm"
            style={{
              fontSize: "13px",
              fontWeight: activeTab === tab ? "600" : "400",
              backgroundColor: activeTab === tab ? "#1a3a5c" : "#f1f3f5",
              color: activeTab === tab ? "#fff" : "#495057",
              border: "none",
              borderRadius: "20px",
              padding: "6px 16px",
            }}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === "profile" && (
        <AgentProfileCards
          teamName={teamName}
          orderCount={agentOrders.length}
          agentData={agentData}
        />
      )}
      {activeTab === "orders" && (
        <TableLayout rows={agentOrders} columns={columns} />
      )}
      {showEditModal && (
        <EditAgentModal
          agentData={agentData}
          setSuccessMsg={setSuccessMsg}
          onClose={() => setShowEditModal(false)}
        />
      )}
    </>
  );
}
