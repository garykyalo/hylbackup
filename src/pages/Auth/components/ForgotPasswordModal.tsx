import { useState } from "react";
import { supabase } from "../../../Helpers/supabase";
import FormField from "./FormField";
export default function ForgotPasswordModal({
  onClose,
}: {
  onClose: () => void;
}) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/setpassword`,
    });
    setSent(true);
    setLoading(false);
  };

  return (
    <div className="overlay">
      <div
        className="modal-box bg-white p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h6 className="fw-semibold mb-0" style={{ color: "#1a3a5c" }}>
            Reset Password
          </h6>
          <button
            className="btn-close"
            style={{ fontSize: "12px" }}
            onClick={onClose}
          />
        </div>

        {sent ? (
          <div className="text-center py-3">
            <p className="small text-muted">
              If that email is registered, you'll receive a reset link shortly.
              Check your inbox.
            </p>
            <button
              className="btn w-100 fw-semibold text-white mt-3"
              style={{ backgroundColor: "#1a3a5c" }}
              onClick={onClose}
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <p className="small text-muted mb-3">
              Enter your email and we'll send you a link to reset your password.
            </p>
            <FormField label="Email Address">
              <input
                type="email"
                className="form-control"
                placeholder="you@hyl-us.com"
                value={email}
                required
                onChange={(e) => setEmail(e.target.value)}
              />
            </FormField>
            <button
              type="submit"
              className="btn w-100 fw-semibold text-white mt-3"
              style={{ backgroundColor: "#1a3a5c" }}
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
