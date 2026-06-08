import React, { useState } from "react";
import { AlertCircle, ListFilter } from "lucide-react";

export default function ErrorTable({ topErrors }) {
  const [filter, setFilter] = useState("ALL");

  const filteredErrors = topErrors.filter((err) => {
    if (filter === "ALL") return true;
    return err.level === filter;
  });

  return (
    <div className="error-table-wrapper card">
      <style>{`
        .errors-section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 1.25rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.75rem;
        }
        .errors-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-main);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .filter-controls {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
        .filter-btn {
          font-size: 0.75rem;
          font-family: var(--font-mono);
          padding: 0.25rem 0.6rem;
          border: 1px solid var(--border-color);
          background: var(--bg-card);
          color: var(--text-main);
          cursor: pointer;
          font-weight: 600;
        }
        .filter-btn:hover {
          background: #f1f0ec;
        }
        .filter-btn.active {
          background: var(--border-color);
          color: var(--bg-card);
        }
        .errors-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          max-height: 180px;
          overflow-y: auto;
        }
        .error-item {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 1rem;
          padding: 0.75rem 1rem;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
        }
        .error-details {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          overflow: hidden;
        }
        .err-indicator {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.1rem 0.35rem;
          border: 1px solid var(--border-color);
          flex-shrink: 0;
        }
        .err-indicator.error { background-color: var(--color-error-bg); color: var(--color-error); border-color: var(--color-error); }
        .err-indicator.warn { background-color: var(--color-warn-bg); color: var(--color-warn); border-color: var(--color-warn); }

        .err-msg-container {
          overflow: hidden;
        }
        .err-msg {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-main);
          word-break: break-all;
        }
        .err-count {
          font-family: var(--font-mono);
          font-size: 0.85rem;
          font-weight: 700;
          background: var(--bg-main);
          border: 1px solid var(--border-color);
          padding: 0.15rem 0.45rem;
          flex-shrink: 0;
        }
        .no-errors {
          padding: 2rem 1rem;
          text-align: center;
          color: var(--text-muted);
          font-size: 0.85rem;
        }
      `}</style>

      <div className="errors-section-header">
        <h3 className="errors-title">
          <AlertCircle size={18} />
          <span>Clustered Issues</span>
        </h3>
        <div className="filter-controls">
          <ListFilter size={12} style={{ marginRight: "0.25rem", color: "var(--text-muted)" }} />
          <button
            onClick={() => setFilter("ALL")}
            className={`filter-btn ${filter === "ALL" ? "active" : ""}`}
            type="button"
          >
            ALL
          </button>
          <button
            onClick={() => setFilter("ERROR")}
            className={`filter-btn ${filter === "ERROR" ? "active" : ""}`}
            type="button"
          >
            ERRORS
          </button>
          <button
            onClick={() => setFilter("WARN")}
            className={`filter-btn ${filter === "WARN" ? "active" : ""}`}
            type="button"
          >
            WARNINGS
          </button>
        </div>
      </div>

      {filteredErrors.length > 0 ? (
        <div className="errors-list">
          {filteredErrors.map((err, idx) => (
            <div key={`${err.level}-${idx}`} className="error-item">
              <div className="error-details">
                <span className={`err-indicator ${err.level.toLowerCase()}`}>
                  {err.level}
                </span>
                <div className="err-msg-container">
                  <span className="err-msg">{err.message}</span>
                </div>
              </div>
              <div className="err-count">
                {err.count}x
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-errors">
          No logs matching "{filter}" severity filters found.
        </div>
      )}
    </div>
  );
}
