import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../Auth/AuthContext";
import { supabase } from "../../../Helpers/utils";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const logout = async () => {
    await supabase.auth.signOut();
    navigate("/", { replace: true });
  };
  const { profile } = useAuth();

  const menuItems = [
    { path: "/dashboard", icon: "bi bi-grid-fill", label: "Dashboard" },
    { path: "/dashboard/orders", icon: "bi bi-box-seam-fill", label: "Orders" },
    {
      path: "/dashboard/carriers",
      icon: "bi bi-truck-front-fill",
      label: "Carriers",
    },
    ...(profile?.role === "admin"
      ? [
          {
            path: "/dashboard/users",
            icon: "bi bi-people-fill",
            label: "Users",
          },
        ]
      : []),
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <div className={`sidebar-container ${isOpen ? "open" : ""}`}>
        {/* Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--wa-border)]">
          <span className="text-xl font-semibold">Agent Dashboard</span>
        </div>

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto py-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => onClose && onClose()}
                className={`flex items-center gap-4 px-5 py-3 transition-colors ${
                  isActive
                    ? "bg-[var(--wa-gray-bg)] text-[var(--wa-blue)] border-r-4 border-[var(--wa-blue)]"
                    : "text-[var(--wa-text-primary)] hover:bg-[var(--wa-gray-bg)]"
                }`}
              >
                <i className={item.icon}></i>
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="border-t border-[var(--wa-border)] p-4">
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-4 py-2 text-[var(--wa-text-secondary)] hover:bg-[var(--wa-gray-bg)] rounded-lg transition-colors"
          >
            <i className="bi bi-box-arrow-right"></i>
            <span>Logout</span>
          </button>
        </div>
      </div>
    </>
  );
}
