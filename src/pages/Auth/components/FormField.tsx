interface FormFieldProps {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}

export default function FormField({
  label,
  error,
  children,
  className = "mb-3",
}: FormFieldProps) {
  return (
    <div className={className}>
      <label
        className="form-label fw-medium small"
        style={{ color: "#1a3a5c" }}
      >
        {label}
      </label>
      {children}
      {error && <div className="invalid-feedback d-block">{error}</div>}
    </div>
  );
}
