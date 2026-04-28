import { useState } from "react";
import { invokeFunction } from "../../../../../Helpers/utils";
import {
  PrimaryButton,
  SecondaryButton,
  FormRow,
} from "../../../components/UIElements";

const ROLES = ["Agent", "Admin"];

export default function AddUser({
  users,
  setShowModal,
  setSuccessMsg,
}: {
  users: any;
  setShowModal: (show: boolean) => void;
  setSuccessMsg: (msg: string) => void;
}) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Agent");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (users.find((u: any) => u.email === email)) {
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
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
      style={{ backgroundColor: "rgba(0,0,0,0.4)", zIndex: 1050 }}
      onClick={() => setShowModal(false)}
    >
      <div
        className="bg-white p-4"
        style={{
          width: "420px",
          borderRadius: "16px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h6 className="fw-semibold mb-0" style={{ color: "#1a3a5c" }}>
            Invite a New User
          </h6>
          <button
            className="btn btn-sm btn-light"
            style={{ borderRadius: "8px" }}
            onClick={() => setShowModal(false)}
          >
            ✕
          </button>
        </div>
        <p className="text-muted small mb-4">
          Enter the email and role. They'll receive a magic link to set up their
          account.
        </p>

        <form onSubmit={handleSubmit}>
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
                  {r}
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
        </form>
      </div>
    </div>
  );
}
