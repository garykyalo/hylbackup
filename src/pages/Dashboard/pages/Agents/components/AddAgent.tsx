import { useState } from "react";
import { invokeFunction } from "../../../../../Helpers/utils";
import {
  PrimaryButton,
  SecondaryButton,
  FormRow,
  SectionCard,
} from "../../../components/UIElements";

const ROLES = ["agent", "admin"];

export default function AddAgent({
  agents,
  setShowModal,
  setSuccessMsg,
}: {
  agents: any;
  setShowModal: (show: boolean) => void;
  setSuccessMsg: (msg: string) => void;
}) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("agent");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async () => {
    if (agents.find((a: any) => a.email === email)) {
      setError("This email has already been invited.");
      return;
    }
    setSending(true);
    try {
      const res = await invokeFunction({
        action: "send_invite",
        data: { email, role },
      });

      if (res.code !== "invite_sent") return setError(res.code);
      setSuccessMsg(`Invite sent to ${email}.`);
      setShowModal(false);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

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
            <SectionCard title="Invite a New Agent">
              <p className="text-muted small mb-4">
                Enter the email and role. They'll receive a magic link to set up
                their account.
              </p>

              <FormRow label="Email Address *">
                <input
                  type="email"
                  className={`form-control ${error ? "is-invalid" : ""}`}
                  placeholder="agent@hyl-us.com"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                />
                {error && <div className="invalid-feedback">{error}</div>}
              </FormRow>

              <FormRow label="Role">
                <select
                  className="form-select"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r.charAt(0).toUpperCase() + r.slice(1)}
                    </option>
                  ))}
                </select>
              </FormRow>

              <div className="d-flex gap-2 justify-content-end mt-4">
                <SecondaryButton
                  label="Cancel"
                  icon="bi-x-lg"
                  onClick={() => setShowModal(false)}
                />
                <PrimaryButton
                  label={sending ? "Sending..." : "Send Invite"}
                  icon="bi-send"
                  type="submit"
                  disabled={sending}
                />
              </div>
            </SectionCard>
          </form>
        </div>
      </div>
    </div>
  );
}
