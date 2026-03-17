import React from "react";
import "../../styles/receipt.css";

interface ReceiptImageViewerProps {
  imageUrl: string | null;
  loading: boolean;
}

const ReceiptImageViewer: React.FC<ReceiptImageViewerProps> = ({ imageUrl, loading }) => {
  return (
    <div className="review-panel">
      <div className="panel-header">
        <span className="panel-label">ORIGINAL RECEIPT</span>
        <span className="panel-badge badge-tesseract">Tesseract OCR</span>
      </div>
      <div className="image-viewer">
        {loading ? (
          <div className="skeleton skeleton-image" style={{ width: "100%" }} />
        ) : imageUrl ? (
          <img src={imageUrl} alt="Receipt" className="receipt-image" />
        ) : (
          <div className="image-placeholder">
            <div className="image-placeholder-icon">🧾</div>
            <p style={{ fontSize: "13px" }}>No image available</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReceiptImageViewer;