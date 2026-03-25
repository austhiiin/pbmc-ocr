import React from "react";
import ReceiptFieldRow from "./ReceiptFieldRow";
import { ExtractedReceiptData, LineItem } from "../../mock/receiptMock";
import "../../styles/receipt.css";

interface ReceiptDataEditorProps {
  data: ExtractedReceiptData | null;
  loading: boolean;
  isEditMode: boolean;
  onAiExtract?: () => void;
  // General Info
  merchant:        string;
  date:            string;
  paymentMethod:   string;
  documentType:    string;
  vendorParty:     string;
  tin:             string;
  currency:        string;
  // Tax Info
  vatRegistered:   boolean;
  vatClaimable:    boolean;
  // Amounts
  total:           string;
  tax:             string;
  vatableSales:    string;
  vatAmount:       string;
  vatExempt:       string;
  // Accounting
  expenseCategory: string;
  glAccount:       string;
  debitAccount:    string;
  creditAccount:   string;
  // Line Items
  lineItems: LineItem[];
  // Setters — General Info
  setMerchant:        (v: string) => void;
  setDate:            (v: string) => void;
  setPaymentMethod:   (v: string) => void;
  setDocumentType:    (v: string) => void;
  setVendorParty:     (v: string) => void;
  setTin:             (v: string) => void;
  setCurrency:        (v: string) => void;
  // Setters — Tax Info
  setVatRegistered:   (v: boolean) => void;
  setVatClaimable:    (v: boolean) => void;
  // Setters — Amounts
  setTotal:           (v: string) => void;
  setTax:             (v: string) => void;
  setVatableSales:    (v: string) => void;
  setVatAmount:       (v: string) => void;
  setVatExempt:       (v: string) => void;
  // Setters — Accounting
  setExpenseCategory: (v: string) => void;
  setGlAccount:       (v: string) => void;
  setDebitAccount:    (v: string) => void;
  setCreditAccount:   (v: string) => void;
  // Line Items
  updateLineItem: (id: string, field: keyof LineItem, value: string | number) => void;
}

const BoolToggle: React.FC<{
  label: string;
  value: boolean;
  confidence: "high" | "low" | "failed";
  disabled: boolean;
  onChange: (v: boolean) => void;
}> = ({ label, value, confidence, disabled, onChange }) => (
  <div className={`field-row confidence-${confidence}`}>
    <div className="field-row-top">
      <span className="field-label">{label}</span>
      {confidence !== "high" && (
        <span className={`confidence-badge ${confidence}`}>
          <span className="confidence-dot" />
          {confidence === "failed" ? "Could not extract" : "Low confidence"}
        </span>
      )}
    </div>
    <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
      {[true, false].map((opt) => (
        <button
          key={String(opt)}
          onClick={() => !disabled && onChange(opt)}
          disabled={disabled}
          style={{
            padding: "5px 18px", borderRadius: 6, fontSize: 12, fontWeight: 600,
            cursor: disabled ? "not-allowed" : "pointer", border: "1.5px solid",
            borderColor: value === opt ? "var(--accent)" : "var(--border)",
            background:  value === opt ? "var(--accent-dim)" : "var(--surface)",
            color:       value === opt ? "var(--accent-dark)" : "var(--muted)",
            opacity:     disabled ? 0.6 : 1,
            transition:  "all 0.15s",
          }}
        >
          {opt ? "Yes" : "No"}
        </button>
      ))}
    </div>
    <span className="field-source">
      <span className="source-dot" />
      AI enhanced
    </span>
  </div>
);

const ReceiptDataEditor: React.FC<ReceiptDataEditorProps> = ({
  data, loading, isEditMode, onAiExtract,
  merchant, date, paymentMethod, documentType, vendorParty, tin, currency,
  vatRegistered, vatClaimable,
  total, tax, vatableSales, vatAmount, vatExempt,
  expenseCategory, glAccount, debitAccount, creditAccount,
  lineItems,
  setMerchant, setDate, setPaymentMethod, setDocumentType, setVendorParty,
  setTin, setCurrency, setVatRegistered, setVatClaimable,
  setTotal, setTax, setVatableSales, setVatAmount, setVatExempt,
  setExpenseCategory, setGlAccount, setDebitAccount, setCreditAccount,
  updateLineItem,
}) => {
  if (loading) {
    return (
      <div className="review-panel">
        <div className="panel-header">
          <span className="panel-label">AI EXTRACTION</span>
          <span className="panel-badge badge-ai">AI + Tesseract</span>
        </div>
        <div className="data-editor">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="skeleton skeleton-field" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="review-panel">
      <div className="panel-header">
        <span className="panel-label">AI EXTRACTION</span>
        <span className="panel-badge badge-ai">AI + Tesseract</span>
        {isEditMode && onAiExtract && (
          <button
            onClick={onAiExtract}
            style={{
              marginLeft: "auto",
              padding: "5px 12px",
              borderRadius: 6,
              border: "1.5px solid var(--border)",
              background: "var(--surface)",
              color: "var(--text)",
              fontSize: 11,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "'Syne', sans-serif",
              display: "flex",
              alignItems: "center",
              gap: 5,
              transition: "border-color 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
          >
            🤖 AI Re-extract
          </button>
        )}
      </div>
      <div className="data-editor">

        <span className="section-divider">GENERAL INFO</span>
        <ReceiptFieldRow
          label="MERCHANT NAME"
          value={merchant}
          confidence={data?.merchant.confidence ?? "failed"}
          source={data?.merchant.source ?? "ai"}
          onChange={setMerchant}
          disabled={!isEditMode}
        />
        <ReceiptFieldRow
          label="VENDOR / PARTY"
          value={vendorParty}
          confidence={data?.vendorParty.confidence ?? "failed"}
          source={data?.vendorParty.source ?? "ai"}
          onChange={setVendorParty}
          disabled={!isEditMode}
        />
        <ReceiptFieldRow
          label="DATE"
          value={date}
          confidence={data?.date.confidence ?? "failed"}
          source={data?.date.source ?? "ai"}
          type="date"
          onChange={setDate}
          disabled={!isEditMode}
        />
        <ReceiptFieldRow
          label="DOCUMENT TYPE"
          value={documentType}
          confidence={data?.documentType.confidence ?? "failed"}
          source={data?.documentType.source ?? "ai"}
          onChange={setDocumentType}
          disabled={!isEditMode}
        />
        <ReceiptFieldRow
          label="PAYMENT METHOD"
          value={paymentMethod}
          confidence={data?.paymentMethod.confidence ?? "failed"}
          source={data?.paymentMethod.source ?? "ai"}
          onChange={setPaymentMethod}
          disabled={!isEditMode}
        />
        <ReceiptFieldRow
          label="TIN"
          value={tin}
          confidence={data?.tin.confidence ?? "failed"}
          source={data?.tin.source ?? "ai"}
          onChange={setTin}
          disabled={!isEditMode}
        />
        <ReceiptFieldRow
          label="CURRENCY"
          value={currency}
          confidence={data?.currency.confidence ?? "failed"}
          source={data?.currency.source ?? "ai"}
          onChange={setCurrency}
          disabled={!isEditMode}
        />

        <span className="section-divider">TAX INFO</span>
        <BoolToggle
          label="VAT REGISTERED"
          value={vatRegistered}
          confidence={data?.vatRegistered.confidence ?? "failed"}
          disabled={!isEditMode}
          onChange={setVatRegistered}
        />
        <BoolToggle
          label="VAT CLAIMABLE"
          value={vatClaimable}
          confidence={data?.vatClaimable.confidence ?? "failed"}
          disabled={!isEditMode}
          onChange={setVatClaimable}
        />

        <span className="section-divider">AMOUNTS</span>
        <ReceiptFieldRow
          label="TOTAL AMOUNT"
          value={total}
          confidence={data?.total.confidence ?? "failed"}
          source={data?.total.source ?? "ai"}
          type="number"
          onChange={setTotal}
          disabled={!isEditMode}
        />
        <ReceiptFieldRow
          label="TAX"
          value={tax}
          confidence={data?.tax.confidence ?? "failed"}
          source={data?.tax.source ?? "ai"}
          type="number"
          onChange={setTax}
          disabled={!isEditMode}
        />
        <ReceiptFieldRow
          label="VATABLE SALES"
          value={vatableSales}
          confidence={data?.vatableSales.confidence ?? "failed"}
          source={data?.vatableSales.source ?? "ai"}
          type="number"
          onChange={setVatableSales}
          disabled={!isEditMode}
        />
        <ReceiptFieldRow
          label="VAT AMOUNT"
          value={vatAmount}
          confidence={data?.vatAmount.confidence ?? "failed"}
          source={data?.vatAmount.source ?? "ai"}
          type="number"
          onChange={setVatAmount}
          disabled={!isEditMode}
        />
        <ReceiptFieldRow
          label="VAT EXEMPT"
          value={vatExempt}
          confidence={data?.vatExempt.confidence ?? "failed"}
          source={data?.vatExempt.source ?? "ai"}
          type="number"
          onChange={setVatExempt}
          disabled={!isEditMode}
        />

        <span className="section-divider">ACCOUNTING</span>
        <ReceiptFieldRow
          label="EXPENSE CATEGORY"
          value={expenseCategory}
          confidence={data?.expenseCategory.confidence ?? "failed"}
          source={data?.expenseCategory.source ?? "ai"}
          onChange={setExpenseCategory}
          disabled={!isEditMode}
        />
        <ReceiptFieldRow
          label="GL ACCOUNT"
          value={glAccount}
          confidence={data?.glAccount.confidence ?? "failed"}
          source={data?.glAccount.source ?? "ai"}
          onChange={setGlAccount}
          disabled={!isEditMode}
        />
        <ReceiptFieldRow
          label="DEBIT ACCOUNT"
          value={debitAccount}
          confidence={data?.debitAccount.confidence ?? "failed"}
          source={data?.debitAccount.source ?? "ai"}
          onChange={setDebitAccount}
          disabled={!isEditMode}
        />
        <ReceiptFieldRow
          label="CREDIT ACCOUNT"
          value={creditAccount}
          confidence={data?.creditAccount.confidence ?? "failed"}
          source={data?.creditAccount.source ?? "ai"}
          onChange={setCreditAccount}
          disabled={!isEditMode}
        />

        <span className="section-divider">LINE ITEMS</span>
        <div className="line-items-table">
          <div className="line-items-head">
            <span>DESCRIPTION</span>
            <span>QTY</span>
            <span>UNIT PRICE</span>
            <span>TOTAL</span>
          </div>
          {lineItems.length === 0 ? (
            <p style={{ fontSize: 12, color: "var(--muted)", padding: "8px 0" }}>
              No line items extracted.
            </p>
          ) : (
            lineItems.map((item) => (
              <div key={item.id} className={`line-item-row confidence-${item.confidence}`}>
                <input
                  className="line-item-input"
                  value={item.description}
                  onChange={(e) => updateLineItem(item.id, "description", e.target.value)}
                  placeholder="Enter description"
                  disabled={!isEditMode}
                />
                <input
                  className="line-item-input"
                  type="number"
                  value={item.quantity}
                  onChange={(e) => updateLineItem(item.id, "quantity", Number(e.target.value))}
                  disabled={!isEditMode}
                />
                <input
                  className="line-item-input"
                  type="number"
                  value={item.unitPrice}
                  onChange={(e) => updateLineItem(item.id, "unitPrice", Number(e.target.value))}
                  disabled={!isEditMode}
                />
                <input
                  className="line-item-input"
                  type="number"
                  value={item.total}
                  onChange={(e) => updateLineItem(item.id, "total", Number(e.target.value))}
                  disabled={!isEditMode}
                />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ReceiptDataEditor;