import React, { useRef } from "react";

interface BulkUploadButtonProps {
  onFilesSelected: (files: File[]) => void;
  disabled?: boolean;
}

const UploadIcon: React.FC = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="16 16 12 12 8 16" />
    <line x1="12" y1="12" x2="12" y2="21" />
    <path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3" />
  </svg>
);

const BulkUploadButton: React.FC<BulkUploadButtonProps> = ({ onFilesSelected, disabled }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length > 0) onFilesSelected(files);
    e.target.value = "";
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,application/pdf"
        multiple
        style={{ display: "none" }}
        onChange={handleChange}
      />
      <button
        className="btn-export btn-export-excel"
        style={{ background: "var(--accent)", boxShadow: "0 2px 8px rgba(29,185,84,0.25)" }}
        onClick={() => inputRef.current?.click()}
        disabled={disabled}
      >
        <UploadIcon />
        Upload Receipts
      </button>
    </>
  );
};

export default BulkUploadButton;