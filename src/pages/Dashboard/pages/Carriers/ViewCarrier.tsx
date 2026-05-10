import ViewHeader from "./ViewCarrrier/Header/Header";
import CarrierProfile from "./ViewCarrrier/Profile";
import { useNavigate } from "react-router-dom";

export default function ViewCarrier() {
  const navigate = useNavigate();

  return (
    <>
      <button
        className="btn btn-sm btn-outline-secondary mb-3 d-flex align-items-center gap-1"
        style={{ fontSize: "13px" }}
        onClick={() => navigate("/dashboard/carriers")}
      >
        <i className="bi bi-arrow-left" /> Back to Carriers
      </button>
      <ViewHeader />
      <CarrierProfile />
    </>
  );
}
