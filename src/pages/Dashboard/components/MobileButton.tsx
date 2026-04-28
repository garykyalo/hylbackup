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
      className="fixed top-4 left-4 z-30 md:hidden bg-[var(--wa-teal)] text-white p-2 rounded-lg shadow-lg"
    >
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 6h16M4 12h16M4 18h16"
        />
      </svg>
    </button>
  );
}
