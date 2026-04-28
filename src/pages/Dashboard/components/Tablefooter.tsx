export default function TableFooter() {
  const showing = 7;
  const total = 15;
  return (
    <>
      {/* Footer count */}
      <div
        className="px-4 py-2 border-top text-muted"
        style={{ fontSize: "13px", backgroundColor: "#f8f9fa" }}
      >
        Showing {showing} of {total} orders
      </div>
    </>
  );
}
