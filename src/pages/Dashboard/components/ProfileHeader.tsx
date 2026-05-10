import { useNavigate } from "react-router-dom";
import { getInitials } from "../../../Helpers/utils";

interface ProfileHeaderProps {
  name: string;
  backLabel: string;
  backPath: string;
  subtitle?: string;
  badges?: React.ReactNode;
  actions?: React.ReactNode;
  adminControls?: React.ReactNode;
}

export default function ProfileHeader({
  name,
  backLabel,
  backPath,
  subtitle,
  badges,
  actions,
  adminControls,
}: ProfileHeaderProps) {
  const navigate = useNavigate();

  return (
    <>
      <button
        className="btn btn-sm btn-outline-secondary mb-3 d-flex align-items-center gap-1"
        style={{ fontSize: "13px" }}
        onClick={() => navigate(backPath)}
      >
        <i className="bi bi-arrow-left" /> {backLabel}
      </button>

      <div className="card border mb-3" style={{ borderRadius: "12px" }}>
        <div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
            {/* Avatar + name */}
            <div className="d-flex align-items-center gap-3">
              <div
                className="d-flex align-items-center justify-content-center rounded-circle text-white fw-bold flex-shrink-0"
                style={{
                  width: "52px",
                  height: "52px",
                  fontSize: "18px",
                  backgroundColor: "#1a3a5c",
                }}
              >
                {getInitials(name)}
              </div>
              <div>
                <div className="d-flex align-items-center gap-2 mb-1">
                  <h5 className="fw-semibold mb-0" style={{ color: "#1a3a5c" }}>
                    {name}
                  </h5>
                  {badges}
                </div>
                {subtitle && (
                  <div className="text-muted" style={{ fontSize: "13px" }}>
                    {subtitle}
                  </div>
                )}
              </div>
            </div>

            {/* Top right actions (e.g. reset password) */}
            {actions && <div className="d-flex gap-2">{actions}</div>}
          </div>

          {/* Admin controls */}
          {adminControls && (
            <div
              className="mt-3 pt-3"
              style={{ borderTop: "0.5px solid #dee2e6" }}
            >
              <div
                className="text-muted mb-2"
                style={{
                  fontSize: "11px",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  fontWeight: 500,
                }}
              >
                Admin controls
              </div>
              <div className="d-flex flex-wrap gap-2">{adminControls}</div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
