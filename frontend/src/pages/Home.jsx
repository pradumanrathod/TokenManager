import React, { useState } from "react";
import { Copy, Check, RefreshCw, Terminal, ShieldAlert } from "lucide-react";
import UploadBox from "../components/UploadBox";
import SummaryCard from "../components/SummaryCard";
import ErrorTable from "../components/ErrorTable";
import Timeline from "../components/Timeline";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleUpload = async (file) => {
    setIsLoading(true);
    setError("");
    setData(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Log parsing failed.");
      }

      setData(result);
    } catch (err) {
      console.error(err);
      setError(err.message || "An unexpected network error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!data || !data.markdown) return;
    
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(data.markdown)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        })
        .catch((err) => {
          console.warn("Clipboard API failed, trying fallback...", err);
          fallbackCopy(data.markdown);
        });
    } else {
      fallbackCopy(data.markdown);
    }
  };

  const fallbackCopy = (text) => {
    try {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "fixed";
      textArea.style.top = "0";
      textArea.style.left = "0";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      
      const successful = document.execCommand("copy");
      document.body.removeChild(textArea);
      
      if (successful) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } else {
        console.error("Fallback copy failed.");
      }
    } catch (err) {
      console.error("Fallback copy threw an error:", err);
    }
  };

  const handleReset = () => {
    setData(null);
    setError("");
  };

  return (
    <div className="home-container">
      <style>{`
        .home-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 1rem;
        }
        
        .center-wrapper {
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-height: calc(100vh - 165px);
        }

        .upload-section {
          max-width: 1000px;
          width: 100%;
          margin: 0 auto;
        }

        .info-box-yellow {
          margin-top: 1.25rem;
          background: #fff9db;
          border: 1px solid #e8590c;
          color: #1c1c1c;
          padding: 1rem;
          text-align: left;
        }

        .info-box-title {
          font-family: var(--font-serif);
          font-weight: 700;
          font-size: 0.9rem;
          margin-bottom: 0.35rem;
          color: #e8590c;
          text-transform: uppercase;
        }

        .info-box-text {
          font-size: 0.8rem;
          line-height: 1.4;
        }

        .dashboard-section {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .results-columns {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }
        @media (min-width: 992px) {
          .results-columns {
            grid-template-columns: 1fr 1fr;
          }
        }

        .actions-panel {
          display: flex;
          justify-content: flex-end;
          gap: 0.5rem;
          margin-bottom: 0.25rem;
        }

        .preview-section {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          padding: 1rem;
        }
        .preview-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .preview-title {
          font-family: var(--font-serif);
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text-main);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .report-preview-box {
          background: #fbfaf7;
          border: 1px solid var(--border-color);
          padding: 0.75rem;
          max-height: 180px;
          overflow-y: auto;
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-main);
          white-space: pre-wrap;
          line-height: 1.4;
        }

        .error-message-box {
          display: flex;
          align-items: center;
          gap: 1rem;
          background-color: var(--color-error-bg);
          color: var(--color-error);
          border: 1px solid var(--color-error);
          padding: 1rem;
          max-width: 600px;
          margin: 1.5rem auto 0;
        }
      `}</style>

      {!data && (
        <div className="center-wrapper">
          <div className="upload-section">
            <UploadBox onUpload={handleUpload} isLoading={isLoading} />
            
            <div className="info-box-yellow">
              <div className="info-box-title">How Token Manager Works</div>
              <div className="info-box-text">
                Drop your server log file or paste raw log streams above. The tool filters noise, clusters identical errors, and creates a chronological key event timeline. It outputs a highly compressed markdown report. Copy it and paste directly into ChatGPT, Claude, or Gemini to troubleshoot bugs instantly without exceeding token limits.
              </div>
            </div>
          </div>
        </div>
      )}

      {error && !data && (
        <div className="error-message-box">
          <ShieldAlert size={18} style={{ flexShrink: 0 }} />
          <div>
            <div style={{ fontWeight: 700, fontSize: "0.85rem", marginBottom: "0.1rem" }}>Log Processing Interrupted</div>
            <div style={{ fontSize: "0.775rem" }}>{error}</div>
          </div>
        </div>
      )}

      {data && (
        <div className="dashboard-section">
          <div className="actions-panel">
            <button className="btn btn-secondary" onClick={handleReset} type="button">
              <RefreshCw size={12} />
              Reset
            </button>
            <button className="btn btn-primary" onClick={handleCopy} type="button">
              {copied ? <Check size={12} /> : <Copy size={12} />}
              {copied ? "Copied" : "Copy AI-Ready Report"}
            </button>
          </div>

          {/* Markdown Preview is now placed at the top of the dashboard */}
          <div className="preview-section card">
            <div className="preview-header">
              <div className="preview-title">
                <Terminal size={14} />
                <span>Generated Markdown Preview</span>
              </div>
              <button 
                className="btn btn-secondary" 
                onClick={handleCopy} 
                type="button" 
                style={{ padding: "0.35rem 0.75rem", fontSize: "0.75rem" }}
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <div className="report-preview-box">
              {data.markdown}
            </div>
          </div>

          <SummaryCard
            filename={data.filename}
            totalLines={data.totalLines}
            stats={data.stats}
            tokenMetrics={data.tokenMetrics}
          />

          <div className="results-columns">
            <ErrorTable topErrors={data.topErrors} />
            <Timeline timeline={data.timeline} />
          </div>
        </div>
      )}
    </div>
  );
}
