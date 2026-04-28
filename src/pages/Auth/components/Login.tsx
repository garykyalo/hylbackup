import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { handleLogin } from "../../../Helpers/auth";
import { AuthShell } from "./AuthLayout";
import FormField from "./FormField";
import PasswordInput from "./PasswordInput";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );
  const [responseError, setResponseError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/dashboard";

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};
    if (!email) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address.";
    }
    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    }
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    const { user, error } = await handleLogin(email, password);
    if (error) {
      setResponseError(error);
    }
    if (user) navigate(from);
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
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email)
                setErrors((prev) => ({ ...prev, email: undefined }));
            }}
          />
        </FormField>

        <FormField label="Password" error={errors.password} className="mb-2">
          <PasswordInput
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password)
                setErrors((prev) => ({ ...prev, password: undefined }));
            }}
            show={showPassword}
            onToggle={() => setShowPassword(!showPassword)}
            error={errors.password}
          />
        </FormField>

        <div className="text-end mb-4">
          <a
            href="#"
            className="small text-decoration-none"
            style={{ color: "#e8820c" }}
          >
            Forgot password?
          </a>
        </div>

        <button
          type="submit"
          className="btn w-100 fw-semibold text-white"
          style={{ backgroundColor: "#1a3a5c" }}
        >
          Sign In
        </button>
      </form>
    </AuthShell>
  );
}
