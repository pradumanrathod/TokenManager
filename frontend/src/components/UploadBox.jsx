import React, { useState, useRef } from "react";
import { UploadCloud, FileText, AlertTriangle, Terminal } from "lucide-react";

export default function UploadBox({ onUpload, isLoading }) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [pasteText, setPasteText] = useState("");
  const fileInputRef = useRef(null);

  const processFile = (file) => {
    setErrorMessage("");
    if (!file) return;

    const limitBytes = 20 * 1024 * 1024;
    if (file.size > limitBytes) {
      setErrorMessage("File size limit exceeded (Max: 20 MB).");
      return;
    }

    onUpload(file);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handlePasteSubmit = (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!pasteText.trim()) {
      setErrorMessage("Please paste some log content first.");
      return;
    }

    const blob = new Blob([pasteText], { type: "text/plain" });
    const file = new File([blob], "pasted-logs.log", { type: "text/plain" });

    onUpload(file);
  };

  const onButtonClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="upload-box-wrapper">
      <style>{`
        .upload-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
          width: 100%;
        }
        @media (min-width: 768px) {
          .upload-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        .upload-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border: 1px dashed var(--border-color);
          background: var(--bg-card);
          padding: 2.5rem 1.5rem;
          text-align: center;
          cursor: pointer;
          min-height: 280px;
        }
        .upload-container.drag-active {
          background: #f1f0ec;
        }
        .upload-container:hover {
          background: #faf9f6;
        }
        .upload-icon {
          color: var(--text-muted);
          margin-bottom: 0.75rem;
        }
        .upload-title {
          font-family: var(--font-serif);
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 0.25rem;
        }
        .upload-sub {
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-bottom: 1.25rem;
        }
        
        .paste-container {
          border: 1px solid var(--border-color);
          background: var(--bg-card);
          padding: 1.5rem;
          text-align: left;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 280px;
        }
        .paste-title-area {
          margin-bottom: 0.5rem;
        }
        .paste-title {
          font-family: var(--font-serif);
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-main);
        }
        .paste-textarea {
          width: 100%;
          flex: 1;
          min-height: 110px;
          border: 1px solid var(--border-color);
          background: var(--bg-main);
          color: var(--text-main);
          font-family: var(--font-mono);
          font-size: 0.8rem;
          padding: 0.5rem;
          resize: none;
          outline: none;
          border-radius: 0;
          margin-bottom: 0.75rem;
        }
        .paste-textarea:focus {
          background: #ffffff;
        }

        .error-alert {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background-color: var(--color-error-bg);
          color: var(--color-error);
          padding: 0.5rem 1rem;
          font-size: 0.8rem;
          margin-top: 1rem;
          border: 1px solid var(--color-error);
        }
        .hidden-input {
          display: none;
        }
        .spinner {
          width: 1.5rem;
          height: 1.5rem;
          border: 2px solid var(--text-dark);
          border-top-color: var(--text-main);
          border-radius: 50%;
          animation: spin 0.8s linear infinite !important;
          margin-bottom: 1rem;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>

      <input
        ref={fileInputRef}
        type="file"
        className="hidden-input"
        accept=".log,text/plain,.txt"
        onChange={handleChange}
        disabled={isLoading}
      />

      {isLoading ? (
        <div className="upload-container" style={{ cursor: "default", minHeight: "280px" }}>
          <div className="spinner" />
          <div className="upload-title">Processing Log Stream</div>
          <div className="upload-sub">Parsing layout, identifying keys...</div>
        </div>
      ) : (
        <div className="upload-grid">
          <div
            className={`upload-container ${isDragActive ? "drag-active" : ""}`}
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            onClick={onButtonClick}
          >
            <UploadCloud className="upload-icon" size={32} />
            <div className="upload-title">Upload Log Document</div>
            <div className="upload-sub">Select or drag '.log' or '.txt' (Max: 20 MB)</div>
            <button className="btn btn-primary" type="button" disabled={isLoading}>
              <FileText size={14} />
              Choose File
            </button>
          </div>

          <div className="paste-container">
            <div className="paste-title-area">
              <div className="paste-title">Paste Log Stream</div>
            </div>
            <textarea
              className="paste-textarea"
              placeholder="Paste raw log lines here..."
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              disabled={isLoading}
            />
            <button
              className="btn btn-primary"
              onClick={handlePasteSubmit}
              type="button"
              disabled={isLoading}
              style={{ width: "100%" }}
            >
              <Terminal size={14} />
              Analyze Paste
            </button>
          </div>
        </div>
      )}

      {errorMessage && (
        <div className="error-alert">
          <AlertTriangle size={14} />
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
}
