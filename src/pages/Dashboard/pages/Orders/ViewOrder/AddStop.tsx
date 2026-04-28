export default function AddStop({
  index,
  totalStops,
}: {
  index: number;
  totalStops: number;
}) {
  if (index >= totalStops - 1) return null;

  return (
    <div className="ms-4 mb-2">
      <button
        className="btn btn-sm w-100 d-flex align-items-center justify-content-center gap-1"
        style={{
          fontSize: "12px",
          border: "1px dashed #ced4da",
          backgroundColor: "transparent",
          color: "#6c757d",
          borderRadius: "8px",
          padding: "5px",
        }}
      >
        <i className="bi bi-plus-lg"></i> Add Stop
      </button>
    </div>
  );
}
