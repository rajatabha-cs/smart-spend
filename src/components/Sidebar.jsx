import {
  LayoutDashboard,
  Receipt,
  BarChart3,
  Target,
  Settings,
  Wallet,
  FileText,
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {
  const navigationItems = [
    {
      label: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Transactions",
      path: "/transactions",
      icon: Receipt,
    },
    {
      label: "Analytics",
      path: "/analytics",
      icon: BarChart3,
    },
    {
      label: "Budgets",
      path: "/budgets",
      icon: Target,
    },
    {
      label: "Reports",
      path: "/reports",
      icon: FileText,
    },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Wallet size={19} />
        </div>

        <span className="sidebar-name"><NavLink to='/dashboard'>Smart Spend</NavLink></span>
      </div>

      <nav className="sidebar-navigation">
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-link ${
                  isActive ? "active" : ""
                }`
              }
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      
    </aside>
  );
}

export default Sidebar;