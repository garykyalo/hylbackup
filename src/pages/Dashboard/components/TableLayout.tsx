type Column<T> = {
  header: string;
  render: (row: T) => React.ReactNode;
};

export default function TableLayout<T extends { id: any }>({
  rows,
  columns,
  maxHeight = "75vh",
  isLoading,
  title = "Records",
}: {
  rows: T[];
  columns: Column<T>[];
  maxHeight?: string;
  isLoading?: boolean;
  title?: string;
}) {
  return (
    <div
      className="card border shadow-sm"
      style={{ borderRadius: "12px", overflow: "hidden" }}
    >
      <div
        className="table-responsive"
        style={{ maxHeight, overflowY: "auto", overflowX: "auto" }}
      >
        <table className="table table-hover align-middle mb-0">
          <thead
            style={{
              backgroundColor: "#f8f9fa",
              position: "sticky",
              top: 0,
              zIndex: 1,
            }}
          >
            <tr>
              {columns.map((col) => (
                <th
                  key={col.header}
                  className="py-3 px-3 small fw-semibold text-muted text-uppercase"
                  style={{ letterSpacing: "0.05em", whiteSpace: "nowrap" }}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="text-center text-muted py-5"
                  style={{ fontSize: "14px" }}
                >
                  Loading...
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="text-center text-muted py-5"
                  style={{ fontSize: "14px" }}
                >
                  No {title} yet.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id}>
                  {columns.map((col) => (
                    <td
                      key={col.header}
                      className="px-3 py-3"
                      style={{ fontSize: "14px", whiteSpace: "nowrap" }}
                    >
                      {col.render(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
