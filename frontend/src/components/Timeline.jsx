import React from "react";
import { Clock } from "lucide-react";

export default function Timeline({ timeline }) {
  return (
    <div className="timeline-section card">
      <style>{`
        .timeline-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1.25rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.75rem;
        }
        .timeline-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-main);
        }
        .timeline-container {
          position: relative;
          padding-left: 1.5rem;
          max-height: 180px;
          overflow-y: auto;
        }
        /* Thin solid timeline vertical bar */
        .timeline-container::before {
          content: "";
          position: absolute;
          left: 4px;
          top: 0.5rem;
          bottom: 0.5rem;
          width: 1px;
          background: var(--border-color);
        }
        .timeline-node {
          position: relative;
          margin-bottom: 1rem;
        }
        .timeline-node:last-child {
          margin-bottom: 0;
        }
        /* Tiny black square node indicator */
        .timeline-dot {
          position: absolute;
          left: -1.5rem;
          top: 0.45rem;
          width: 9px;
          height: 9px;
          background-color: var(--bg-card);
          border: 1px solid var(--border-color);
          z-index: 2;
        }
        .timeline-dot.error { background-color: var(--color-error); }
        .timeline-dot.warn { background-color: var(--color-warn); }
        .timeline-dot.info { background-color: var(--color-info); }

        .timeline-content {
          border: 1px solid var(--border-color);
          padding: 0.5rem 0.85rem;
          background: var(--bg-card);
        }
        .timeline-time {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          color: var(--text-muted);
          font-weight: 600;
          margin-bottom: 0.15rem;
        }
        .timeline-msg {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-main);
          word-break: break-word;
        }
        .no-timeline {
          padding: 2rem 1rem;
          text-align: center;
          color: var(--text-muted);
          font-size: 0.85rem;
        }
      `}</style>

      <div className="timeline-header">
        <Clock size={18} />
        <h3 className="timeline-title">Event Timeline</h3>
      </div>

      {timeline && timeline.length > 0 ? (
        <div className="timeline-container">
          {timeline.map((item, index) => {
            const isOmitted = item.time === "...";
            return (
              <div key={index} className="timeline-node">
                <div className={`timeline-dot ${isOmitted ? "info" : item.level.toLowerCase()}`} />
                <div className="timeline-content">
                  <div className="timeline-time">{item.time}</div>
                  <div className="timeline-msg" style={{ fontFamily: isOmitted ? "var(--font-sans)" : "var(--font-mono)" }}>
                    {item.event}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="no-timeline">
          No key events captured in the timeline logs.
        </div>
      )}
    </div>
  );
}
