interface PasswordInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  show: boolean;
  onToggle: () => void;
  error?: string;
  placeholder?: string;
}

export default function PasswordInput({
  value,
  onChange,
  show,
  onToggle,
  error,
  placeholder = "••••••••",
}: PasswordInputProps) {
  return (
    <div className="input-group">
      <input
        type={show ? "text" : "password"}
        className={`form-control ${error ? "is-invalid" : ""}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required
      />
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm px-3"
        onClick={onToggle}
        tabIndex={-1}
      >
        {show ? "Hide" : "Show"}
      </button>
      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  );
}
