//───────────── Formatters ─────────────────────────────────────────────────
export const toFtIn = (inches: string) => {
  const n = parseFloat(inches);
  if (!n || isNaN(n)) return "—";
  const ft = Math.floor(n / 12);
  const i = Math.round(n % 12);
  return ft > 0 ? `${ft}' ${i}''` : `${i}''`;
};

//───────────── Dimensions ─────────────────────────────────────────────────
export const dims = (item: any) => [
  { label: "Length", value: toFtIn(item.length ?? "") },
  { label: "Width", value: toFtIn(item.width ?? "") },
  { label: "Height", value: toFtIn(item.height ?? "") },
  {
    label: "Weight",
    value: item.weight ? `${Number(item.weight).toLocaleString()} Lbs` : "—",
  },
];

//───────────── Styles ─────────────────────────────────────────────────────
export const cellStyle: React.CSSProperties = {
  padding: "8px 12px",
  borderRight: "0.5px solid #dee2e6",
  flex: 1,
};

export const labelStyle: React.CSSProperties = {
  fontSize: 10,
  color: "#6c757d",
  textTransform: "uppercase",
  letterSpacing: "0.04em",
  marginBottom: 2,
};

export const valueStyle: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 500,
  color: "#1a3a5c",
};
