export function AuthLogo() {
  return (
    <div className="text-center mb-3">
      <div
        className="d-inline-block px-4 py-2 rounded mb-2"
        style={{ backgroundColor: "#1a3a5c" }}
      >
        <span
          className="text-white fw-bold fs-4"
          style={{ letterSpacing: "0.15em" }}
        >
          HYL
        </span>
      </div>
      <p
        className="text-uppercase fw-medium small mb-0"
        style={{ color: "#1a3a5c", letterSpacing: "0.1em" }}
      >
        Logistics Portal
      </p>
    </div>
  );
}

export function AuthFooter() {
  return (
    <p className="text-center text-muted small mt-3">
      © {new Date().getFullYear()} HYL Logistics LLC. All rights reserved.
    </p>
  );
}

export function AuthShell({
  children,
  width = "380px",
}: {
  children: React.ReactNode;
  width?: string;
}) {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f0f2f5",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem 1rem",
      }}
    >
      <div style={{ width: "100%", maxWidth: width }}>
        <AuthLogo />
        <div
          className="card border shadow-sm p-4"
          style={{ borderRadius: "16px" }}
        >
          {children}
        </div>
        <AuthFooter />
      </div>
    </div>
  );
}