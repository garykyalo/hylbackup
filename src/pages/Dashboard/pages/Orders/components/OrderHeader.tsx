import { useNavigate, useParams } from "react-router-dom";
import { useOrderById } from "../../../Context";
import { DataState } from "../../../components/LoadState";
import { OrderStatusBadge } from "../OrderUtils";
import { PrimaryButton, SecondaryButton } from "../../../components/UIElements";

const formatDate = (date?: string) => {
  if (!date) return "—";
  return new Date(date).toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function OrderHeader({
  mode,
  primaryLabel,
  onPrimaryAction,
}: {
  mode: string;
  primaryLabel?: string;
  onPrimaryAction?: () => void;
}) {
  const navigate = useNavigate();
  const { orderid } = useParams();
  const { order, isLoading } = useOrderById(mode === "create" ? "" : orderid!);

  if (mode !== "create" && (isLoading || !order))
    return <DataState isLoading={isLoading} data={order} title="Order" />;
  //─────── Action Buttons ────────────────────────────────────────
  const ActionButtons = () => {
    //─────── Create mode buttons ────────────────────────────────────────
    if (mode === "create")
      return (
        <PrimaryButton
          type={onPrimaryAction ? "button" : "submit"}
          label={primaryLabel || "Create Order"}
          icon="bi-plus-lg"
          onClick={onPrimaryAction}
        />
      );
    //───────edit mode buttons ────────────────────────────────────────
    if (mode === "edit")
      return (
        <div className="d-flex gap-2 flex-wrap">
          <SecondaryButton
            label="Cancel"
            icon="bi-x-lg"
            onClick={() => navigate(-1)}
          />
          <PrimaryButton type="submit" label="Save Changes" icon="bi-floppy" />
        </div>
      );
    //───────view  mode buttons ────────────────────────────────────────
    return (
      <div className="d-flex gap-2 flex-wrap">
        <SecondaryButton
          label="Edit"
          icon="bi-pencil"
          onClick={() => navigate(`/dashboard/orders/${orderid}/edit`)}
        />
      </div>
    );
  };
  //─────── Return hender component ────────────────────────────────────────
  return (
    <div className="bg-light p-4 mb-3 sticky-top">
      <button
        className="btn btn-sm btn-outline-secondary mb-3 d-flex align-items-center gap-1"
        style={{ fontSize: "13px" }}
        onClick={() => navigate("/dashboard/orders")}
      >
        <i className="bi bi-arrow-left"></i> Back to Orders
      </button>
      <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
        <div>
          <h5 className="fw-semibold mb-1" style={{ color: "#1a3a5c" }}>
            {mode === "create" ? "Create Order" : `Order HYL-${order?.id}`}
          </h5>
          <p className="text-muted small mb-0">
            {mode === "create"
              ? "Fill in the details below to create a new order"
              : `Created At ${formatDate(order?.created_at)} · ${order?.shippers?.name}`}
          </p>
        </div>
        <div>{mode !== "create" && OrderStatusBadge(order!.status)}</div>
        <ActionButtons />
      </div>
    </div>
  );
}
