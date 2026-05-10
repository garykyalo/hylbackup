import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home/Home";
import Sidebar from "./components/Sidebar";
import Carriers from "./pages/Carriers/Carriers";
//import Orders from "./pages/Orders/Orders";

import "./dashboard.css";
import MobileButton from "./components/MobileButton";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
////import Clients from "./pages/Clients/Clients";
import Agents from "./pages/Agents/Agents";
import Teams from "./pages/Teams/Teams";
import { AdminRoute } from "../Auth/AuthContext";
import ViewAgent from "./pages/Agents/ViewAgent";

const queryClient = new QueryClient();

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="relative">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        {/* Mobile menu button */}
        <MobileButton setSidebarOpen={setSidebarOpen} />
        <div className="main-content">
          <div className="container-fluid  px-4">
            <Routes>
              <Route index element={<Home />} />

              <Route path="carriers/*" element={<Carriers />} />
              <Route path="profile" element={<ViewAgent isOwnProfile />} />
              {/* 
               <Route path="orders/*" element={<Orders />} />
              <Route path="clients" element={<Clients />} />
              <Route path="profile" element={<ViewAgent isOwnProfile />} />
               */}
              {/* admin routes  */}

              <Route
                path="agents/*"
                element={
                  <AdminRoute>
                    <Agents />
                  </AdminRoute>
                }
              />
              <Route
                path="teams/*"
                element={
                  <AdminRoute>
                    <Teams />
                  </AdminRoute>
                }
              />
            </Routes>
          </div>
        </div>
      </div>
    </QueryClientProvider>
  );
}
