import { useState } from "react";
import { useAuth } from "../../../../Auth/AuthContext";
import {
  FormRow,
  PrimaryButton,
  SecondaryButton,
  SectionCard,
} from "../../../components/UIElements";
import { invokeFunction } from "../../../../../Helpers/utils";
import { addToCache, updateCache } from "../../../../../Helpers/Cache";
import { useQueryClient } from "@tanstack/react-query";
import { useShippersContext } from "../../../Context/Clients";
import { useAgentsContext } from "../../../../../Helpers/Agents";
import { CLIENT_FIELDS } from "./ClientFileds";

export default function AddClient({
  client,
  mode = "add",
  onClose,
  onCustomerAdded,
}: {
  client?: any;
  mode: "add" | "edit";
  onClose: () => void;
  onCustomerAdded?: (customer: {
    id: string;
    name: string;
    email: string;
    phone: string;
  }) => void;
}) {
  const queryClient = useQueryClient();
  const { session, profile } = useAuth();

  const [formData, setFormData] = useState({
    name: client?.name ?? "",
    company_name: client?.company_name ?? "",
    email: client?.email ?? "",
    phone: client?.phone ?? "",
    agent: client?.agent ?? profile.id,
    billing_street: client?.billing_street ?? "",
    billing_city: client?.billing_city ?? "",
    billing_state: client?.billing_state ?? "",
    billing_zip: client?.billing_zip ?? "",
    billing_country: client?.billing_country ?? "US",
  });
  const { data: Shippers = [] } = useShippersContext();
  const { data: agents = [] } = useAgentsContext();

  const [isAdding, setIsAdding] = useState(false);
  const [error, setError] = useState<string>("");

  const handleSubmit = async () => {
    setIsAdding(true);
    setError("");

    if (!session) {
      setError("Session not ready. Please wait a moment and try again.");
      setIsAdding(false);
      return;
    }

    const emailTaken = Shippers.some(
      (s) => s.email === formData.email && s.id !== client?.id,
    );
    if (emailTaken) {
      setError("A customer with this email is already registered.");
      setIsAdding(false);
      return;
    }

    try {
      const payload =
        mode === "edit"
          ? { action: "update_shipper", data: { ...formData, id: client.id } }
          : { action: "add_shipper", data: formData };

      const result = await invokeFunction(payload);
      mode === "edit"
        ? updateCache(queryClient, ["shippers"], result)
        : addToCache(queryClient, ["shippers"], result);
      onCustomerAdded?.(result[0]);
      setTimeout(() => {
        setIsAdding(false);
        onClose();
      }, 500);
    } catch (err: any) {
      setError(err.message || "Failed. Please try again.");
      setIsAdding(false);
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit();
      }}
    >
      <SectionCard
        title={mode === "edit" ? "Edit Customer" : "Add New Customer"}
      >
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

        {CLIENT_FIELDS.map(({ key, label, placeholder, type, required }) => (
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
        <FormRow label="Assigned Agent">
          {profile.role === "admin" ? (
            <select
              className="form-select"
              value={formData.agent}
              onChange={(e) =>
                setFormData({ ...formData, agent: e.target.value })
              }
            >
              {agents.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>
          ) : (
            <input className="form-control" value={profile.name} disabled />
          )}
        </FormRow>
        <div className="d-flex justify-content-end gap-2 mt-4">
          <SecondaryButton
            label="Cancel"
            icon="bi-x-circle"
            onClick={onClose}
          />
          <PrimaryButton
            label={
              isAdding
                ? "Saving..."
                : mode === "edit"
                  ? "Save Changes"
                  : "Add Customer"
            }
            icon={mode === "edit" ? "bi-floppy" : "bi-plus-circle"}
            type="submit"
            disabled={isAdding}
          />
        </div>
      </SectionCard>
    </form>
  );
}
