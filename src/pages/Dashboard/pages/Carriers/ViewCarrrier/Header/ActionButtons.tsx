import { useParams } from "react-router-dom";
import { useAuth } from "../../../../../Auth/AuthContext";
import { useCarrierByUsdot } from "../../../../../../Helpers/Carriers";
import { useAction } from "../../../../../../Helpers/utils";
import RejectCarrierModal from "../../components/RejectModal";
import { useState } from "react";

// ─────────────────────────────────────────────────────────────────────────

export default function ActionButtons() {
  const { usdot } = useParams();
  const { carrier } = useCarrierByUsdot(usdot!);
  const { profile: user } = useAuth();

  // ──────────────handle  button clicks ───────────────────────────────────
  const { handleAction, loadingAction } = useAction(["carriers"]);
  const [showRejectModal, setShowRejectModal] = useState(false);

  // ──────────Handle  Appprove  ───────────────────────────────────────────────
  //const canApprove = hasValidCoi && hasW9;
  const canApprove =
    user?.role === "admin" &&
    !!carrier?.w9?.file_path &&
    !!carrier?.coi?.file_path &&
    ["uploaded", "pending"].includes(carrier?.coi?.status) &&
    carrier?.status === "awaiting_approval";

  const handleApprove = (status: string) =>
    handleAction("approve_carrier", { carrier_id: carrier.id, status }, status);

  // ────────── Handle reject  ────────────────────────────────────────────
  const handleReject = ({
    blacklist,
    reason,
  }: {
    blacklist: boolean;
    reason: string;
  }) =>
    handleAction(
      "approve_carrier",
      {
        carrier_id: carrier.id,
        status: blacklist ? "blacklisted" : "rejected",
        reason,
      },
      "rejected",
    );

  // ─────────────── Handle unblacklist ──────────────────────────────────────────
  const canUnblacklist =
    carrier?.status === "blacklisted" && user?.role === "admin";
  const handleUnblacklist = () =>
    handleAction("unblacklist", { carrier_id: carrier.id }, "unblacklisting");

  // ─────────────── Handle Carrier Agreement ──────────────────────────────────────────
  const agreementExpired =
    carrier?.agreement && new Date(carrier.agreement.expires_at) < new Date();

  const coiValidAndApproved =
    carrier?.coi?.status === "approved" &&
    new Date(carrier.coi.expires_at) > new Date();

  const showAgreementButton =
    user?.role === "agent" &&
    carrier?.status === "approved" &&
    agreementExpired &&
    coiValidAndApproved;
  const handleSendAgreement = () =>
    handleAction(
      "send_agreement",
      { agreement_type: "carrier_agreement", carrier_id: carrier.id },
      "agreement",
    );

  // ─────────────── Handle   request approval ──────────────────────────────────────────

  const canRequestApproval =
    user?.role === "agent" &&
    !!carrier?.w9?.file_path &&
    !!carrier?.coi?.file_path &&
    carrier?.coi?.status === "uploaded" &&
    carrier?.status !== "awaiting_approval";

  const handleRequestApproval = () =>
    handleAction(
      "request_approval",
      { carrier_id: carrier.id, coi_id: carrier.coi.id },
      "requesting",
    );
  // ──── Approve ──────────────────────────────────────────────────────────────────────────────────
  const RejectButton = ({ label, icon }: { label: string; icon: string }) => (
    <>
      <button
        className="btn btn-sm btn-outline-danger"
        style={{ fontSize: "13px" }}
        onClick={() => setShowRejectModal(true)}
        disabled={loadingAction !== null}
      >
        <i className={`bi ${icon} me-1`} />
        {loadingAction === "rejected" ? "Processing..." : label}
      </button>
      {showRejectModal && (
        <RejectCarrierModal
          carrier={carrier}
          onClose={() => setShowRejectModal(false)}
          onConfirm={async ({ blacklist, reason }) => {
            await handleReject({ blacklist, reason });
            setShowRejectModal(false);
          }}
        />
      )}
    </>
  );
  if (canApprove) {
    return (
      <div className="d-flex gap-2 flex-wrap">
        <span>
          <button
            className="btn btn-sm btn-success fw-medium"
            style={{ fontSize: "13px" }}
            disabled={loadingAction !== null}
            onClick={() => handleApprove("approved")}
          >
            <i className="bi bi-check-circle me-1" />{" "}
            {loadingAction === "approved" ? "Processing..." : "Approve"}
          </button>
        </span>

        <RejectButton label="Reject" icon="bi-x-circle" />
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────────────────
  if (carrier?.status === "approved" && user?.role === "admin") {
    return (
      <div className="d-flex gap-2 flex-wrap">
        <RejectButton label="Blacklist" icon="bi-slash-circle" />
      </div>
    );
  }
  // ─────────────────────────────────────────────────────────────────────────────────────
  if (canUnblacklist) {
    return (
      <div className="d-flex gap-2 flex-wrap">
        <button
          className="btn btn-sm btn-outline-success"
          style={{ fontSize: "13px" }}
          onClick={() => handleUnblacklist()}
        >
          <i className="bi bi-check-circle me-1" />
          {loadingAction === "unblacklisting" ? "Processing..." : "Unblacklist"}
        </button>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────────────────
  if (canRequestApproval) {
    return (
      <div className="d-flex gap-2 flex-wrap">
        <button
          className="btn btn-sm fw-medium text-white"
          style={{ backgroundColor: "#1a3a5c", fontSize: "13px" }}
          disabled={loadingAction !== null}
          onClick={() => handleRequestApproval()}
        >
          <i className="bi bi-send me-1" />
          {loadingAction === "requesting"
            ? "Processing request..."
            : "Request Carrier  Approval"}
        </button>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────────────────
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
