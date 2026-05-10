import { useState } from "react";

import PageHeader from "../../../components/PageHeader";
import TableLayout from "../../../components/TableLayout";
import {
  useAgentsContext,
  useTeamsContext,
} from "../../../../../Helpers/Agents";
import { TeamsColumns } from "./TeamsColumns";
import { useNavigate } from "react-router-dom";
import AddTeam from "./AddTeam";

export default function TeamsHome() {
  const [showModal, setShowModal] = useState(false);
  //─────────────────────────────────────────────────────────────────
  const { data: agents = [] } = useAgentsContext();
  const { data: teams = [] } = useTeamsContext();

  const navigate = useNavigate();

  //─────────────────────────────────────────────────────────────────

  return (
    <>
      <PageHeader
        title="Teams"
        description="Manage  Teams."
        buttonLabel="Add Team"
        onButtonClick={() => setShowModal(true)}
      />

      <TableLayout
        rows={teams}
        columns={TeamsColumns(
          (team) => navigate(`/dashboard/teams/${team.id}`),
          agents,
        )}
      />

      {showModal && <AddTeam setShowModal={setShowModal} />}
    </>
  );
}
