import { useParams } from "react-router-dom";
import { useAuth } from "../../../../../Auth/AuthContext";
import { useCarrierByUsdot, updateCache } from "../../../../Context";
import { getCoiStatus } from "../../Helpers";
import { useQueryClient } from "@tanstack/react-query";
import { invokeFunction } from "../../../../../../Helpers/utils";
import { useState } from "react";
import RejectCarrierModal from "../../components/RejectModal";

// ─────────────────────────────────────────────────────────────────────────

export default function ActionButtons() {
  const queryClient = useQueryClient();

  const { usdot } = useParams();
  const { carrier } = useCarrierByUsdot(usdot!);
  const { profile: user } = useAuth();

  // ───────validate for approval──────────────────────────────────────────────────────────────────
  const { coistatus } = getCoiStatus(carrier);
  const hasValidCoi = ["valid", "expiring_soon"].includes(coistatus);
  const hasW9 = !!carrier?.w9_path;
  // ─────────────────────────────────────────────────────────────────
  const agreement = carrier.carrier_agreements?.[0];
  const showAgreementButton =
    carrier?.status === "approved" &&
    !["sent", "signed"].includes(agreement?.agreement_status);

  // ─────────────────────────────────────────────────

  const canApprove = hasValidCoi && hasW9;
  const blockingReasons = [
    !hasValidCoi && "COI missing or expired",
    !hasW9 && "W9 missing",
  ]
    .filter(Boolean)
    .join(" · ");
  // ──────────────handle  buttoon clicks ───────────────────────────────────
  const [loadingAction, setLoadingAction] = useState<string | null>(null);

  // ──────────Handle  Appprove  ───────────────────────────────────────────────

  const handleApprove = async ({ status }: { status: string }) => {
    setLoadingAction(status);
    try {
      const result = await invokeFunction({
        action: "approve_carrier",
        data: { id: carrier.id, status },
      });

      updateCache(queryClient, ["carriers"], result);
    } finally {
      setLoadingAction(null);
    }
  };
  // ────────── Handle reject  ────────────────────────────────────────────
  const handleReject = async ({
    blacklist,
    reason,
  }: {
    blacklist: boolean;
    reason: string;
  }) => {
    setLoadingAction("rejected");
    try {
      const result = await invokeFunction({
        action: "approve_carrier",
        data: {
          id: carrier.id,
          status: blacklist ? "blacklisted" : "rejected",
          reason,
        },
      });
      updateCache(queryClient, ["carriers"], result);
    } finally {
      setLoadingAction(null);
    }
  };

  // ─────────────── Handle Carrier Agreement ──────────────────────────────────────────
  const handleSendAgreement = async () => {
    setLoadingAction("agreement");
    try {
      await invokeFunction({
        action: "send_agreement",
        data: { agreement_type: "carrier_agreement", carrier_id: carrier.id },
      });
      queryClient.invalidateQueries({ queryKey: ["carriers"] });
    } finally {
      // wait for refetch
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setLoadingAction("agreement_sent");
    }
  };
  // ──────────────────────────────────────────────────────────────────────────────────────
  if (carrier?.status === "awaiting_approval" && user?.role === "admin") {
    return (
      <div className="d-flex gap-2 flex-wrap">
        <span title={!canApprove ? blockingReasons : ""}>
          <button
            className="btn btn-sm btn-success fw-medium"
            style={{ fontSize: "13px" }}
            disabled={!canApprove || loadingAction !== null}
            onClick={() => handleApprove({ status: "approved" })}
          >
            <i className="bi bi-check-circle me-1" />{" "}
            {loadingAction === "approved" ? "Processing..." : "Approve"}
          </button>
        </span>
        <button
          className="btn btn-sm btn-outline-danger"
          style={{ fontSize: "13px" }}
          onClick={() => setLoadingAction("rejecting")}
        >
          <i className="bi bi-x-circle me-1" />{" "}
          {loadingAction === "rejected" ? "Processing..." : "Reject"}
        </button>
        {loadingAction === "rejecting" && (
          <RejectCarrierModal
            carrier={carrier}
            onClose={() => setLoadingAction(null)}
            onConfirm={async ({ blacklist, reason }) => {
              await handleReject({ blacklist, reason });
            }}
          />
        )}
      </div>
    );
  }

  if (showAgreementButton) {
    return (
      <div className="d-flex gap-2 flex-wrap">
        <button
          className="btn btn-sm fw-medium text-white"
          style={{ backgroundColor: "#1a3a5c", fontSize: "13px" }}
          disabled={
            loadingAction !== null || loadingAction === "agreement_sent"
          }
          onClick={() => {
            handleSendAgreement();
          }}
        >
          <i className="bi bi-send me-1" />{" "}
          {loadingAction === "agreement"
            ? "Processing..."
            : loadingAction === "agreement_sent"
              ? "Agreement Sent"
              : "Send Carrier Agreement"}
        </button>
      </div>
    );
  }
}
