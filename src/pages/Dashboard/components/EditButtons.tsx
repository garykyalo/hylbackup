//────── reusable edit buttons  ─────────────────────────────────────────
const actionStyle = (color: string): React.CSSProperties => ({
  fontSize: 12,
  color,
  cursor: "pointer",
  fontWeight: 500,
});

export const EditAction = ({ onClick }: { onClick: () => void }) => (
  <span onClick={onClick} style={actionStyle("#1a3a5c")}>
    <i className="bi bi-pencil me-1" />
    Edit
  </span>
);

export const InlineEditActions = ({
  isEditing,
  onClick,
  onSave,
  isLoading,
}: {
  isEditing: boolean;
  onClick: () => void;
  onSave: () => void;
  isLoading: boolean;
}) =>
  isEditing ? (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <span
        onClick={!isLoading ? onSave : undefined}
        style={{
          ...actionStyle(isLoading ? "#adb5bd" : "#198754"),
          pointerEvents: isLoading ? "none" : "auto",
          cursor: isLoading ? "not-allowed" : "pointer",
        }}
      >
        <i
          className={`bi ${isLoading ? "bi-hourglass-split" : "bi-check-lg"} me-1`}
        />
        {isLoading ? "Saving..." : "Save changes"}
      </span>
      <span onClick={onClick} style={actionStyle("#dc3545")}>
        <i className="bi bi-x-lg me-1" />
        Cancel
      </span>
    </div>
  ) : (
    <EditAction onClick={onClick} />
  );
