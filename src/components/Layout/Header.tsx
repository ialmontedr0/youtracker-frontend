// src/components/Layout/Header.tsx
import React from "react";

interface HeaderProps {
  onToggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ onToggleSidebar }) => {
  return (
    <header className="header">
      <button className="menu-button" onClick={onToggleSidebar}>
        ☰
      </button>
      <h1 style={{ margin: 0, paddingLeft: 16 }}>YouTracker</h1>
      {/* Aquí podrías añadir otros elementos: user avatar, settings, tema switcher, etc. */}
    </header>
  );
};

export default Header;
