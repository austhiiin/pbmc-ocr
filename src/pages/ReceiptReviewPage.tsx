import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import MainLayout from "../components/layouts/MainLayout";
import ReceiptImageViewer from "../components/receipt/ReceiptImageViewer";
import ReceiptDataEditor from "../components/receipt/ReceiptDataEditor";
import ReceiptReviewActions from "../components/receipt/ReceiptReviewActions";
import { useReceiptReview } from "../hooks/useReceiptReview";
import "../styles/receipt.css";

const BackIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const ReceiptReviewPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const receiptId = id ?? "";

  const {
    data, loading, saving,
    merchant, date, total, tax, paymentMethod, lineItems,
    setMerchant, setDate, setTotal, setTax, setPaymentMethod,
    updateLineItem, handleApprove, handleReject,
  } = useReceiptReview(receiptId);

  return (
    <MainLayout activePage="dashboard">
      <div className="review-page">
        <div className="review-topbar">
          <div className="review-title-group">
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
              <button
                onClick={() => navigate("/dashboard")}
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  color: "var(--muted)", display: "flex", alignItems: "center",
                  padding: "0", transition: "color 0.15s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
              >
                <BackIcon />
              </button>
              <h1 className="review-title">Receipt Review</h1>
            </div>
            <p className="review-subtitle">
              Review and correct AI-extracted data before saving
            </p>
          </div>
        </div>

        <div className="review-body">
          <ReceiptImageViewer
            imageUrl={data?.imageUrl ?? null}
            loading={loading}
          />
          <ReceiptDataEditor
            data={data}
            loading={loading}
            merchant={merchant}
            date={date}
            total={total}
            tax={tax}
            paymentMethod={paymentMethod}
            lineItems={lineItems}
            setMerchant={setMerchant}
            setDate={setDate}
            setTotal={setTotal}
            setTax={setTax}
            setPaymentMethod={setPaymentMethod}
            updateLineItem={updateLineItem}
          />
        </div>

        {!loading && (
          <ReceiptReviewActions
            lineItems={lineItems}
            saving={saving}
            onApprove={handleApprove}
            onReject={handleReject}
          />
        )}
      </div>
    </MainLayout>
  );
};

export default ReceiptReviewPage;   