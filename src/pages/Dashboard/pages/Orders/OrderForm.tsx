import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { useOrderById } from "../../../../Helpers/Orders";

import { DataState } from "../../components/LoadState";
import { INITIAL_FORM, FormFieldType } from "./AddOrder/FormField";
import { useAction } from "../../../../Helpers/utils";

import CustomerInfo from "./AddOrder/Customerinfo";
import PaymentInfo from "./AddOrder/Paymentinfo";
import OrderItems from "./orderItems/AddOrderItems";
import AddressBlock from "./AddOrder/AddressBlock";
import AgreementType from "./AddOrder/AgreementType";
import { validateAddress, getAddress } from "./OrderUtils";
import StepFlow, { FlowStep } from "./AddOrder/StepsWrapper";
// ──────────────────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────────────────────
export default function OrderForm({ mode }: { mode: string }) {
  const [form, setForm] = useState<FormFieldType>(INITIAL_FORM);
  const { handleAction, loadingAction } = useAction(["orders"]);
  const isSubmitting = loadingAction === "submit";
  const [selectedCustomer, setSelectedCustomer] = useState();

  const navigate = useNavigate();

  // ── Edit mode ──────────────────────────────────────────────────────────────
  const { orderid } = useParams();
  const { order, isLoading } = useOrderById(mode === "edit" ? orderid! : "");

  useEffect(() => {
    if (mode === "edit" && order) setForm({ ...order, items: order.items });
  }, [order, mode]);

  if (mode === "edit" && isLoading)
    return <DataState isLoading={isLoading} data={order} title="Order" />;

  // ── Submit ─────────────────────────────────────────────────────────────────

  const handleSubmit = async () => {
    console.log("form being submited", form);
    try {
      const result = await handleAction("add_order", form, "submit", "add");
      navigate(`/dashboard/orders/${result.id}`);
    } catch (err: any) {}
  };
  console.log("form data", form);

  // ── Steps ──────────────────────────────────────────────────────────────────
  const steps: FlowStep[] = [
    {
      label: "Customer",
      validate: () => (!form.client_id ? "Please select a customer." : null),
      content: (
        <CustomerInfo
          selectedCustomer={selectedCustomer}
          setSelectedCustomer={setSelectedCustomer}
          onChange={(customer) =>
            setForm((prev) => ({ ...prev, client_id: customer.id }))
          }
        />
      ),
    },
    {
      label: "Order Pickup",
      validate: () => validateAddress(getAddress(form, "origin")),
      content: (
        <AddressBlock
          title="Pickup Address"
          data={getAddress(form, "origin")}
          onChange={(next) =>
            setForm({
              ...form,
              origin: next.address,
              origin_contact: next.contact,
              origin_phone: next.phone,
            })
          }
        />
      ),
    },
    {
      label: "Order Delivery",
      validate: () => validateAddress(getAddress(form, "destination")),
      content: (
        <AddressBlock
          title="Delivery Address"
          data={getAddress(form, "destination")}
          onChange={(next) =>
            setForm({
              ...form,
              destination: next.address,
              destination_contact: next.contact,
              destination_phone: next.phone,
            })
          }
        />
      ),
    },
    {
      label: "Agreement Type",
      validate: () =>
        !form.agreement_type ? "Please select an agreement type." : null,
      content: <AgreementType data={form} onChange={setForm} />,
    },
    {
      label: "Payment",
      validate: () =>
        !form.total_tariff ? "Please fill in payment info." : null,
      content: <PaymentInfo data={form} onChange={setForm} />,
    },
    {
      label: "Order Items",
      contentWidth: "col-12",
      validate: () =>
        form.order_items.length === 0 ? "Please add at least one item." : null,
      content: (
        <OrderItems
          data={form}
          onChange={(items) => setForm((p) => ({ ...p, order_items: items }))}
        />
      ),
    },
  ];

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <StepFlow
      steps={steps}
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      submitLabel="Create Order"
    />
  );
}
