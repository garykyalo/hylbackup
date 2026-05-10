import { useState } from "react";
import { FormRow, SectionCard } from "../../../components/UIElements";
import { CarrierDetails } from "./FormFields";
import SearchCarriers from "./CarrierSearch";
import { PrimaryButton, SecondaryButton } from "../../../components/UIElements";
import { useAction } from "../../../../../Helpers/utils";

export default function AddCarrier({
  setShowModal,
  setNewCarrier,
}: {
  setShowModal: (show: boolean) => void;
  setNewCarrier: (carrier: { name: string; usdot: string } | null) => void;
}) {
  const [showFields, setShowFields] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [carrierData, setCarrierData] = useState({
    carrier_name: "",
    mc_number: "",
    usdot: "",
    email: "",
    phonenumber: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "",
  });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCarrierData((prev) => ({ ...prev, [name]: value }));
  };
  //─────── Handle Submit ────────────────────────────────────────
  const { handleAction, loadingAction } = useAction(["carriers"]);
  const isAddingCarrier = loadingAction === "adding";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const result = await handleAction(
        "add_carrier",
        carrierData,
        "adding",
        "add",
      );
      setNewCarrier({ name: result.carrier_name, usdot: result.usdot });
      setShowModal(false);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred",
      );
    }
  };

  //─────── Reusable Card ────────────────────────────────────────
  return (
    <div className="overlay">
      <div
        className="modal-box bg-white p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSubmit} noValidate={false}>
          <div className="bg-white">
            <SectionCard
              title="Create New Carrier"
              actions={
                !showFields ? (
                  <SecondaryButton
                    label="Enter Manually"
                    icon="bi-pencil"
                    onClick={() => setShowFields(true)}
                  />
                ) : (
                  <PrimaryButton
                    label="Search Directory"
                    icon="bi-search"
                    onClick={() => setShowFields(false)}
                  />
                )
              }
            >
              {error && (
                <div
                  className="alert alert-danger py-2"
                  style={{ fontSize: "14px" }}
                >
                  {error}
                </div>
              )}
              {!showFields ? (
                <SearchCarriers
                  setFormData={setCarrierData}
                  onFound={() => setShowFields(true)}
                />
              ) : (
                <>
                  {CarrierDetails.map((field) => (
                    <FormRow key={field.name} label={field.label}>
                      <input
                        type={field.type || "text"}
                        name={field.name}
                        className="form-control"
                        placeholder={field.placeholder || ""}
                        style={{ fontSize: "14px" }}
                        required={field.required}
                        value={
                          carrierData[field.name as keyof typeof carrierData] ||
                          ""
                        }
                        onChange={handleChange}
                      />
                    </FormRow>
                  ))}
                </>
              )}
            </SectionCard>
          </div>

          <div className="d-flex gap-2 justify-content-end mt-4">
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => setShowModal(false)}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn text-white fw-medium"
              style={{ backgroundColor: "#1a3a5c" }}
              disabled={isAddingCarrier}
            >
              {isAddingCarrier ? "Adding..." : "Add Carrier"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
