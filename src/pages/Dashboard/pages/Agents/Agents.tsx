import { Routes, Route } from "react-router-dom";
import AgentsHome from "./components/AgentsHome";
import ViewAgent from "./ViewAgent";

export default function Agents() {
  return (
    <Routes>
      <Route path="/" element={<AgentsHome />} />
      <Route path="/:agentid" element={<ViewAgent />} />
    </Routes>
  );
}
