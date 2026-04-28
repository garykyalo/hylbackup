export default function BackButton({
  navigate,
  to,
  to_url,
}: {
  navigate: (url: string) => void;
  to: string;
  to_url: string;
}) {
  return (
    <button
      className="btn btn-sm btn-outline-secondary mb-3 d-flex align-items-center gap-1"
      style={{ fontSize: "13px" }}
      onClick={() => navigate(to_url)}
    >
      <i className="bi bi-arrow-left"></i> {to}
    </button>
  );
}
