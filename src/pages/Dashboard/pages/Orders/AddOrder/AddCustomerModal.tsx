import { useState } from "react";
import { useAuth } from "../../../../Auth/AuthContext";
import {
  FormRow,
  ModalShell,
  PrimaryButton,
  SecondaryButton,
  SectionCard,
} from "../../../components/UIElements";
import { invokeFunction } from "../../../../../Helpers/utils";
import { addToCache } from "../../../Context";
import { useQueryClient } from "@tanstack/react-query";
import { useShippersContext } from "../../../Context";

const CUSTOMER_FIELDS = [
  {
    key: "name",
    label: "Customer Name",
    placeholder: "e.g. John Doe",
    type: "text",
    required: true,
  },
  {
    key: "company_name",
    label: "Company Name",
    placeholder: "e.g. Acme Manufacturing",
    type: "text",
    required: false,
  },
  {
    key: "email",
    label: "Email",
    placeholder: "e.g. john@acme.com",
    type: "email",
    required: true,
  },
  {
    key: "phone",
    label: "Phone",
    placeholder: "e.g. 555-000-1234",
    type: "tel",
    required: true,
  },
  {
    key: "billing_street",
    label: "Billing Street",
    placeholder: "e.g. 123 Industrial Blvd",
    type: "text",
    required: false,
  },
  {
    key: "billing_city",
    label: "City",
    placeholder: "e.g. Chicago",
    type: "text",
    required: false,
  },
  {
    key: "billing_state",
    label: "State",
    placeholder: "e.g. IL",
    type: "text",
    required: false,
  },
  {
    key: "billing_zip",
    label: "Zip",
    placeholder: "e.g. 60632",
    type: "text",
    required: false,
  },
  {
    key: "billing_country",
    label: "Country",
    placeholder: "e.g. US",
    type: "text",
    required: false,
  },
];

export default function AddCustomerModal({
  show,
  onClose,
  onCustomerAdded,
}: {
  show: boolean;
  onClose: () => void;
  onCustomerAdded: (customer: {
    id: string;
    name: string;
    email: string;
    phone: string;
  }) => void;
}) {
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    name: "",
    company_name: "",
    email: "",
    phone: "",
    agent: "",
    billing_street: "",
    billing_city: "",
    billing_state: "",
    billing_zip: "",
    billing_country: "US",
  });
  const { data: Shippers = [] } = useShippersContext();

  const [isAdding, setIsAdding] = useState(false);
  const [error, setError] = useState<string>("");

  const { session } = useAuth();

  const handleSubmit = async () => {
    setIsAdding(true);
    setError(""); // Clear previous errors
    if (!session) {
      setError("Session not ready. Please wait a moment and try again.");
      return;
    }
    // global email check across ALL shippers
    const emailExists = Shippers.some((s) => s.email === formData.email);

    if (emailExists) {
      setError("A customer with this email is already registered.");
      setIsAdding(false); // ✅
      return;
    }

    try {
      const payload = { ...formData, agent: session.user.id };
      const result = await invokeFunction({
        action: "add_shipper",
        data: payload,
      });
      addToCache(queryClient, ["shippers"], result);
      onCustomerAdded(result[0]);
      setFormData({
        ...Object.fromEntries(Object.keys(formData).map((k) => [k, ""])),
      } as typeof formData);

      // Wait before closing on success
      setTimeout(() => {
        setIsAdding(false);
        onClose();
      }, 500);
    } catch (err: any) {
      // Stay on modal and show error
      setError(err.message || "Failed to add customer. Please try again.");
      setIsAdding(false);
    }
  };

  if (!show) return null;

  return (
    <ModalShell onClose={onClose} width="700px">
      <SectionCard title="Add New Customer" className="mb-0">
        {/* Error Alert */}
        {error && (
          <div
            className="alert alert-danger d-flex align-items-center mb-3"
            role="alert"
          >
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            <div>{error}</div>
          </div>
        )}

        {CUSTOMER_FIELDS.map(({ key, label, placeholder, type, required }) => (
          <FormRow key={key} label={`${label}${required ? " *" : ""}`}>
            <input
              className="form-control"
              type={type}
              placeholder={placeholder}
              required={required}
              value={formData[key as keyof typeof formData]}
              onChange={(e) =>
                setFormData({ ...formData, [key]: e.target.value })
              }
            />
          </FormRow>
        ))}

        <div className="d-flex justify-content-end gap-2 mt-4">
          <SecondaryButton
            label="Cancel"
            icon="bi-x-circle"
            onClick={onClose}
          />
          <PrimaryButton
            label={isAdding ? "Adding Customer..." : "Add Customer"}
            icon="bi-plus-circle"
            type="button"
            disabled={isAdding}
            onClick={() => handleSubmit()}
          />
        </div>
      </SectionCard>
    </ModalShell>
  );
}
