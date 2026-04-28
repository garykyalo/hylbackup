//── Helper functions ────────────────────────────────────────────────────────────
export const getInitials = (name: string) =>
  name
    ?.split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

//──  Badge button ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
export function BadgeButton({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        background: "none",
        border: "",
        padding: 0,
        cursor: "pointer",
        transition: "opacity 0.15s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.75")}
      onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
    >
      {children}
    </button>
  );
}
//── Status Badge ───────────────────────────────────────────────────────
export function StatusBadge({
  bg,
  color,
  label,
  icon,
}: {
  bg: string;
  color: string;
  label: string;
  icon: string;
}) {
  return (
    <span
      className="badge fw-medium d-inline-flex align-items-center gap-1"
      style={{
        backgroundColor: bg,
        color,
        fontSize: "12px",
        padding: "4px 10px",
        borderRadius: "20px",
      }}
    >
      <i className={`bi ${icon}`} />
      {label}
    </span>
  );
}

//── Variants ────────────────────────────────────────────────────────────────
export const variants = {
  default: { bg: "#f3f4f6", color: "#6b7280", icon: "bi-dash-circle" },
  warning: { bg: "#fef3c7", color: "#92400e", icon: "bi-exclamation-circle" },
  success: { bg: "#d1fae5", color: "#065f46", icon: "bi-check-circle" },
  danger: { bg: "#fee2e2", color: "#991b1b", icon: "bi-x-circle" },
  info: { bg: "#dbeafe", color: "#1e40af", icon: "bi-hourglass-split" },
};

type Variant = keyof typeof variants;

const badge = (variant: Variant, label: string, iconOverride?: string) => {
  const v = variants[variant];
  return { bg: v.bg, color: v.color, label, icon: iconOverride ?? v.icon };
};

//── W9 ──────────────────────────────────────────────────────────────────────
export const W9Badge = ({ carrier }: { carrier: any }) => (
  <StatusBadge
    {...(carrier.w9_path !== null
      ? badge("success", "W9 on File", "bi-file-earmark-check")
      : badge("default", "W9 Missing", "bi-file-earmark-x"))}
  />
);

//── COI ─────────────────────────────────────────────────────────────────────
export type CoiStatus = "valid" | "expiring_soon" | "expired" | "missing";

export function getCoiStatus(carrier: any): {
  coistatus: CoiStatus;
  days: number | null;
} {
  const expiryDate = carrier?.carrier_coi?.[0]?.expiration_date;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = expiryDate
    ? Math.ceil((new Date(expiryDate).getTime() - today.getTime()) / 86400000)
    : null;
  const coistatus: CoiStatus =
    days === null
      ? "missing"
      : days < 0
        ? "expired"
        : days < 7
          ? "expiring_soon"
          : "valid";
  return { coistatus, days };
}

export const CoiBadge = ({ carrier }: { carrier: any }) => {
  const { coistatus, days } = getCoiStatus(carrier);
  const map: Record<CoiStatus, ReturnType<typeof badge>> = {
    valid: badge("success", "COI Valid", "bi-shield-check"),
    expiring_soon: badge(
      "warning",
      `COI Expiring in ${days} day${days === 1 ? "" : "s"}`,
      "bi-shield-exclamation",
    ),
    expired: badge("danger", "COI Expired", "bi-shield-x"),
    missing: badge("default", "COI Missing", "bi-shield-slash"),
  };
  return <StatusBadge {...map[coistatus]} />;
};

//── Agreement ────────────────────────────────────────────────────────────────
export const AgreementBadge = ({ carrier }: { carrier: any }) => {
  const agreement = carrier.carrier_agreements?.[0];
  const status = !agreement
    ? "not_sent"
    : agreement.agreement_status === "sent"
      ? "sent"
      : agreement.agreement_status === "signed"
        ? "signed"
        : "expired";
  const map = {
    not_sent: badge("default", "Agreement Not Sent", "bi-file-earmark-x"),
    sent: badge("info", "Awaiting Signature"),
    signed: badge("success", "Agreement Signed", "bi-file-earmark-check"),
    expired: badge("danger", "Agreement Expired", "bi-file-earmark-x"),
  };
  return <StatusBadge {...map[status]} />;
};

//── Carrier Status ───────────────────────────────────────────────────────────
export const CarrierStatusBadge = ({
  status,
}: {
  status: "awaiting_approval" | "approved" | "rejected" | "blacklisted";
}) => {
  const map = {
    awaiting_approval: badge("warning", "Awaiting Approval"),
    approved: badge("success", "Approved", "bi-patch-check"),
    rejected: badge("danger", "Rejected", "bi-patch-exclamation"),
    blacklisted: badge("danger", " BlackListed", "bi-patch-exclamation"),
  };
  return <StatusBadge {...(map[status] ?? map["awaiting_approval"])} />;
};
