import * as XLSX from "xlsx";
import { CompanyReceipt } from "../mock/companyMock";

const HEADERS: Record<keyof Omit<CompanyReceipt, "id" | "companyId">, string> = {
  timestamp:       "Timestamp",
  fileName:        "File Name",
  documentType:    "Document Type",
  confidenceLevel: "Confidence Level (%)",
  date:            "Date",
  vendorParty:     "Vendor / Party",
  tin:             "TIN",
  vatRegistered:   "VAT Registered",
  vatableSales:    "Vatable Sales",
  vatAmount:       "VAT Amount",
  vatExempt:       "VAT Exempt",
  totalAmount:     "Total Amount",
  currency:        "Currency",
  expenseCategory: "Expense Category",
  glAccount:       "GL Account",
  debitAccount:    "Debit Account",
  creditAccount:   "Credit Account",
  vatClaimable:    "VAT Claimable",
  requiresReview:  "Requires Review",
  reviewReason:    "Review Reason",
  anomalies:       "Anomalies",
  modelUsed:       "Model Used",
  costUsd:         "Cost (USD)",
};

const mapReceiptToRow = (r: CompanyReceipt): Record<string, string | number | boolean> => ({
  [HEADERS.timestamp]:       new Date(r.timestamp).toLocaleString("en-PH"),
  [HEADERS.fileName]:        r.fileName,
  [HEADERS.documentType]:    r.documentType,
  [HEADERS.confidenceLevel]: parseFloat(r.confidenceLevel.toFixed(2)),
  [HEADERS.date]:            r.date,
  [HEADERS.vendorParty]:     r.vendorParty,
  [HEADERS.tin]:             r.tin,
  [HEADERS.vatRegistered]:   r.vatRegistered ? "Yes" : "No",
  [HEADERS.vatableSales]:    r.vatableSales,
  [HEADERS.vatAmount]:       r.vatAmount,
  [HEADERS.vatExempt]:       r.vatExempt,
  [HEADERS.totalAmount]:     r.totalAmount,
  [HEADERS.currency]:        r.currency,
  [HEADERS.expenseCategory]: r.expenseCategory,
  [HEADERS.glAccount]:       r.glAccount,
  [HEADERS.debitAccount]:    r.debitAccount,
  [HEADERS.creditAccount]:   r.creditAccount,
  [HEADERS.vatClaimable]:    r.vatClaimable    ? "Yes" : "No",
  [HEADERS.requiresReview]:  r.requiresReview  ? "Yes" : "No",
  [HEADERS.reviewReason]:    r.reviewReason  || "—",
  [HEADERS.anomalies]:       r.anomalies     || "—",
  [HEADERS.modelUsed]:       r.modelUsed,
  [HEADERS.costUsd]:         r.costUsd,
});

export const exportToExcel = (receipts: CompanyReceipt[], companyName: string): void => {
  const rows = receipts.map(mapReceiptToRow);
  const ws   = XLSX.utils.json_to_sheet(rows);

  // Column widths
  ws["!cols"] = Object.keys(HEADERS).map(() => ({ wch: 20 }));

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Receipts");

  const fileName = `${companyName.replace(/\s+/g, "_")}_receipts_${new Date().toISOString().split("T")[0]}.xlsx`;
  XLSX.writeFile(wb, fileName);
};

export const exportToGoogleSheets = (receipts: CompanyReceipt[], companyName: string): void => {
  const rows  = receipts.map(mapReceiptToRow);
  const keys  = Object.values(HEADERS);

  // Build CSV
  const escape = (v: string | number | boolean): string => {
    const str = String(v);
    return str.includes(",") || str.includes('"') || str.includes("\n")
      ? `"${str.replace(/"/g, '""')}"`
      : str;
  };

  const csv = [
    keys.map(escape).join(","),
    ...rows.map((row) => keys.map((k) => escape(row[k] ?? "")).join(",")),
  ].join("\n");

  // Encode and open in Google Sheets via CSV import URL
  const blob     = new Blob([csv], { type: "text/csv" });
  const url      = URL.createObjectURL(blob);
  const anchor   = document.createElement("a");
  anchor.href    = url;
  anchor.download = `${companyName.replace(/\s+/g, "_")}_receipts.csv`;
  anchor.click();
  URL.revokeObjectURL(url);

  // Open Google Sheets import page after short delay
  setTimeout(() => {
    window.open("https://sheets.new", "_blank");
  }, 500);
};