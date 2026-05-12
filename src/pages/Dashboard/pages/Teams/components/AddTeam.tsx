import { useState } from "react";
import {
  FormRow,
  PrimaryButton,
  SecondaryButton,
  SectionCard,
} from "../../../components/UIElements";
import { useAction, useInvalidate } from "../../../../../Helpers/utils";

const TeamFields = [
  {
    key: "name",
    label: "Team Name",
    placeholder: "e.g. John Doe",
    type: "text",
    required: true,
  },

  {
    key: "phone",
    label: "Team Phone",
    placeholder: "e.g. 555-000-1234",
    type: "tel",
    required: true,
  },
];

export default function AddTeam({
  setShowModal,
}: {
  setShowModal: (show: boolean) => void;
}) {
  //─────────────────────────────────────────────────────────────────────────
  const invalidate = useInvalidate();
  const [formData, setFormData] = useState({ name: "", phone: "" });
  const [error, setError] = useState<string>("");
  const { handleAction, loadingAction } = useAction(["teams"]);
  const isAdding = loadingAction === "adding";
  //─────────────────────────────────────────────────────────────────────────
  const handleSubmit = async () => {
    setError("");

    try {
      await handleAction("add_team", formData, "adding", "add");
      invalidate(["agents"]);
      setShowModal(false);
    } catch (err: any) {
      setError(err.message || "Failed. Please try again.");
    }
  };
  //─────────────────────────────────────────────────────────────────────────
  return (
    <div
      className="modal d-block"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content" style={{ borderRadius: 12 }}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
          >
            <SectionCard title="Add New Team  ">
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

              {TeamFields.map(({ key, label, placeholder, type, required }) => (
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
                  onClick={() => setShowModal(false)}
                />
                <PrimaryButton
                  label={isAdding ? "Adding ..." : "Add Team"}
                  icon="bi-plus-circle"
                  type="submit"
                  disabled={isAdding}
                />
              </div>
            </SectionCard>
          </form>
        </div>{" "}
      </div>{" "}
    </div>
  );
}
