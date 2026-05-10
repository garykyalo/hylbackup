export default function PageHeader({
  title,
  description,
  buttonLabel,
  onButtonClick,
  buttonType = "button",
}: {
  title: string;
  description: string;
  buttonLabel: string;
  onButtonClick?: () => void;
  buttonType?: "button" | "submit";
}) {
  return (
    <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2 pt-4">
      <div>
        <h5 className="fw-semibold mb-2" style={{ color: "#1a3a5c" }}>
          {title}
        </h5>
        <p className="text-muted small mb-0">{description}</p>
      </div>
      <div className="d-flex align-items-center gap-2  mx-4">
        <button
          type={buttonType}
          className="btn text-white fw-medium d-flex align-items-center gap-2"
          style={{ backgroundColor: "#1a3a5c", fontSize: "14px" }}
          onClick={onButtonClick}
        >
          <i className="bi bi-plus-lg"></i> {buttonLabel}
        </button>
      </div>
    </div>
  );
}
