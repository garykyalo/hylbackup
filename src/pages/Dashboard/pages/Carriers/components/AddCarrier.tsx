import { useState } from "react";
import { FormRow, SectionCard } from "../../../components/UIElements";
import { CarrierDetails } from "./FormFields";
import SearchCarriers from "./CarrierSearch";
import { invokeFunction } from "../../../../../Helpers/utils";
import { addToCache, updateCache } from "../../../Context";
import { useQueryClient } from "@tanstack/react-query";
import { PrimaryButton, SecondaryButton } from "../../../components/UIElements";

export default function AddCarrier({
  setShowModal,
  setSuccessMsg,
}: {
  setShowModal: (show: boolean) => void;
  setSuccessMsg: (msg: string) => void;
}) {
  const queryClient = useQueryClient();
  const [showFields, setShowFields] = useState(false);
  const [isAddingCarrier, setIsAddingCarrier] = useState(false);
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
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsAddingCarrier(true);
    try {
      const result = await invokeFunction({
        action: "add_carrier",
        data: carrierData,
      });
      addToCache(queryClient, ["carriers"], result);
      setSuccessMsg(carrierData.carrier_name);
    } finally {
      setIsAddingCarrier(false);
      setShowModal(false);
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
