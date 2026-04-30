import { useState, useEffect } from "react";
import { supabase } from "../../../../Helpers/utils";
import PageHeader from "../../components/PageHeader";
import TableLayout from "../../components/TableLayout";
import { Usercolumns } from "./components/UserColumns";
import AddUser from "./components/AddUser";

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  /////////////////////////////////////////////////////////////
  const fetchUsers = async () => {
    const { data, error } = await supabase.from("users").select("*");
    if (error) {
      console.log(error);
    }
    if (data) setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);
  /////////////////////////////////////////////////////////////

  return (
    <>
      <PageHeader
        title="Users"
        description="Manage team members and their access."
        buttonLabel="Add Agent"
        onButtonClick={() => setShowModal(true)}
      />
      {/* Success Alert */}
      {successMsg && (
        <div
          className="alert alert-success d-flex align-items-center gap-2 py-2 px-3 mb-3"
          style={{ borderRadius: "10px", fontSize: "14px" }}
        >
          <span>✓</span>
          <span>
            User has been invited. <strong>{successMsg}</strong>
          </span>
        </div>
      )}
      {/* Success Alert */}
      <TableLayout rows={users} columns={Usercolumns} />
      {showModal && (
        <AddUser
          users={users}
          setShowModal={setShowModal}
          setSuccessMsg={setSuccessMsg}
          fetchUsers={fetchUsers}
        />
      )}
    </>
  );
}
