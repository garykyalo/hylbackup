//─────── Reusable Card ───────────────────────────────────────────────────────────────
export function SectionCard({
  title,
  children,
  actions,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`card border shadow-sm mb-3 ${className}`}
      style={{ borderRadius: "12px" }}
    >
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h6
            className="fw-semibold mb-0"
            style={{
              color: "#1a3a5c",
              fontSize: "13px",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            {title}
          </h6>
          {actions && (
            <div className="d-flex align-items-center gap-2">{actions}</div>
          )}
        </div>
        <hr className="mt-0 mb-3" />
        {children}
      </div>
    </div>
  );
}

//───────────Form input design ─────────────────────────────────────────────────────────────────────────────────────
export function FormRow({
  label,
  children,
  col = "col-md-8",
}: {
  label: string;
  children: React.ReactNode;
  col?: string;
}) {
  return (
    <div className="mb-2">
      <div className="row align-items-center">
        <div className="col-md-4">
          <label
            className="form-label fw-medium small"
            style={{ color: "#1a3a5c" }}
          >
            {label}
          </label>
        </div>
        <div className={col}>{children}</div>
      </div>
    </div>
  );
}

//───────────Buttons  ──────────────────────────────────────────────
export const PrimaryButton = ({
  label,
  icon,
  type = "button",
  onClick,
  disabled,
}: {
  label: string;
  icon: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
}) => (
  <button
    type={type}
    className="btn text-white fw-medium d-flex align-items-center gap-2"
    style={{ backgroundColor: "#1a3a5c", fontSize: "14px" }}
    onClick={onClick}
    disabled={disabled}
  >
    <i className={`bi ${icon}`}></i> {label}
  </button>
);

export const SecondaryButton = ({
  label,
  icon,
  onClick,
  disabled = false,
  isLoading = false,
}: {
  label: string;
  icon: string;
  onClick: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}) => (
  <button
    type="button"
    className="btn btn-outline-secondary d-flex align-items-center gap-2"
    style={{ fontSize: "14px", opacity: disabled || isLoading ? 0.6 : 1 }}
    onClick={onClick}
    disabled={disabled || isLoading}
  >
    <i className={`bi ${isLoading ? "bi-hourglass-split" : icon}`}></i>
    {label}
  </button>
);

//─────────── Alert Message   ──────────────────────────────────────────────

export function AlertMessage({
  type,
  message,
}: {
  type: "error" | "success" | "warning" | "info";
  message: string;
}) {
  const config = {
    error: { cls: "alert-danger", icon: "bi-exclamation-triangle-fill" },
    success: { cls: "alert-success", icon: "bi-check-circle-fill" },
    warning: { cls: "alert-warning", icon: "bi-exclamation-circle-fill" },
    info: { cls: "alert-info", icon: "bi-info-circle-fill" },
  };

  const { cls, icon } = config[type];

  return (
    <div className={`alert ${cls} d-flex align-items-center mb-3`} role="alert">
      <i className={`bi ${icon} me-2`}></i>
      <div>{message}</div>
    </div>
  );
}

//─────────── Modal Shell  ──────────────────────────────────────────────

export function ModalShell({
  onClose,
  width = "480px",
  children,
}: {
  onClose: () => void;
  width?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
      style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1050 }}
      onClick={onClose}
    >
      <div
        className="bg-white"
        style={{
          width,
          borderRadius: "12px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
          overflow: "hidden",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
