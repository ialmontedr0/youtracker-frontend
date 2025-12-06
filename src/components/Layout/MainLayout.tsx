import React from "react"
import { Link } from "react-router-dom"

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div className="app-shell">
            <header>
                <h1>YouTracker</h1>
                <nav>
                    <Link to="/">Inicio</Link>{" | "}
                    <Link to="/participants">Participantes</Link> 
                    
                </nav>
            </header>
            <main>
                {children}
            </main>
            <footer>
                <small>© 2025 - YouTracker</small>
            </footer>
        </div>
    )
}

export default MainLayout;