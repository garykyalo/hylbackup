import { useState } from "react";
import { useNavigate, useLocation, Navigate } from "react-router-dom";
import { supabase } from "../../../Helpers/supabase";
import { AuthShell } from "./AuthLayout";
import FormField from "./FormField";
import PasswordInput from "./PasswordInput";
import ForgotPasswordModal from "./ForgotPasswordModal";
import { useAuth } from "../AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [responseError, setResponseError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/dashboard";
  const { session } = useAuth();
  if (session) return <Navigate to="/dashboard" replace />;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      setResponseError(error.message);
      setLoading(false);
      return;
    }
    if (data.user) navigate(from);
  };

  return (
    <AuthShell width="360px">
      <h5 className="fw-semibold mb-1" style={{ color: "#1a3a5c" }}>
        Welcome back
      </h5>
      <p className="text-muted small mb-4">Sign in to your account</p>
      {responseError && (
        <p className="text-danger small mb-3">{responseError}</p>
      )}
      <form onSubmit={handleSubmit} noValidate>
        <FormField label="Email Address" error={errors.email}>
          <input
            type="email"
            className={`form-control ${errors.email ? "is-invalid" : ""}`}
            placeholder="you@hyl-us.com"
            value={email}
            required
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
        </FormField>

        <FormField label="Password" error={errors.password} className="mb-2">
          <PasswordInput
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            show={showPassword}
            onToggle={() => setShowPassword(!showPassword)}
          />
        </FormField>

        <div className="text-end mb-4">
          <button
            type="button"
            className="btn btn-link small text-decoration-none p-0"
            style={{ color: "#e8820c" }}
            onClick={() => setShowForgotPassword(true)}
          >
            Forgot password?
          </button>
        </div>

        <button
          type="submit"
          className="btn w-100 fw-semibold text-white"
          style={{ backgroundColor: "#1a3a5c" }}
          disabled={loading}
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>
      {showForgotPassword && (
        <ForgotPasswordModal onClose={() => setShowForgotPassword(false)} />
      )}
    </AuthShell>
  );
}
