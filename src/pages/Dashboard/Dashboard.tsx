import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home/Home";
import Sidebar from "./components/Sidebar";
import Carriers from "./pages/Carriers/Carriers";
import Orders from "./pages/Orders/Orders";
import UsersPage from "./pages/Users/Users";

import "./dashboard.css";
import MobileButton from "./components/MobileButton";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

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
          <div className="container-fluid py-4 px-4">
            <Routes>
              <Route index element={<Home />} />
              <Route path="orders/*" element={<Orders />} />
              <Route path="carriers/*" element={<Carriers />} />
              <Route path="users" element={<UsersPage />} />
            </Routes>
          </div>
        </div>
      </div>
    </QueryClientProvider>
  );
}
