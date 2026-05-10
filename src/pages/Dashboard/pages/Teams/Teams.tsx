import { Routes, Route } from "react-router-dom";
import TeamsHome from "./components/TeamsHome";
import ViewTeam from "./ViewTeam";

export default function Teams() {
  return (
    <Routes>
      <Route path="/" element={<TeamsHome />} />
      <Route path="/:teamid" element={<ViewTeam />} />
    </Routes>
  );
}
