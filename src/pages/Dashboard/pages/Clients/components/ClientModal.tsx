import { useState } from "react";
import { InfoField } from "../../Orders/OrderUtils";
import AddClient from "./AddClient";
import { SectionCard, SecondaryButton } from "../../../components/UIElements";

export default function ClientModal({
  client,
  onClose,
}: {
  client: any;
  onClose: () => void;
}) {
  const [mode, setMode] = useState<"add" | "view" | "edit">(
    client ? "view" : "add",
  );

  const clientAddress = (c: any) =>
    `${c.addresses.street}, ${c.addresses.city}, ${c.addresses.state} ${c.addresses.zip}, ${c.addresses.country}`;
  const address = client ? clientAddress(client) : "";
  const clientDetails = [
    { label: "Customer", value: client?.name },
    { label: "Company Name", value: client?.company_name },
    { label: "Email", value: client?.email },
    { label: "Phone", value: client?.phone },
    { label: "Assigned Agent", value: client?.agents?.name },
    { label: "Billing Address", value: address },
  ];

  return (
    <div className="overlay">
      <div
        className="modal-box bg-white p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <SectionCard
          title={
            mode === "view"
              ? "Client Details"
              : mode === "edit"
                ? "Edit Client"
                : "Add New Client"
          }
          actions={
            <div className="d-flex gap-2">
              {mode === "view" && (
                <SecondaryButton
                  label="Edit"
                  icon="bi-pencil"
                  onClick={() => setMode("edit")}
                />
              )}
              <SecondaryButton
                label="Close"
                icon="bi-x-circle"
                onClick={onClose}
              />
            </div>
          }
        >
          {mode === "view" ? (
            <div className="row">
              {clientDetails.map((f) => (
                <div className="mb-2 col-6" key={f.label}>
                  <InfoField label={f.label} value={f.value} />
                </div>
              ))}
            </div>
          ) : (
            <AddClient client={client} mode={mode} onClose={onClose} />
          )}
        </SectionCard>
      </div>
    </div>
  );
}
