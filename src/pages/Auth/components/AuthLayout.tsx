export function AuthLogo() {
  return (
    <div className="text-center mb-3">
      <div className="border-b border-[var(--wa-border)]">
        <img src="/Logo-HYL-Color-Vert-web.png" alt="HYL Portal" />
      </div>
    </div>
  );
}

export function AuthFooter() {
  return (
    <p className="text-center text-muted small mt-3">
      © {new Date().getFullYear()} HYL LLC. All rights reserved.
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
