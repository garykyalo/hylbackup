import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../Auth/AuthContext";
import { supabase } from "../../../Helpers/supabase";
import { getInitials } from "../../../Helpers/format";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const NavItem = ({
  item,
  isActive,
  onClose,
}: {
  item: any;
  isActive: boolean;
  onClose: () => void;
}) => (
  <Link
    to={item.path}
    onClick={onClose}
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

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { profile } = useAuth();

  const logout = async () => {
    await supabase.auth.signOut();
    navigate("/", { replace: true });
  };

  const menuItems = [
    { path: "/dashboard", icon: "bi bi-grid-fill", label: "Dashboard" },
    { path: "/dashboard/orders", icon: "bi bi-box-seam-fill", label: "Orders" },
    {
      path: "/dashboard/carriers",
      icon: "bi bi-truck-front-fill",
      label: "Carriers",
    },
    {
      path: "/dashboard/clients",
      icon: "bi bi-person-lines-fill",
      label: "Clients",
    },
  ];

  const adminItems = [
    { path: "/dashboard/agents", icon: "bi bi-people-fill", label: "Agents" },
    { path: "/dashboard/teams", icon: "bi bi-diagram-3-fill", label: "Teams" },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <div className={`sidebar-container ${isOpen ? "open" : ""}`}>
        {/* Header */}
        <div className="px-5 py-4 border-b border-[var(--wa-border)]">
          <img
            src="/Logo-HYL-Color-Hori-web.png"
            alt="HYL Logistics"
            style={{
              width: "100%",
              maxWidth: 160,
              display: "block",
              margin: "0 auto 6px",
            }}
          />
          <div
            className="text-center text-muted"
            style={{
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            HYL Portal
          </div>
          <Link
            to="/dashboard/profile"
            onClick={onClose}
            className="d-flex align-items-center justify-content-between px-2 py-2 rounded-lg text-decoration-none"
            style={{ background: "#f8fafc", border: "0.5px solid #e5e7eb" }}
          >
            <div
              className="d-flex align-items-center justify-content-center rounded-circle text-white fw-bold flex-shrink-0"
              style={{
                width: 28,
                height: 28,
                fontSize: 10,
                backgroundColor: "#1a3a5c",
              }}
            >
              {getInitials(profile?.name ?? "?")}
            </div>
            <span style={{ fontSize: 12, fontWeight: 500, color: "#1a3a5c" }}>
              {profile?.name}
            </span>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-2">
          {menuItems.map((item) => (
            <NavItem
              key={item.path}
              item={item}
              isActive={location.pathname === item.path}
              onClose={onClose}
            />
          ))}
          {profile?.role === "admin" && (
            <>
              <hr className="mx-3 my-1" style={{ borderColor: "#080808" }} />
              {adminItems.map((item) => (
                <NavItem
                  key={item.path}
                  item={item}
                  isActive={location.pathname === item.path}
                  onClose={onClose}
                />
              ))}
            </>
          )}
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
