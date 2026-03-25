import React from "react";
import { LineItem } from "../../mock/receiptMock";
import "../../styles/receipt.css";

interface ReceiptReviewActionsProps {
  lineItems: LineItem[];
  saving: boolean;
  isEditMode: boolean;
  onApprove: () => void;
  onReject: () => void;
  onCorrect: () => void;
  onSaveCorrections: () => void;
  onCancelCorrections: () => void;
}

const ReceiptReviewActions: React.FC<ReceiptReviewActionsProps> = ({
  lineItems,
  saving,
  isEditMode,
  onApprove,
  onReject,
  onCorrect,
  onSaveCorrections,
  onCancelCorrections,
}) => {
  const lowCount    = lineItems.filter((i) => i.confidence === "low").length;
  const failedCount = lineItems.filter((i) => i.confidence === "failed").length;
  const highCount   = lineItems.filter((i) => i.confidence === "high").length;

  return (
    <div className="review-actions">
      <div className="actions-info">
        {highCount > 0 && (
          <span className="confidence-summary">
            <span className="summary-dot high" />
            {highCount} high confidence
          </span>
        )}
        {lowCount > 0 && (
          <span className="confidence-summary">
            <span className="summary-dot low" />
            {lowCount} needs review
          </span>
        )}
        {failedCount > 0 && (
          <span className="confidence-summary">
            <span className="summary-dot failed" />
            {failedCount} failed to extract
          </span>
        )}
      </div>

      <div className="actions-btns">
        {isEditMode ? (
          <>
            <button
              className="btn-reject"
              onClick={onCancelCorrections}
              disabled={saving}
              style={{ background: "var(--surface)", color: "var(--muted)", borderColor: "var(--border)" }}
            >
              Cancel
            </button>
            <button
              className="btn-approve"
              onClick={onSaveCorrections}
              disabled={saving}
            >
              {saving ? (
                <><span className="upload-spinner" /> Saving...</>
              ) : (
                "Save Corrections"
              )}
            </button>
          </>
        ) : (
          <>
            <button
              className="btn-reject"
              onClick={onCorrect}
              disabled={saving}
              style={{ background: "var(--surface)", color: "var(--text)", borderColor: "var(--border)" }}
            >
              ✎ Request Correction
            </button>
            <button className="btn-reject" onClick={onReject} disabled={saving}>
              Reject
            </button>
            <button className="btn-approve" onClick={onApprove} disabled={saving}>
              {saving ? (
                <><span className="upload-spinner" /> Saving...</>
              ) : (
                "Approve & Save"
              )}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ReceiptReviewActions;