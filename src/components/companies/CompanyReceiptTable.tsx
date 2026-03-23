import React from "react";
import { CompanyReceipt } from "../../mock/companyMock";
import "../../styles/companies.css";

interface CompanyReceiptTableProps {
  receipts: CompanyReceipt[];
  loading: boolean;
}

const fmt = (n: number) =>
  n.toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const confClass = (c: number) =>
  c >= 85 ? "conf-high" : c >= 70 ? "conf-medium" : "conf-low";

const CompanyReceiptTable: React.FC<CompanyReceiptTableProps> = ({ receipts, loading }) => {
  return (
    <div className="table-container">
      <div className="table-scroll">
        <table className="data-table receipt-table">
          <thead>
            <tr>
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
                <td colSpan={23}>
                  <div className="table-empty">
                    <div className="table-empty-icon">🧾</div>
                    <p>No receipts found</p>
                  </div>
                </td>
              </tr>
            ) : (
              receipts.map((r) => (
                <tr key={r.id}>
                  <td className="muted-cell">{new Date(r.timestamp).toLocaleString("en-PH")}</td>
                  <td style={{ fontWeight: 500 }}>{r.fileName}</td>
                  <td>{r.documentType}</td>
                  <td>
                    <span className={`conf-badge ${confClass(r.confidenceLevel)}`}>
                      {r.confidenceLevel.toFixed(1)}%
                    </span>
                  </td>
                  <td>{r.date}</td>
                  <td style={{ fontWeight: 500 }}>{r.vendorParty}</td>
                  <td className="muted-cell">{r.tin}</td>
                  <td>
                    <span className={r.vatRegistered ? "bool-yes" : "bool-no"}>
                      {r.vatRegistered ? "Yes" : "No"}
                    </span>
                  </td>
                  <td className="amount-cell">₱ {fmt(r.vatableSales)}</td>
                  <td className="amount-cell">₱ {fmt(r.vatAmount)}</td>
                  <td className="amount-cell">₱ {fmt(r.vatExempt)}</td>
                  <td className="amount-cell" style={{ fontWeight: 600 }}>₱ {fmt(r.totalAmount)}</td>
                  <td className="muted-cell">{r.currency}</td>
                  <td>{r.expenseCategory}</td>
                  <td className="muted-cell">{r.glAccount}</td>
                  <td className="muted-cell">{r.debitAccount}</td>
                  <td className="muted-cell">{r.creditAccount}</td>
                  <td>
                    <span className={r.vatClaimable ? "bool-yes" : "bool-no"}>
                      {r.vatClaimable ? "Yes" : "No"}
                    </span>
                  </td>
                  <td>
                    <span className={`review-pill ${r.requiresReview ? "review-yes" : "review-no"}`}>
                      {r.requiresReview ? "Yes" : "No"}
                    </span>
                  </td>
                  <td className="muted-cell">{r.reviewReason || "—"}</td>
                  <td>
                    {r.anomalies ? (
                      <span className="anomaly-cell">⚠ {r.anomalies}</span>
                    ) : (
                      <span className="muted-cell">—</span>
                    )}
                  </td>
                  <td className="muted-cell">{r.modelUsed}</td>
                  <td className="amount-cell">${r.costUsd.toFixed(4)}</td>
                </tr>
              ))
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