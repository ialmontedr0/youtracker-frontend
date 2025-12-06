import React from "react";
import { Link, useLocation } from "react-router-dom";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();

  const navItems = [
    { label: "Inicio", to: "/" },
    { label: "Participantes", to: "/participants" },
  ];

  return (
    <nav className={`sidebar ${isOpen ? "open" : "closed"}`}>
      <ul className="nav-list">
        {navItems.map((item) => {
          const active = location.pathname === item.to;
          return (
            <li key={item.to}>
              <Link
                to={item.to}
                onClick={() => {
                  if (isOpen) onClose();
                }}
                style={{
                  fontWeight: active ? "bold" : "normal",
                }}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
