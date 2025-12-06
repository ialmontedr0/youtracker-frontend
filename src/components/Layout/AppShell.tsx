import React, { useState } from "react";
import { Sidebar } from "./Sidebar";
import Header from "./Header";

const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

    const handleToggle = () => {
        setSidebarOpen((prev) => !prev);
    }

    const handleClose = () => {
        setSidebarOpen(false);
    }
  return (
    <div className="app-shell">
      <Sidebar isOpen={sidebarOpen} onClose={handleClose}/>
      <div style={{ flex: 1 }}>
        <Header onToggleSidebar={handleToggle} />
        <div className="main-content">
            {children}
        </div>
      </div>
    </div>
  );
};

export default AppShell;
