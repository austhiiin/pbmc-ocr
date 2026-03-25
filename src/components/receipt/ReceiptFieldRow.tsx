import React from "react";
import { ConfidenceLevel, ExtractionSource } from "../../mock/receiptMock";
import "../../styles/receipt.css";

interface ReceiptFieldRowProps {
  label: string;
  value: string;
  confidence: ConfidenceLevel;
  source: ExtractionSource;
  type?: "text" | "date" | "number";
  disabled?: boolean;
  onChange: (value: string) => void;
}

const SOURCE_LABEL: Record<ExtractionSource, string> = {
  tesseract: "Tesseract OCR",
  ai:        "AI enhanced",
  both:      "Tesseract + AI",
};

const CONFIDENCE_LABEL: Record<ConfidenceLevel, string> = {
  high:   "High confidence",
  low:    "Low confidence",
  failed: "Could not extract",
};

const ReceiptFieldRow: React.FC<ReceiptFieldRowProps> = ({
  label,
  value,
  confidence,
  source,
  type = "text",
  disabled = false,
  onChange,
}) => {
  return (
    <div className={`field-row confidence-${confidence}`}>
      <div className="field-row-top">
        <span className="field-label">{label}</span>
        {confidence !== "high" && (
          <span className={`confidence-badge ${confidence}`}>
            <span className="confidence-dot" />
            {CONFIDENCE_LABEL[confidence]}
          </span>
        )}
      </div>
      <input
        type={type}
        className="field-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={confidence === "failed" ? "Could not extract — enter manually" : ""}
        disabled={disabled}
        style={{ opacity: disabled ? 0.6 : 1, cursor: disabled ? "not-allowed" : "text" }}
      />
      <span className="field-source">
        <span className="source-dot" />
        {SOURCE_LABEL[source]}
      </span>
    </div>
  );
};

export default ReceiptFieldRow;