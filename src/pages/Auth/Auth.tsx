import { Route, Routes, Navigate } from "react-router-dom";
import "./auth.css";
import Login from "./components/Login";
import SetNewPassword from "./components/SetNewPassword";
import { useAuth } from "./AuthContext";

export default function Auth() {
  const { session } = useAuth();
  if (session) return <Navigate to="/dashboard" replace />;
  return (
    <div className="login">
      <div className="col-12 col-md-6 left"></div>
      <div className="col-12 col-md-6 right">
        <Routes>
          <Route index element={<Login />} />
          <Route path="setpassword" element={<SetNewPassword />} />
        </Routes>
      </div>
    </div>
  );
}
