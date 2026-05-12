import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./pages/Auth/AuthContext";

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { session, loading, profile } = useAuth();
  const location = useLocation();

  if (loading) return <div>Loading...</div>;

  if (!session) {
    return <Navigate to="/" replace state={{ from: location.pathname }} />;
  }
  if (profile.status === "pending") {
    return (
      <Navigate to="/setpassword" replace state={{ from: location.pathname }} />
    );
  }

  return children;
};
