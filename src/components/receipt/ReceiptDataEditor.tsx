import React from "react";
import ReceiptFieldRow from "./ReceiptFieldRow";
import { ExtractedReceiptData, LineItem } from "../../mock/receiptMock";
import "../../styles/receipt.css";

interface ReceiptDataEditorProps {
  data: ExtractedReceiptData | null;
  loading: boolean;
  merchant: string;
  date: string;
  total: string;
  tax: string;
  paymentMethod: string;
  lineItems: LineItem[];
  setMerchant: (v: string) => void;
  setDate: (v: string) => void;
  setTotal: (v: string) => void;
  setTax: (v: string) => void;
  setPaymentMethod: (v: string) => void;
  updateLineItem: (id: string, field: keyof LineItem, value: string | number) => void;
}

const ReceiptDataEditor: React.FC<ReceiptDataEditorProps> = ({
  data, loading,
  merchant, date, total, tax, paymentMethod, lineItems,
  setMerchant, setDate, setTotal, setTax, setPaymentMethod,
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
          {[...Array(5)].map((_, i) => (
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
      </div>
      <div className="data-editor">
        <span className="section-divider">GENERAL INFO</span>

        <ReceiptFieldRow
          label="MERCHANT NAME"
          value={merchant}
          confidence={data?.merchant.confidence ?? "failed"}
          source={data?.merchant.source ?? "ai"}
          onChange={setMerchant}
        />
        <ReceiptFieldRow
          label="DATE"
          value={date}
          confidence={data?.date.confidence ?? "failed"}
          source={data?.date.source ?? "ai"}
          type="date"
          onChange={setDate}
        />
        <ReceiptFieldRow
          label="PAYMENT METHOD"
          value={paymentMethod}
          confidence={data?.paymentMethod.confidence ?? "failed"}
          source={data?.paymentMethod.source ?? "ai"}
          onChange={setPaymentMethod}
        />

        <span className="section-divider">AMOUNTS</span>

        <ReceiptFieldRow
          label="TOTAL AMOUNT"
          value={total}
          confidence={data?.total.confidence ?? "failed"}
          source={data?.total.source ?? "ai"}
          type="number"
          onChange={setTotal}
        />
        <ReceiptFieldRow
          label="TAX"
          value={tax}
          confidence={data?.tax.confidence ?? "failed"}
          source={data?.tax.source ?? "ai"}
          type="number"
          onChange={setTax}
        />

        <span className="section-divider">LINE ITEMS</span>

        <div className="line-items-table">
          <div className="line-items-head">
            <span>DESCRIPTION</span>
            <span>QTY</span>
            <span>UNIT PRICE</span>
            <span>TOTAL</span>
          </div>
          {lineItems.map((item) => (
            <div key={item.id} className={`line-item-row confidence-${item.confidence}`}>
              <input
                className="line-item-input"
                value={item.description}
                onChange={(e) => updateLineItem(item.id, "description", e.target.value)}
                placeholder="Enter description"
              />
              <input
                className="line-item-input"
                type="number"
                value={item.quantity}
                onChange={(e) => updateLineItem(item.id, "quantity", Number(e.target.value))}
              />
              <input
                className="line-item-input"
                type="number"
                value={item.unitPrice}
                onChange={(e) => updateLineItem(item.id, "unitPrice", Number(e.target.value))}
              />
              <input
                className="line-item-input"
                type="number"
                value={item.total}
                onChange={(e) => updateLineItem(item.id, "total", Number(e.target.value))}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReceiptDataEditor;