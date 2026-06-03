export default function MobileButton({
  setSidebarOpen,
}: {
  setSidebarOpen: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => setSidebarOpen(true)}
      aria-label="Open menu"
      className="mobile-menu-btn"
    >
      <i className="bi bi-list" style={{ fontSize: 22 }} />
    </button>
  );
}
