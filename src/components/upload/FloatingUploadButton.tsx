import React, { useState } from "react";
import UploadModal from "./UploadModal";
import { useUpload } from "../../hooks/useUpload";
import "../../styles/upload.css";

const PlusIcon: React.FC = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const FileIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);

const CameraIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
    <circle cx="12" cy="13" r="4" />
  </svg>
);

const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

const FloatingUploadButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const {
    selectedFile,
    uploading,
    fileInputRef,
    cameraInputRef,
    handleFileChange,
    handleUpload,
    handleClear,
    triggerFileInput,
    triggerCameraInput,
  } = useUpload();

  const handleOptionClick = (action: "file" | "camera"): void => {
    setIsOpen(false);
    if (action === "file") triggerFileInput();
    else triggerCameraInput();
  };

  const handleModalUpload = async (): Promise<void> => {
    const result = await handleUpload();
    if (result) {
      // future: pass result to parent or context
    }
  };

  return (
    <>
      {/* Hidden file inputs */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,application/pdf"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/jpeg,image/png"
        capture="environment"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />

      {/* Click outside to close */}
      {isOpen && (
        <div className="fab-overlay" onClick={() => setIsOpen(false)} />
      )}

      <div className="fab-container">
        {isOpen && (
          <div className="fab-menu">
            { !isMobile && (
            <button className="fab-option" onClick={() => handleOptionClick("camera")}>
              <span className="fab-option-icon"><CameraIcon /></span>
              <span className="fab-option-label">Take a Photo</span>
            </button>
            )}
            <button className="fab-option" onClick={() => handleOptionClick("file")}>
              <span className="fab-option-icon"><FileIcon /></span>
              <span className="fab-option-label">Upload File</span>
            </button>
          </div>
        )}

        <button
          className={`fab-btn ${isOpen ? "open" : ""}`}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Upload receipt"
        >
          <PlusIcon />
        </button>
      </div>

      {/* Upload Modal */}
      {selectedFile && (
        <UploadModal
          file={selectedFile}
          uploading={uploading}
          onUpload={handleModalUpload}
          onCancel={handleClear}
        />
      )}
    </>
  );
};

export default FloatingUploadButton;