import TableLayout from "../../../components/TableLayout";
import { useClientsContext } from "../../../../../Helpers/Clients";
import PageHeader from "../../../components/PageHeader";
import { getClientsColumns } from "./ClientsColumns";
import { useState } from "react";
import ClientModal from "./ClientModal";

export default function ClientsHome() {
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const { data: clients = [] } = useClientsContext();
  const filtered = clients.filter((c) =>
    [c.name, c.email, c.phone].some((val) =>
      val?.toLowerCase().includes(search.toLowerCase()),
    ),
  );
  // ───────────────────────────────────────────────────────────────────────
  const [selectedClient, setSelectedClient] = useState(null);
  const columns = getClientsColumns((client) => {
    setSelectedClient(client);
    setShowModal(true);
  });

  // ───────────────────────────────────────────────────────────────────────
  return (
    <>
      <PageHeader
        title="Clients "
        description="Manage all your clients."
        buttonLabel="New Client"
        onButtonClick={() => setShowModal(true)}
      />
      {/* Filter */}
      <div className="d-flex align-items-center justify-content-center gap-2 p-4 border-bottom">
        <span className="text-[11px] uppercase text-gray-500">Search</span>
        <input
          className="form-control rounded-full text-gray-600"
          style={{ maxWidth: 400 }}
          placeholder="Search by name, email or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <TableLayout rows={filtered} columns={columns} />
      {showModal && (
        <ClientModal
          client={selectedClient} // null = create, data = view/edit
          onClose={() => {
            setShowModal(false);
            setSelectedClient(null);
          }}
        />
      )}
    </>
  );
}
