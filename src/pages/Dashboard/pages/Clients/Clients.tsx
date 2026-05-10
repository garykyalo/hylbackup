import { Route, Routes } from "react-router-dom";

import ClientsHome from "./components/ClientsHome";

export default function Clients() {
  return (
    <Routes>
      <Route path="/" element={<ClientsHome />} />
    </Routes>
  );
}
