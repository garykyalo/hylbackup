import { useState } from "react";
import AddCarrier from "./AddCarrier";

import PageHeader from "../../../components/PageHeader";
import TableLayout from "../../../components/TableLayout";
import { getCarrierColumns } from "./CarrierColumns";
import { useNavigate } from "react-router-dom";
import { useCarriersContext } from "../../../Context";
import { useAuth } from "../../../../Auth/AuthContext";

export default function CarrierHome() {
  const { data: carriers = [] } = useCarriersContext();
  const { profile: user } = useAuth();

  const [showModal, setShowModal] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const navigate = useNavigate();
  const columns = getCarrierColumns(navigate, user);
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
      {successMsg && (
        <div
          className="alert alert-success d-flex align-items-center gap-2 py-2 px-3 mb-3"
          style={{ borderRadius: "10px", fontSize: "14px" }}
        >
          <span>✓</span>
          <span>
            Carrier(<strong>{successMsg}</strong>) has been Added successfully.
            Awaiting Admin Approval
          </span>
        </div>
      )}
      {/* Table     */}
      <TableLayout rows={carriers} columns={columns} />
      {/* Modal   */}
      {showModal && (
        <AddCarrier setShowModal={setShowModal} setSuccessMsg={setSuccessMsg} />
      )}
    </>
  );
}
