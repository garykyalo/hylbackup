export const Usercolumns: {
  header: string;
  render: (user: any) => React.ReactNode;
}[] = [
  {
    header: "Name",
    render: (user) => (
      <span className="td-text fw-medium" style={{ color: "#1a3a5c" }}>
        {user.name ?? <span className="text-muted fst-italic">-</span>}
      </span>
    ),
  },
  {
    header: "Email",
    render: (user) => <span className="td-text">{user.email}</span>,
  },
  {
    header: "Role",
    render: (user) => <span className="td-text">{user.role}</span>,
  },
  {
    header: "Status",
    render: (user) =>
      user.status === "active" ? (
        <span className="badge fw-medium badge-active">Active</span>
      ) : (
        <span className="badge fw-medium badge-pending">Pending Invite</span>
      ),
  },
  {
    header: "Joined",
    render: (user) => (
      <span className="td-text text-muted">
        {new Date(user.join_date).toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        })}
      </span>
    ),
  },
];
