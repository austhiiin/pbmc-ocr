import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ProcessingStatusComponent from "./ProcessingStatus";
import { useProcessing } from "../../hooks/useProcessing";
import "../../styles/upload.css";

interface UploadModalProps {
  file: File;
  uploading: boolean;
  queueCount: number;
  onUpload: () => Promise<boolean>;
  onCancel: () => void;
}

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const formatFileType = (type: string): string => {
  const map: Record<string, string> = {
    "image/jpeg": "JPEG Image",
    "image/png": "PNG Image",
    "application/pdf": "PDF Document",
  };
  return map[type] ?? type;
};

const UploadModal: React.FC<UploadModalProps> = ({ file, uploading, queueCount, onUpload, onCancel }) => {
  const navigate = useNavigate();
  const { currentStep, processing, error, result, startProcessing, reset } = useProcessing();
  const isImage      = file.type.startsWith("image/");
  const previewUrl   = isImage ? URL.createObjectURL(file) : null;
  const isProcessing = processing || currentStep !== null;

  useEffect(() => {
  if (result?.receiptId) {
    const timer = setTimeout(() => {
      onCancel();
      navigate(`/receipts/${result.receiptId}`);
    }, 1200);
    return () => clearTimeout(timer);
  }
}, [result, navigate, onCancel]);

  const handleUploadAndProcess = async (): Promise<void> => {
    const success = await onUpload();
    if (success) await startProcessing();
  };

  return (
    <div className="upload-overlay" onClick={(e) => !isProcessing && e.target === e.currentTarget && onCancel()}>
      <div className="upload-modal">
        <div className="modal-header">
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
  <h2 className="modal-title">
    {isProcessing ? "AI Processing" : "Review & Upload"}
  </h2>
  {queueCount > 0 && (
    <span style={{
      background: "var(--accent)", color: "white",
      fontSize: 10, fontWeight: 700, fontFamily: "'Syne', sans-serif",
      padding: "2px 7px", borderRadius: 20,
    }}>
      +{queueCount} queued
    </span>
  )}
</div>
          {!isProcessing && (
            <button className="modal-close" onClick={onCancel} disabled={uploading}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </div>

        <div className="modal-body">
          {isProcessing ? (
            <ProcessingStatusComponent
              currentStep={currentStep}
              error={error}
              onRetry={reset}
            />
          ) : (
            <>
              <div className="file-preview">
                {isImage && previewUrl ? (
                  <img src={previewUrl} alt="Preview" className="preview-image" />
                ) : (
                  <div className="preview-pdf">
                    <div className="pdf-icon">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                      </svg>
                    </div>
                    <div className="pdf-info">
                      <p className="pdf-name">{file.name}</p>
                      <p className="pdf-label">PDF Document</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="file-meta">
                <div className="meta-item">
                  <p className="meta-label">FILE NAME</p>
                  <p className="meta-value">{file.name}</p>
                </div>
                <div className="meta-item">
                  <p className="meta-label">FILE SIZE</p>
                  <p className="meta-value">{formatFileSize(file.size)}</p>
                </div>
                <div className="meta-item">
                  <p className="meta-label">FILE TYPE</p>
                  <p className="meta-value">{formatFileType(file.type)}</p>
                </div>
                <div className="meta-item">
                  <p className="meta-label">STATUS</p>
                  <p className="meta-value" style={{ color: "var(--accent-dark)" }}>Ready to upload</p>
                </div>
              </div>

              <div className="modal-actions">
                <button className="btn-cancel" onClick={onCancel} disabled={uploading}>
                  Cancel
                </button>
                <button className="btn-upload" onClick={handleUploadAndProcess} disabled={uploading}>
                  {uploading ? (
                    <><span className="upload-spinner" /> Uploading...</>
                  ) : (
                    "Upload Receipt"
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadModal;