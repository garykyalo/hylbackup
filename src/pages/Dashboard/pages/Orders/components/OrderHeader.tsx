import { useNavigate, useParams } from "react-router-dom";
import { useOrderById } from "../../../../../Helpers/Orders";
import { DataState } from "../../../components/LoadState";
import { SecondaryButton } from "../../../components/UIElements";
import { useAction } from "../../../../../Helpers/utils";

const formatDate = (date?: string) => {
  if (!date) return "—";
  return new Date(date).toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export default function OrderHeader() {
  const navigate = useNavigate();
  const { orderid } = useParams();
  const { order, isLoading } = useOrderById(orderid!);
  const { handleAction, loadingAction } = useAction(["orders"]);
  const isDuplicating = loadingAction === "duplicate";

  if (isLoading || !order)
    return (
      <DataState isLoading={isLoading || !order} data={null} title="Order" />
    );

  const handleDuplicate = async () => {
    const result = await handleAction(
      "duplicate_order",
      { order_id: order.id },
      "duplicate",
      "add",
    );
    navigate(`/dashboard/orders/${result.id}`);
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
          <h5
            className="fw-semibold mb-1"
            style={{ color: "#1a3a5c", fontSize: "20px" }}
          >
            {`Order HYL-${order?.id}`}
          </h5>
          <p className="text-muted small mb-0 mt-2">
            {`Created At ${formatDate(order?.created_at)} `}
          </p>
        </div>

        <div className="d-flex gap-2 flex-wrap">
          <SecondaryButton
            label={isDuplicating ? "Duplicating..." : "Duplicate Order"}
            icon="bi-copy"
            onClick={handleDuplicate}
            isLoading={isDuplicating}
          />
        </div>
      </div>
    </div>
  );
}
