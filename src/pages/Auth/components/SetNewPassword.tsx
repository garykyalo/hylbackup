import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthShell } from "./AuthLayout";
import FormField from "./FormField";
import PasswordInput from "./PasswordInput";
import { supabase } from "../../../Helpers/supabase";
import { SetPassword } from "../../../Helpers/auth";

const strengthLevel = (password: string) => {
  if (password.length === 0) return null;
  if (password.length < 8)
    return { label: "Too short", color: "#dc3545", width: "25%" };
  if (
    password.length < 10 ||
    !/[A-Z]/.test(password) ||
    !/[0-9]/.test(password)
  )
    return { label: "Fair", color: "#e8820c", width: "55%" };
  if (/[^A-Za-z0-9]/.test(password))
    return { label: "Strong", color: "#198754", width: "100%" };
  return { label: "Good", color: "#0d6efd", width: "80%" };
};

export default function SetNewPassword() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<{
    password?: string;
    confirmPassword?: string;
  }>({});
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const navigate = useNavigate();

  ///////////////////////////////////////////////////////////
  useEffect(() => {
    const getSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
    };
    getSession();
  }, []);
  ///////////////////////////////////////////////////////////
  const validate = () => {
    const newErrors: { password?: string; confirmPassword?: string } = {};
    const passwordRules = [
      {
        test: (p: string) => p.length >= 8,
        message: "Password must be at least 8 characters.",
      },
      {
        test: (p: string) => /[a-z]/.test(p),
        message: "Password must contain a lowercase letter.",
      },
      {
        test: (p: string) => /[A-Z]/.test(p),
        message: "Password must contain an uppercase letter.",
      },
      {
        test: (p: string) => /[0-9]/.test(p),
        message: "Password must contain a number.",
      },
      {
        test: (p: string) => /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/.test(p),
        message: "Password must contain a special character.",
      },
    ];

    if (!password) {
      newErrors.password = "Password is required.";
    } else {
      const failedRule = passwordRules.find((rule) => !rule.test(password));
      if (failedRule) newErrors.password = failedRule.message;
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    return newErrors;
  };
  /////////////////////////////////////////////////////////////
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    // TODO: call backend API to set password
    const response = await SetPassword(password, username);

    if (!response.success) {
      setErrors({ password: response.error });
      return;
    }
    setStatus("success");
  };

  const strength = strengthLevel(password);

  return (
    <AuthShell>
      {status === "success" ? (
        <div className="text-center py-3">
          <div
            className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
            style={{
              width: "56px",
              height: "56px",
              backgroundColor: "#d1fae5",
            }}
          >
            <span style={{ fontSize: "24px", color: "#065f46" }}>✓</span>
          </div>
          <h5 className="fw-semibold mb-1" style={{ color: "#1a3a5c" }}>
            Password Set!
          </h5>
          <p className="text-muted small">
            Your password has been saved. Proceed to login...
          </p>
          <button
            type="button"
            className="btn w-100 fw-semibold text-white"
            style={{ backgroundColor: "#1a3a5c" }}
            onClick={async () => {
              await supabase.auth.signOut();
              navigate("/");
            }}
          >
            Login
          </button>
        </div>
      ) : (
        <>
          <h5 className="fw-semibold mb-1" style={{ color: "#1a3a5c" }}>
            Set New Password
          </h5>
          <p className="text-muted small mb-4">
            Choose a secure password for your account.
          </p>

          {status === "error" && (
            <div
              className="alert alert-danger small py-2 px-3 mb-3"
              style={{ borderRadius: "8px" }}
            >
              Something went wrong. Please try again or request a new link.
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <FormField label="Username">
              <input
                type="text"
                className="form-control"
                placeholder="username"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                }}
              />
            </FormField>
            <FormField label="New Password" className="mb-1">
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

            {strength && (
              <div className="mb-3 mt-2">
                <div className="d-flex justify-content-between mb-1">
                  <span className="small text-muted">Strength</span>
                  <span
                    className="small fw-medium"
                    style={{ color: strength.color }}
                  >
                    {strength.label}
                  </span>
                </div>
                <div
                  className="rounded"
                  style={{ height: "4px", backgroundColor: "#e9ecef" }}
                >
                  <div
                    className="rounded"
                    style={{
                      height: "4px",
                      width: strength.width,
                      backgroundColor: strength.color,
                      transition: "width 0.3s ease",
                    }}
                  />
                </div>
              </div>
            )}

            <FormField label="Confirm Password" className="mb-4">
              <PasswordInput
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (errors.confirmPassword)
                    setErrors((prev) => ({
                      ...prev,
                      confirmPassword: undefined,
                    }));
                }}
                show={showConfirm}
                onToggle={() => setShowConfirm(!showConfirm)}
                error={errors.confirmPassword}
              />
            </FormField>

            <button
              type="submit"
              className="btn w-100 fw-semibold text-white"
              style={{ backgroundColor: "#1a3a5c" }}
            >
              Save Password
            </button>
          </form>
        </>
      )}
    </AuthShell>
  );
}
