import React from "react";
import { Folder } from "lucide-react";
import Home from "./pages/Home";

export default function App() {
  return (
    <div className="app-shell">
      <style>{`
        .app-navbar {
          background: var(--bg-card);
          border-bottom: 1px solid var(--border-color);
          position: sticky;
          top: 0;
          z-index: 100;
          padding: 0.75rem 1.5rem;
        }
        .nav-content {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .logo-box {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-main);
        }
        .logo-text {
          font-family: var(--font-serif);
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: -0.02em;
        }
        .nav-links {
          display: flex;
          align-items: center;
        }
        .status-badge {
          font-size: 0.7rem;
          color: var(--text-main);
          font-family: var(--font-mono);
          border: 1px solid var(--border-color);
          padding: 0.2rem 0.4rem;
        }
        .footer {
          border-top: 1px solid var(--border-color);
          padding: 1rem 1.5rem;
          margin-top: 2rem;
          text-align: center;
          background: var(--bg-card);
        }
        .footer-text {
          font-size: 0.7rem;
          color: var(--text-muted);
          font-family: var(--font-mono);
        }
      `}</style>

      <header className="app-navbar">
        <div className="nav-content">
          <div className="logo-box">
            <Folder size={18} />
            <span className="logo-text">Token Manager</span>
          </div>

          <nav className="nav-links">
            <span className="status-badge">
              LOCAL STATION
            </span>
          </nav>
        </div>
      </header>

      <main className="app-main-content">
        <Home />
      </main>

      <footer className="footer">
        <div className="footer-text">
          // TOKEN MANAGER // SECURE SANDBOX //
        </div>
      </footer>
    </div>
  );
}
