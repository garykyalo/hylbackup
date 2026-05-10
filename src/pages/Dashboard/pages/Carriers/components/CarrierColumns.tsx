import {
  CarrierStatusBadge,
  W9Badge,
  CoiBadge,
  AgreementBadge,
} from "../Helpers";

const simpleCol = (header: string, key: string) => ({
  header,
  render: (carrier: any) => (
    <div className="px-3" style={{ fontSize: "14px" }}>
      {carrier[key]}
    </div>
  ),
});

const companyNameCol = {
  header: "Company",
  render: (carrier: any) => (
    <>
      <span
        className="fw-semibold"
        style={{ color: "#1a3a5c", fontSize: "14px" }}
      >
        {carrier.carrier_name}
      </span>
      <div className="text-muted" style={{ fontSize: "11px" }}>
        {carrier.address?.city}, {carrier.address?.state} {carrier.address?.zip}
      </div>
    </>
  ),
};

//─────── Approved Status───────────────────────────────────────────────────────────────────────────────────────────────────
const actionCol = (navigate: any, user: any) => ({
  header: "Actions",
  render: (carrier: any) => {
    const isReview =
      user?.role === "admin" && carrier.status === "awaiting_approval";
    return (
      <button
        className={`btn btn-sm ${isReview ? "btn-warning" : "btn-outline-secondary"}`}
        onClick={() => navigate(`/dashboard/carriers/${carrier.usdot}`)}
      >
        {isReview ? "Approve" : "View"}
      </button>
    );
  },
});
//───────  COLUMNS FUNCTION ───────────────────────────────────────────────────────────────────────────────────────────────────
const w9Col = {
  header: "W9",
  render: (carrier: any) => <W9Badge carrier={carrier} />,
};
const coiCol = {
  header: "COI",
  render: (carrier: any) => <CoiBadge carrier={carrier} />,
};
const agreementCol = {
  header: "Agreement",
  render: (carrier: any) => <AgreementBadge carrier={carrier} />,
};
const statusCol = {
  header: "Status",
  render: (carrier: any) => <CarrierStatusBadge status={carrier.status} />,
};

export const getCarrierColumns = (navigate: any, user: any) => [
  companyNameCol,
  simpleCol("USDOT #", "usdot"),
  simpleCol("MC #", "mc_number"),
  simpleCol("Email", "email"),
  agreementCol,
  statusCol,
  w9Col,
  coiCol,
  actionCol(navigate, user),
];
