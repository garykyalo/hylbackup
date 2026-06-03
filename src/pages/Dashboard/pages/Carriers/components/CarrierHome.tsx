import { useState } from "react";
import AddCarrier from "./AddCarrier";

import PageHeader from "../../../components/PageHeader";
import TableLayout from "../../../components/TableLayout";
import { getCarrierColumns } from "./CarrierColumns";
import { useNavigate } from "react-router-dom";
import { useCarriersContext } from "../../../../../Helpers/Carriers";
import { useAuth } from "../../../../Auth/AuthContext";

export default function CarrierHome() {
  const { data: carriers = [], isLoading } = useCarriersContext();

  const { profile: user } = useAuth();
  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [newCarrier, setNewCarrier] = useState<{
    name: string;
    usdot: string;
  } | null>(null);

  const navigate = useNavigate();
  const columns = getCarrierColumns(navigate, user);

  // ───────────────────────────────────────────────────────────────────────
  const filtered = carriers.filter((c: any) =>
    [c.carrier_name, c.mc_number, c.email, c.phonenumber, c.usdot].some((val) =>
      val?.toLowerCase().includes(search.toLowerCase()),
    ),
  );
  // ───────────────────────────────────────────────────────────────────────

  //////////////////////////////////////////////////////////////////

  return (
    <>
      <PageHeader
        title="Carriers"
        description="Manage your carrier network and compliance documents."
        buttonLabel="New Carrier"
        onButtonClick={() => setShowModal(true)}
      />
      {/* Success Alert */}
      {newCarrier && (
        <div
          className="alert alert-success d-flex align-items-center gap-2 py-2 px-3 mb-3"
          style={{ borderRadius: "10px", fontSize: "14px" }}
        >
          <span>✓</span>
          <span>
            Carrier <strong>{newCarrier?.name}</strong> has been Added
            successfully.
            <br />
            Click view carrier to upload COI and W9
          </span>
          <button
            className="btn btn-success btn-sm ms-auto"
            onClick={() => navigate(`/dashboard/carriers/${newCarrier.usdot}`)}
          >
            View Carrier
          </button>
        </div>
      )}
      {/* Filter */}
      <div className="d-flex align-items-center justify-content-center gap-2 p-4 border-bottom">
        <span className="text-[11px] uppercase text-gray-500">Search</span>
        <input
          className="form-control rounded-full text-gray-600"
          style={{ maxWidth: 400 }}
          placeholder="Search by name, email, usdot or mc#..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      {/* Table     */}
      <TableLayout
        rows={filtered}
        columns={columns}
        isLoading={isLoading}
        title="Carriers"
      />
      {/* Modal   */}
      {showModal && (
        <AddCarrier setShowModal={setShowModal} setNewCarrier={setNewCarrier} />
      )}
    </>
  );
}
