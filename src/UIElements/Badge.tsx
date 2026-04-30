// ───────────  universal Badge colors───────────────────────────
export const statusColors = {
  success: { bg: "#d1fae5", color: "#065f46" },
  danger: { bg: "#fee2e2", color: "#991b1b" },
  neutral: { bg: "#dbeafe", color: "#1e40af" },
  warning: { bg: "#fef3c7", color: "#92400e" },
  purple: { bg: "#ede9fe", color: "#5b21b6" },
  orange: { bg: "#ffedd5", color: "#9a3412" },
  gray: { bg: "#f3f4f6", color: "#374151" },
  yellow: { bg: "#fef9c3", color: "#854d0e" },
  sky: { bg: "#e0f2fe", color: "#0369a1" },
} as const;

export type StatusColor = keyof typeof statusColors;
// ───────────  Reusable Badge───────────────────────────

export const Badge = ({
  label,
  color,
}: {
  label: string;
  color: StatusColor;
}) => (
  <span
    style={{
      ...statusColors[color],
      fontSize: 12,
      fontWeight: 500,
      padding: "3px 10px",
      borderRadius: 999,
      display: "inline-block",
    }}
  >
    {label}
  </span>
);
