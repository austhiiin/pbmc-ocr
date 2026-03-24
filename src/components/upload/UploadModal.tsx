import React, { useEffect, useState } from "react";
import ProcessingStatusComponent from "./ProcessingStatus";
import { useProcessing } from "../../hooks/useProcessing";
import { useCompanies } from "../../hooks/useCompanies";
import { useUploadQueue } from "../../context/UploadQueueContext";
import { Company } from "../../mock/companyMock";
import "../../styles/upload.css";

interface UploadModalProps {
  file: File;
  uploading: boolean;
  queueCount: number;
  onUpload: () => Promise<boolean>;
  onCancel: () => void;
}

type ModalStep = "company-select" | "preview" | "processing" | "success";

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
  const [step, setStep] = useState<ModalStep>("company-select");
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);

  const { currentStep, processing, error, result, startProcessing, reset } = useProcessing();
  const { filtered: companies, loading: companiesLoading } = useCompanies();
  const { addReceipts } = useUploadQueue();

  const isImage      = file.type.startsWith("image/");
  const previewUrl   = isImage ? URL.createObjectURL(file) : null;
  const isProcessing = processing || currentStep !== null;

  useEffect(() => {
    if (result?.receiptId && selectedCompany) {
      addReceipts([file], selectedCompany.id);
      setStep("success");
    }
  }, [result]);

  const handleUploadAndProcess = async (): Promise<void> => {
    setStep("processing");
    const success = await onUpload();
    if (success) await startProcessing();
  };

  // Step 1 — Company selector
  if (step === "company-select") {
    return (
      <div className="upload-overlay" onClick={(e) => e.target === e.currentTarget && onCancel()}>
        <div className="upload-modal">
          <div className="modal-header">
            <h2 className="modal-title">Select Company</h2>
            <button className="modal-close" onClick={onCancel}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <div className="modal-body">
            <p style={{ color: "var(--muted)", fontSize: 13, marginBottom: 16 }}>
              Which company does this receipt belong to?
            </p>
            {companiesLoading ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="skeleton" style={{ height: 44, borderRadius: 8 }} />
                ))}
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {companies.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedCompany(c)}
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      padding: "10px 14px", borderRadius: 8, border: "1.5px solid",
                      borderColor: selectedCompany?.id === c.id ? "var(--accent)" : "var(--border)",
                      background: selectedCompany?.id === c.id ? "var(--accent-dim)" : "var(--surface)",
                      cursor: "pointer", transition: "all 0.15s", textAlign: "left",
                    }}
                  >
                    <div>
                      <p style={{ fontWeight: 600, fontSize: 13, color: "var(--text)", margin: 0 }}>{c.name}</p>
                      <p style={{ fontSize: 11, color: "var(--muted)", margin: 0 }}>{c.industry} · {c.tin}</p>
                    </div>
                    <span className={`status-badge ${c.status}`}>
                      <span className="status-dot" />
                      {c.status.charAt(0).toUpperCase() + c.status.slice(1)}
                    </span>
                  </button>
                ))}
              </div>
            )}
            <div className="modal-actions" style={{ marginTop: 20 }}>
              <button className="btn-cancel" onClick={onCancel}>Cancel</button>
              <button
                className="btn-upload"
                disabled={!selectedCompany}
                onClick={() => setStep("preview")}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Step 4 — Success screen
  if (step === "success") {
    return (
      <div className="upload-overlay">
        <div className="upload-modal">
          <div className="modal-body" style={{ textAlign: "center", padding: "40px 24px" }}>
            <div style={{
              width: 56, height: 56, borderRadius: "50%",
              background: "var(--accent-dim)", display: "flex",
              alignItems: "center", justifyContent: "center",
              margin: "0 auto 16px",
            }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h2 className="modal-title" style={{ marginBottom: 8 }}>Upload Successful</h2>
            <p style={{ color: "var(--muted)", fontSize: 13, marginBottom: 4 }}>
              Your receipt is being processed in the background.
            </p>
            <p style={{ color: "var(--muted)", fontSize: 13, marginBottom: 24 }}>
              Check <strong style={{ color: "var(--text)" }}>{selectedCompany?.name}</strong>'s receipts to view it.
            </p>
            <button className="btn-upload" onClick={onCancel}>Done</button>
          </div>
        </div>
      </div>
    );
  }

  // Steps 2 & 3 — Preview + Processing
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
                  <p className="meta-label">COMPANY</p>
                  <p className="meta-value" style={{ color: "var(--accent-dark)" }}>{selectedCompany?.name}</p>
                </div>
              </div>

              <div className="modal-actions">
                <button className="btn-cancel" onClick={() => setStep("company-select")} disabled={uploading}>
                  Back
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