import { useNavigate } from "react-router-dom";
import { getInitials } from "../../../../../Helpers/format";
import { SecondaryButton } from "../../../components/UIElements";
import { useState } from "react";
import { supabase } from "../../../../../Helpers/supabase";
import { EditAction } from "../../../components/EditButtons";
export default function AgentsHeader({
  isOwnProfile,
  agentData,
  orderCount,
  setShowEditModal,
}: {
  isOwnProfile: boolean;
  agentData: any;
  orderCount: number;
  setShowEditModal: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const navigate = useNavigate();
  const [resetSent, setResetSent] = useState(true);

  if (!agentData) return null;
  // ────────────────────────────────────────────────────────────────
  // ────TODO, handle reset password,; change email being send from and the email being send────────────
  const handleReset = async () => {
    const { error } = await supabase.auth.resetPasswordForEmail(
      agentData.email,
      {
        redirectTo: `${import.meta.env.VITE_SITE_URL}/reset-password`,
      },
    );
    if (!error) setResetSent(true);
  };
  // ────────────────────────────────────────────────────────────────

  return (
    <>
      <button
        className="btn btn-sm btn-outline-secondary mb-3 d-flex align-items-center gap-1"
        style={{ fontSize: "13px" }}
        onClick={() =>
          navigate(isOwnProfile ? "/dashboard" : "/dashboard/agents")
        }
      >
        <i className="bi bi-arrow-left" />{" "}
        {isOwnProfile ? "Back to Dashboard" : "Back to Agents"}
      </button>

      <div
        className="card border shadow-sm mb-3"
        style={{ borderRadius: "12px" }}
      >
        <div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
            {/* Avatar + name */}
            <div className="d-flex align-items-center gap-3">
              <div
                className="d-flex align-items-center justify-content-center rounded-circle text-white fw-bold"
                style={{
                  width: "52px",
                  height: "52px",
                  fontSize: "18px",
                  backgroundColor: "#1a3a5c",
                  flexShrink: 0,
                }}
              >
                {getInitials(agentData?.name)}
              </div>
              <div>
                <div className="d-flex align-items-center gap-2 mb-1">
                  <h5 className="fw-semibold mb-0" style={{ color: "#1a3a5c" }}>
                    {agentData.name}
                  </h5>
                </div>
                <div className="text-muted" style={{ fontSize: "13px" }}>
                  <strong>Joined: </strong>
                  {new Date(agentData.join_date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                  {"   "}· <strong>Orders:</strong> {orderCount}
                </div>
              </div>
            </div>

            {/* Actions */}
            {isOwnProfile ? (
              <div className="d-flex flex-column align-items-end gap-1">
                <SecondaryButton
                  label="Reset Password"
                  onClick={handleReset}
                  icon="bi bi-key"
                />
                {resetSent && (
                  <span
                    style={{
                      fontSize: 11,
                      color: "#065f46",
                      background: "#d1fae5",
                      padding: "2px 8px",
                      borderRadius: 4,
                    }}
                  >
                    ✓ Password reset email sent
                  </span>
                )}
              </div>
            ) : (
              <EditAction onClick={() => setShowEditModal(true)} />
            )}
          </div>
        </div>
      </div>
    </>
  );
}
