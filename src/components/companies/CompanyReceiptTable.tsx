import React from "react";
import { CompanyReceipt } from "../../mock/companyMock";
import ReceiptStatusBadge, { ReceiptStatus } from "./ReceiptStatusBadge";
import { PendingReceipt } from "../../hooks/useBulkUpload";
import "../../styles/companies.css";

type TableReceipt = CompanyReceipt & { status?: ReceiptStatus; isNew?: boolean };

interface CompanyReceiptTableProps {
  receipts: (CompanyReceipt | PendingReceipt)[];
  loading: boolean;
  onRowClick?: (receipt: CompanyReceipt | PendingReceipt) => void;
}

const fmt = (n: number) =>
  n.toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const confClass = (c: number) =>
  c >= 85 ? "conf-high" : c >= 70 ? "conf-medium" : "conf-low";

const CompanyReceiptTable: React.FC<CompanyReceiptTableProps> = ({ receipts, loading, onRowClick }) => {
  return (
    <div className="table-container">
      <div className="table-scroll">
        <table className="data-table receipt-table" style={{ minWidth: 1700 }}>
          <thead>
            <tr>
              <th>STATUS</th>
              <th>TIMESTAMP</th>
              <th>FILE NAME</th>
              <th>DOCUMENT TYPE</th>
              <th>CONFIDENCE</th>
              <th>DATE</th>
              <th>VENDOR / PARTY</th>
              <th>TIN</th>
              <th>VAT REG.</th>
              <th>VATABLE SALES</th>
              <th>VAT AMOUNT</th>
              <th>VAT EXEMPT</th>
              <th>TOTAL AMOUNT</th>
              <th>CURRENCY</th>
              <th>EXPENSE CATEGORY</th>
              <th>GL ACCOUNT</th>
              <th>DEBIT ACCOUNT</th>
              <th>CREDIT ACCOUNT</th>
              <th>VAT CLAIMABLE</th>
              <th>REQUIRES REVIEW</th>
              <th>REVIEW REASON</th>
              <th>ANOMALIES</th>
              <th>MODEL USED</th>
              <th>COST (USD)</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(6)].map((_, i) => (
                <tr key={i} className="skeleton-row">
                  {[...Array(23)].map((__, j) => (
                    <td key={j}>
                      <div className="skeleton skeleton-cell" style={{ width: "80px" }} />
                    </td>
                  ))}
                </tr>
              ))
            ) : receipts.length === 0 ? (
              <tr>
                <td colSpan={24}>
                  <div className="table-empty">
                    <div className="table-empty-icon">🧾</div>
                    <p>No receipts found</p>
                  </div>
                </td>
              </tr>
            ) : (
              receipts.map((r) => {
                const rec = r as TableReceipt;
                const status: ReceiptStatus = rec.status ?? "complete";
                const isNew = rec.isNew ?? false;
                return (
                <tr
  key={rec.id}
  style={{
    ...(isNew ? { background: "var(--accent-dim)" } : {}),
    ...(status === "complete" ? { cursor: "pointer" } : {}),
  }}
  onClick={() => status === "complete" && onRowClick?.(r)}
>
                  <td>
                    <ReceiptStatusBadge status={status} />
                  </td>
                  <td className="muted-cell">{new Date(rec.timestamp).toLocaleString("en-PH")}</td>
                  <td style={{ fontWeight: 500 }}>{rec.fileName}</td>
                  <td>{rec.documentType}</td>
                  <td>
                    <span className={`conf-badge ${confClass(rec.confidenceLevel)}`}>
                      {rec.confidenceLevel > 0 ? `${rec.confidenceLevel.toFixed(1)}%` : "—"}
                    </span>
                  </td>
                  <td>{rec.date || "—"}</td>
                  <td style={{ fontWeight: 500 }}>{rec.vendorParty || "—"}</td>
                  <td className="muted-cell">{rec.tin || "—"}</td>
                  <td>
                    <span className={rec.vatRegistered ? "bool-yes" : "bool-no"}>
                      {rec.vatRegistered ? "Yes" : "No"}
                    </span>
                  </td>
                  <td className="amount-cell">{rec.vatableSales > 0 ? `₱ ${fmt(rec.vatableSales)}` : "—"}</td>
                  <td className="amount-cell">{rec.vatAmount > 0 ? `₱ ${fmt(rec.vatAmount)}` : "—"}</td>
                  <td className="amount-cell">{rec.vatExempt > 0 ? `₱ ${fmt(rec.vatExempt)}` : "—"}</td>
                  <td className="amount-cell" style={{ fontWeight: 600 }}>{rec.totalAmount > 0 ? `₱ ${fmt(rec.totalAmount)}` : "—"}</td>
                  <td className="muted-cell">{rec.currency}</td>
                  <td>{rec.expenseCategory || "—"}</td>
                  <td className="muted-cell">{rec.glAccount || "—"}</td>
                  <td className="muted-cell">{rec.debitAccount || "—"}</td>
                  <td className="muted-cell">{rec.creditAccount || "—"}</td>
                  <td>
                    <span className={rec.vatClaimable ? "bool-yes" : "bool-no"}>
                      {rec.vatClaimable ? "Yes" : "No"}
                    </span>
                  </td>
                  <td>
                    <span className={`review-pill ${rec.requiresReview ? "review-yes" : "review-no"}`}>
                      {rec.requiresReview ? "Yes" : "No"}
                    </span>
                  </td>
                  <td className="muted-cell">{rec.reviewReason || "—"}</td>
                  <td>
                    {rec.anomalies ? (
                      <span className="anomaly-cell">⚠ {rec.anomalies}</span>
                    ) : (
                      <span className="muted-cell">—</span>
                    )}
                  </td>
                  <td className="muted-cell">{rec.modelUsed || "—"}</td>
                  <td className="amount-cell">{rec.costUsd > 0 ? `$${rec.costUsd.toFixed(4)}` : "—"}</td>
                </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      {!loading && receipts.length > 0 && (
        <div className="table-footer">
          <span>{receipts.length} receipt{receipts.length !== 1 ? "s" : ""} found</span>
        </div>
      )}
    </div>
  );
};

export default CompanyReceiptTable;