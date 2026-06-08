import React from "react";
import { AlertTriangle, Info, FileLineChart, Sparkles } from "lucide-react";

export default function SummaryCard({ filename, totalLines, stats, tokenMetrics }) {
  const { original, optimized, savings } = tokenMetrics || { original: 0, optimized: 0, savings: 0 };

  return (
    <div className="summary-wrapper">
      <style>{`
        .summary-header {
          margin-bottom: 1rem;
        }
        .file-info {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-muted);
          text-transform: uppercase;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-bottom: 1.5rem;
        }
        .stat-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          padding: 1.25rem;
        }
        .stat-icon-box {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          flex-shrink: 0;
          color: var(--text-main);
        }
        .stat-card.error .stat-icon-box { color: var(--color-error); }
        .stat-card.warn .stat-icon-box { color: var(--color-warn); }
        .stat-card.info .stat-icon-box { color: var(--color-info); }
        
        .stat-info-text {
          display: flex;
          flex-direction: column;
        }
        .stat-num {
          font-size: 1.75rem;
          font-weight: 700;
          font-family: var(--font-serif);
          line-height: 1.1;
        }
        .stat-label {
          font-size: 0.75rem;
          font-family: var(--font-mono);
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .savings-box {
          border: 1px solid var(--border-color);
          background: var(--bg-card);
          padding: 1.5rem;
          margin-bottom: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        @media (min-width: 768px) {
          .savings-box {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
        }
        .savings-meta {
          max-width: 650px;
        }
        .savings-header-row {
          font-family: var(--font-serif);
          font-size: 1.15rem;
          font-weight: 700;
          margin-bottom: 0.25rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .savings-desc {
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        .savings-compare {
          display: flex;
          gap: 1.5rem;
          margin-top: 0.75rem;
          font-family: var(--font-mono);
          font-size: 0.8rem;
        }
        .compare-label {
          color: var(--text-dark);
          text-transform: uppercase;
          margin-right: 0.25rem;
        }
        .compare-value {
          font-weight: 600;
          color: var(--text-main);
        }
        .savings-pct-container {
          background: var(--bg-main);
          border: 1px solid var(--border-color);
          padding: 1rem 1.75rem;
          text-align: center;
          flex-shrink: 0;
        }
        .pct-val {
          font-size: 2.25rem;
          font-weight: 700;
          font-family: var(--font-serif);
          color: var(--color-success);
          line-height: 1;
        }
        .pct-lbl {
          font-size: 0.7rem;
          font-family: var(--font-mono);
          color: var(--text-muted);
          text-transform: uppercase;
          margin-top: 0.25rem;
        }
      `}</style>

      <div className="summary-header">
        <div className="file-info">
          <span>DOCUMENT: <strong>{filename}</strong></span>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon-box">
            <FileLineChart size={20} />
          </div>
          <div className="stat-info-text">
            <div className="stat-num">{totalLines.toLocaleString()}</div>
            <div className="stat-label">Total Lines</div>
          </div>
        </div>

        <div className="stat-card error">
          <div className="stat-icon-box">
            <AlertTriangle size={20} />
          </div>
          <div className="stat-info-text">
            <div className="stat-num">{stats.ERROR || 0}</div>
            <div className="stat-label">Errors</div>
          </div>
        </div>

        <div className="stat-card warn">
          <div className="stat-icon-box">
            <AlertTriangle size={20} />
          </div>
          <div className="stat-info-text">
            <div className="stat-num">{stats.WARN || 0}</div>
            <div className="stat-label">Warnings</div>
          </div>
        </div>

        <div className="stat-card info">
          <div className="stat-icon-box">
            <Info size={20} />
          </div>
          <div className="stat-info-text">
            <div className="stat-num">{stats.INFO || 0}</div>
            <div className="stat-label">Info Lines</div>
          </div>
        </div>
      </div>

      <div className="savings-box">
        <div className="savings-meta">
          <div className="savings-header-row">
            <Sparkles size={16} />
            <span>AI Payload Optimization</span>
          </div>
          <p className="savings-desc">
            Redundant errors and trace logs have been clustered. This dramatically reduces token consumption, enabling direct context insertion for Large Language Models.
          </p>
          <div className="savings-compare">
            <div>
              <span className="compare-label">RAW TOKENS:</span>
              <span className="compare-value">{original.toLocaleString()}</span>
            </div>
            <div>
              <span className="compare-label">COMPRESSED:</span>
              <span className="compare-value">{optimized.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="savings-pct-container">
          <div className="pct-val">{savings}%</div>
          <div className="pct-lbl">REDUCTION</div>
        </div>
      </div>
    </div>
  );
}
