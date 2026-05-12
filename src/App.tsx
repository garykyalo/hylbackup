import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Auth from "./pages/Auth/Auth";
import Dashboard from "./pages/Dashboard/Dashboard";
import { ProtectedRoute } from "./ProtectedRoutes";
import { AuthProvider } from "./pages/Auth/AuthContext";

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route
            path="/dashboard/*"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route path="/*" element={<Auth />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}
