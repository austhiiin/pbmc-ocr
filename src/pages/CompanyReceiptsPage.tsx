import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import MainLayout from "../components/layouts/MainLayout";
import CompanyFilters from "../components/companies/CompanyFilters";
import CompanyReceiptTable from "../components/companies/CompanyReceiptTable";
import BulkUploadButton from "../components/companies/BulkUploadButton";
import { useCompanyReceipts } from "../hooks/useCompanyReceipts";
import { useBulkUpload } from "../hooks/useBulkUpload";
import { exportToExcel, exportToGoogleSheets } from "../utils/exportUtils";
import { useUploadQueue } from "../context/UploadQueueContext";
import "../styles/companies.css";

const BackIcon: React.FC = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const CompanyReceiptsPage: React.FC = () => {
  const { id }     = useParams<{ id: string }>();
  const navigate   = useNavigate();
  const companyId  = id ?? "";
  const [exporting, setExporting] = useState<boolean>(false);

  const {
    company, filtered, loading,
    search, dateFrom, dateTo,
    setSearch, setDateFrom, setDateTo, clearFilters,
  } = useCompanyReceipts(companyId);

  const { handleFilesSelected } = useBulkUpload();
  const { pendingReceipts } = useUploadQueue();

  const mergedReceipts = [
  ...pendingReceipts.filter((r) => r.companyId === companyId),
  ...filtered,
];

const handleExcelExport = async (): Promise<void> => {
  if (!filtered.length) { toast.error("No data to export."); return; }
  setExporting(true);
  try {
    exportToExcel(filtered, company?.name ?? "Company");
    toast.success(`Exported ${filtered.length} receipts to Excel.`);
  } catch {
    toast.error("Excel export failed.");
  } finally {
    setExporting(false);
  }
};

  const handleSheetsExport = async (): Promise<void> => {
    if (!filtered.length) { toast.error("No data to export."); return; }
    setExporting(true);
    try {
      exportToGoogleSheets(filtered, company?.name ?? "Company");
      toast.success("CSV downloaded. Import it into the new Google Sheet that just opened.");
    } catch {
      toast.error("Google Sheets export failed.");
    } finally {
      setExporting(false);
    }
  };

  return (
    <MainLayout activePage="companies">
      <button className="back-btn" onClick={() => navigate("/companies")}>
        <BackIcon /> Back to Companies
      </button>

      <div className="companies-header">
        <div>
          <h1 className="companies-title">
            {loading ? "Loading..." : company?.name ?? "Company"}
          </h1>
          <p className="companies-subtitle">
            {!loading && company && (
              <>TIN: {company.tin} · {company.industry}</>
            )}
          </p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {!loading && company && (
            <span className={`status-badge ${company.status}`} style={{ alignSelf: "center" }}>
              <span className="status-dot" />
              {company.status.charAt(0).toUpperCase() + company.status.slice(1)}
            </span>
          )}
          <div className="export-group">
            <BulkUploadButton
              onFilesSelected={(files) => handleFilesSelected(files, companyId)}
              disabled={loading}
            />
            <button
              className="btn-export btn-export-excel"
              onClick={handleExcelExport}
              disabled={loading || exporting || !filtered.length}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="12" y1="18" x2="12" y2="12"/>
                <line x1="9" y1="15" x2="15" y2="15"/>
              </svg>
              Export Excel
            </button>
            <button
              className="btn-export btn-export-sheets"
              onClick={handleSheetsExport}
              disabled={loading || exporting || !filtered.length}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <line x1="3" y1="9" x2="21" y2="9"/>
                <line x1="3" y1="15" x2="21" y2="15"/>
                <line x1="9" y1="3" x2="9" y2="21"/>
              </svg>
              Google Sheets
            </button>
          </div>
        </div>
      </div>

      <CompanyFilters
        search={search}
        dateFrom={dateFrom}
        dateTo={dateTo}
        onSearch={setSearch}
        onDateFrom={setDateFrom}
        onDateTo={setDateTo}
        onClear={clearFilters}
      />

      <CompanyReceiptTable
  receipts={mergedReceipts}
  loading={loading}
  onRowClick={(r) => navigate(`/receipts/${r.id}`)}
/>
    </MainLayout>
  );
};

export default CompanyReceiptsPage;