export const getClientsColumns = (onManage: (client: any) => void) => [
  { header: "Client Name", render: (client: any) => client.name },
  { header: "Company Name", render: (client: any) => client.company_name },
  { header: "Client Phone", render: (client: any) => client.phone },
  { header: "Email", render: (client: any) => client.email },
  {
    header: "Billing Address",
    render: (client: any) =>
      [client.addresses.city, client.addresses.state, client.addresses.zip]
        .filter(Boolean)
        .join("  "),
  },
  {
    header: "Assigned Agent",
    render: (client: any) => client.agents?.name ?? "—",
  },
  {
    header: "",
    render: (client: any) => (
      <button
        className="btn btn-sm btn-outline-secondary"
        style={{ fontSize: "12px" }}
        onClick={() => onManage(client)}
      >
        Manage
      </button>
    ),
  },
];
