import { SectionCard } from "../../../../components/UIElements";
import { useParams } from "react-router-dom";
import { useOrderById } from "../../../../../../Helpers/Orders";
import { updateCache } from "../../../../../../Helpers/Cache";
import { useCarrierById } from "../../../../../../Helpers/Carriers";

import { useState } from "react";
import { PrimaryButton } from "../../../../components/UIElements";
import AssignCarrierModal from "./AssignCarrierModal";
import { invokeFunction } from "../../../../../../Helpers/utils";
import { useQueryClient } from "@tanstack/react-query";
import { CoiBadge, AgreementBadge, W9Badge } from "../../../Carriers/Helpers";
import { DataState } from "../../../../components/LoadState";

export default function CarrierPanel() {
  const { orderid } = useParams();
  const { order, isLoading: orderLoading } = useOrderById(orderid!);
  const { carrier, isLoading: carrierLoading } = useCarrierById(
    order?.carrier_id ?? 0,
  );
  const [showModal, setShowModal] = useState(false);

  const queryClient = useQueryClient();
  const [isAssigning, setIsAssigning] = useState(false);
  // ─── Loading case  ─────────────────────────────────
  if (orderLoading || carrierLoading)
    return <DataState isLoading={true} data={null} title="Order" />;
  if (!order) return <DataState isLoading={false} data={null} title="Order" />;

  // ─── Handle Assign  carrier ─────────────────────────────────

  const handleAssign = async (payload: any) => {
    setIsAssigning(true);

    try {
      const result = await invokeFunction({
        action: "assign_carrier",
        data: payload,
      });

      updateCache(queryClient, ["orders"], result);
    } finally {
      setIsAssigning(false);
      setShowModal(false);
    }
  };

  // ─── No crrier assigned ───────────────────────────────────────────────────────────
  if (!order?.carrier_id) {
    return (
      <SectionCard title="Carrier">
        <div className="text-center py-3">
          <i className="bi bi-truck text-muted" style={{ fontSize: "32px" }} />
          <p className="text-muted mt-2 mb-3" style={{ fontSize: "13px" }}>
            No carrier assigned to this order yet.
          </p>
          <div className="d-flex justify-content-center">
            <PrimaryButton
              label="Assign Carrier"
              icon="bi-plus-lg"
              onClick={() => setShowModal(true)}
            />
          </div>
        </div>
        {showModal && (
          <AssignCarrierModal
            onClose={() => setShowModal(false)}
            onAssign={handleAssign}
            isAssigning={isAssigning}
          />
        )}
      </SectionCard>
    );
  }

  // ─── Component ───────────────────────────────────────────────────────────

  return (
    <SectionCard
      title="Carrier"
      actions={
        <span
          style={{
            fontSize: 12,
            color: "#1a3a5c",
            cursor: "pointer",
            fontWeight: 500,
          }}
          onClick={() => setShowModal(true)}
        >
          <i className="bi bi-arrow-left-right me-1" />
          Change Carrier
        </span>
      }
    >
      <div
        className="fw-semibold mb-1"
        style={{ color: "#1a3a5c", fontSize: "15px" }}
      >
        {carrier.carrier_name}
      </div>
      <div className="text-muted mb-3" style={{ fontSize: "12px" }}>
        MC #{carrier.mc_number} · DOT #{carrier.usdot}
      </div>
      <div className="text-muted mb-1" style={{ fontSize: "13px" }}>
        <i className="bi bi-envelope me-2" />
        {carrier.email}
      </div>
      <div className="text-muted mb-3" style={{ fontSize: "13px" }}>
        <i className="bi bi-telephone me-2" />
        {carrier.phonenumber}
      </div>
      <div className="d-flex flex-column gap-2 mb-3">
        <W9Badge carrier={carrier} />
        <CoiBadge carrier={carrier} />
        <AgreementBadge carrier={carrier} />
      </div>
      {showModal && (
        <AssignCarrierModal
          onClose={() => setShowModal(false)}
          onAssign={handleAssign}
          isAssigning={isAssigning}
        />
      )}
    </SectionCard>
  );
}
