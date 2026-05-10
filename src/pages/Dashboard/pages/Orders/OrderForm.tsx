import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { addToCache } from "../../../../Helpers/Cache";
import { useOrderById } from "../../../../Helpers/Orders";

import { DataState } from "../../components/LoadState";
import { INITIAL_FORM, FormFieldType } from "./AddOrder/FormField";
import { invokeFunction } from "../../../../Helpers/utils";

import CustomerInfo from "./AddOrder/Customerinfo";
import PaymentInfo from "./AddOrder/Paymentinfo";
import OrderItems from "./orderItems/AddOrderItems";
import AddressBlock from "./AddOrder/AddressBlock";
import AgreementType from "./AddOrder/AgreementType";
import { validateAddress } from "./OrderUtils";
import StepFlow, { FlowStep } from "./AddOrder/StepsWrapper";

// ─────────────────────────────────────────────────────────────────────────────
export default function OrderForm({ mode }: { mode: string }) {
  const [form, setForm] = useState<FormFieldType>(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState();
  const queryClient = useQueryClient();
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
    setIsSubmitting(true);
    try {
      const result = await invokeFunction({ action: "add_order", data: form });
      addToCache(queryClient, ["orders"], [result]);
      navigate(`/dashboard/orders/${result.id}`);
    } catch (err) {
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  // ── Steps ──────────────────────────────────────────────────────────────────
  const steps: FlowStep[] = [
    {
      label: "Customer",
      validate: () => (!form.shipper_id ? "Please select a customer." : null),
      content: (
        <CustomerInfo
          selectedCustomer={selectedCustomer}
          setSelectedCustomer={setSelectedCustomer}
          onChange={(customer) =>
            setForm((prev) => ({ ...prev, shipper_id: customer.id }))
          }
        />
      ),
    },
    {
      label: "Order Pickup",
      validate: () => validateAddress("origin", form),
      content: (
        <AddressBlock
          data={form}
          title="Pickup"
          prefix="origin"
          onChange={setForm}
        />
      ),
    },
    {
      label: "Order Delivery",
      validate: () => validateAddress("destination", form),
      content: (
        <AddressBlock
          data={form}
          title="Delivery"
          prefix="destination"
          onChange={setForm}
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
