export function DocRow({
  icon,
  title,
  meta,
  onDownload,
  isCurrent,
}: {
  icon: string;
  title: string;
  meta: string;

  onDownload?: () => void;
  isCurrent?: boolean;
}) {
  return (
    <div
      className="d-flex align-items-center justify-content-between p-2 mb-2 rounded"
      style={{
        backgroundColor: isCurrent ? "#f0f7ff" : "#f8f9fa",
        border: `0.5px solid ${isCurrent ? "#bfdbfe" : "#dee2e6"}`,
      }}
    >
      <div className="d-flex align-items-center gap-2">
        <i
          className={`bi ${icon}`}
          style={{ color: isCurrent ? "#1a3a5c" : "#6c757d", fontSize: "18px" }}
        />
        <div>
          <div
            className="fw-medium"
            style={{ fontSize: "13px", color: "#1a3a5c" }}
          >
            {title}
            {isCurrent && (
              <span
                className="badge ms-2"
                style={{
                  backgroundColor: "#dbeafe",
                  color: "#1e40af",
                  fontSize: "10px",
                  borderRadius: "20px",
                }}
              >
                Current
              </span>
            )}
          </div>
          <div className="text-muted" style={{ fontSize: "11px" }}>
            {meta}
          </div>
        </div>
      </div>

      <button
        onClick={onDownload}
        className="btn btn-sm btn-outline-secondary"
        style={{ fontSize: "11px" }}
      >
        <i className="bi bi-download" />
      </button>
    </div>
  );
}
