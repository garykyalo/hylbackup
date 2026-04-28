import CarrierHome from "./components/CarrierHome";
import { Routes, Route } from "react-router-dom";
import ViewCarrier from "./ViewCarrier";

export default function Carriers() {
  return (
    <>
      <Routes>
        <Route path="/" element={<CarrierHome />} />
        <Route path="/:usdot" element={<ViewCarrier />} />
      </Routes>
    </>
  );
}
