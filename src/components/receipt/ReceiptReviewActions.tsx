import React from "react";
import { LineItem } from "../../mock/receiptMock";
import "../../styles/receipt.css";

interface ReceiptReviewActionsProps {
  lineItems: LineItem[];
  saving: boolean;
  onApprove: () => void;
  onReject: () => void;
}

const ReceiptReviewActions: React.FC<ReceiptReviewActionsProps> = ({
  lineItems,
  saving,
  onApprove,
  onReject,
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
      </div>
    </div>
  );
};

export default ReceiptReviewActions;