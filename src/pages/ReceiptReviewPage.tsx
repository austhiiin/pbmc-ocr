import React, { useState } from "react";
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
  const [isEditMode, setIsEditMode] = useState(false);

  const {
    data, loading, saving,
    correctedAt, correctedBy,
    merchant, date, total, tax, paymentMethod,
    documentType, vendorParty, tin, currency,
    vatRegistered, vatClaimable,
    vatableSales, vatAmount, vatExempt,
    expenseCategory, glAccount, debitAccount, creditAccount,
    lineItems,
    setMerchant, setDate, setTotal, setTax, setPaymentMethod,
    setDocumentType, setVendorParty, setTin, setCurrency,
    setVatRegistered, setVatClaimable,
    setVatableSales, setVatAmount, setVatExempt,
    setExpenseCategory, setGlAccount, setDebitAccount, setCreditAccount,
    updateLineItem, handleApprove, handleReject, handleCorrection,
  } = useReceiptReview(receiptId);

  const handleAiExtract = async () => {
    try {
      const prompt = `You are a receipt data extraction assistant. Extract the following fields from this receipt data and return ONLY a JSON object with these exact keys, no explanation:
merchant, vendorParty, date (YYYY-MM-DD), documentType, paymentMethod, tin, currency, vatRegistered (true/false), vatClaimable (true/false), total (number), tax (number), vatableSales (number), vatAmount (number), vatExempt (number), expenseCategory, glAccount, debitAccount, creditAccount.

Current extracted data:
- Merchant: ${merchant}
- Vendor/Party: ${vendorParty}
- Date: ${date}
- Document Type: ${documentType}
- Payment Method: ${paymentMethod}
- TIN: ${tin}
- Currency: ${currency}
- VAT Registered: ${vatRegistered}
- VAT Claimable: ${vatClaimable}
- Total: ${total}
- Tax: ${tax}
- Vatable Sales: ${vatableSales}
- VAT Amount: ${vatAmount}
- VAT Exempt: ${vatExempt}
- Expense Category: ${expenseCategory}
- GL Account: ${glAccount}
- Debit Account: ${debitAccount}
- Credit Account: ${creditAccount}

Please verify, correct any obvious errors, and return the corrected JSON.`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });

      const result = await response.json();
      const text = result.content?.find((c: { type: string }) => c.type === "text")?.text ?? "";
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);

      if (parsed.merchant)        setMerchant(parsed.merchant);
      if (parsed.vendorParty)     setVendorParty(parsed.vendorParty);
      if (parsed.date)            setDate(parsed.date);
      if (parsed.documentType)    setDocumentType(parsed.documentType);
      if (parsed.paymentMethod)   setPaymentMethod(parsed.paymentMethod);
      if (parsed.tin)             setTin(parsed.tin);
      if (parsed.currency)        setCurrency(parsed.currency);
      if (parsed.vatRegistered !== undefined) setVatRegistered(parsed.vatRegistered);
      if (parsed.vatClaimable  !== undefined) setVatClaimable(parsed.vatClaimable);
      if (parsed.total         !== undefined) setTotal(String(parsed.total));
      if (parsed.tax           !== undefined) setTax(String(parsed.tax));
      if (parsed.vatableSales  !== undefined) setVatableSales(String(parsed.vatableSales));
      if (parsed.vatAmount     !== undefined) setVatAmount(String(parsed.vatAmount));
      if (parsed.vatExempt     !== undefined) setVatExempt(String(parsed.vatExempt));
      if (parsed.expenseCategory) setExpenseCategory(parsed.expenseCategory);
      if (parsed.glAccount)       setGlAccount(parsed.glAccount);
      if (parsed.debitAccount)    setDebitAccount(parsed.debitAccount);
      if (parsed.creditAccount)   setCreditAccount(parsed.creditAccount);
    } catch (e) {
      console.error("AI extraction failed", e);
    }
  };

  const handleSaveCorrections = async () => {
    await handleCorrection([], "manual");
    setIsEditMode(false);
  };

  const handleCancelCorrections = () => {
    setIsEditMode(false);
  };

  return (
    <MainLayout activePage="companies">
      <div className="review-page">
        <div className="review-topbar">
          <div className="review-title-group">
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
              <button
                onClick={() => navigate(-1)}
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
            {correctedAt && (
              <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>
                ✎ Corrected by <strong>{correctedBy}</strong> at {new Date(correctedAt).toLocaleString("en-PH")}
              </p>
            )}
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
            isEditMode={isEditMode}
            onAiExtract={handleAiExtract}
            merchant={merchant}
            date={date}
            total={total}
            tax={tax}
            paymentMethod={paymentMethod}
            documentType={documentType}
            vendorParty={vendorParty}
            tin={tin}
            currency={currency}
            vatRegistered={vatRegistered}
            vatClaimable={vatClaimable}
            vatableSales={vatableSales}
            vatAmount={vatAmount}
            vatExempt={vatExempt}
            expenseCategory={expenseCategory}
            glAccount={glAccount}
            debitAccount={debitAccount}
            creditAccount={creditAccount}
            lineItems={lineItems}
            setMerchant={setMerchant}
            setDate={setDate}
            setTotal={setTotal}
            setTax={setTax}
            setPaymentMethod={setPaymentMethod}
            setDocumentType={setDocumentType}
            setVendorParty={setVendorParty}
            setTin={setTin}
            setCurrency={setCurrency}
            setVatRegistered={setVatRegistered}
            setVatClaimable={setVatClaimable}
            setVatableSales={setVatableSales}
            setVatAmount={setVatAmount}
            setVatExempt={setVatExempt}
            setExpenseCategory={setExpenseCategory}
            setGlAccount={setGlAccount}
            setDebitAccount={setDebitAccount}
            setCreditAccount={setCreditAccount}
            updateLineItem={updateLineItem}
          />
        </div>

        {!loading && (
          <ReceiptReviewActions
            lineItems={lineItems}
            saving={saving}
            isEditMode={isEditMode}
            onApprove={handleApprove}
            onReject={handleReject}
            onCorrect={() => setIsEditMode(true)}
            onSaveCorrections={handleSaveCorrections}
            onCancelCorrections={handleCancelCorrections}
          />
        )}
      </div>
    </MainLayout>
  );
};

export default ReceiptReviewPage;