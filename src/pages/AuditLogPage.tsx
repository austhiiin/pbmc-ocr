import React from "react";
import MainLayout from "../components/layouts/MainLayout";
import CorrectionsFilters from "../components/corrections/CorrectionsFilters";
import CorrectionsTable from "../components/corrections/CorrectionsTable";
import { useCorrections } from "../hooks/useCorrections";
import "../styles/corrections.css";
import "../styles/companies.css";

const AuditLogPage: React.FC = () => {
  const {
    filtered, loading,
    search, companyFilter, fieldFilter,
    companies, fields,
    setSearch, setCompanyFilter, setFieldFilter, clearFilters,
    corrections,
  } = useCorrections();

  const totalCorrections = corrections.length;
  const criticalCount    = corrections.filter((c) => c.confidenceLevel < 60).length;
  const uniqueFields     = [...new Set(corrections.map((c) => c.fieldCorrected))].length;
  const uniqueAdmins     = [...new Set(corrections.map((c) => c.correctedBy))].length;

  return (
    <MainLayout activePage="audit-log">
      <div className="companies-header" style={{ marginBottom: 16 }}>
        <div>
          <h1 className="companies-title">Audit Log</h1>
          <p className="companies-subtitle">Track all human corrections made to AI-extracted data</p>
        </div>
      </div>

      {!loading && (
        <div className="corrections-summary">
          <div className="summary-stat">
            <span className="summary-stat-value">{totalCorrections}</span>
            <span className="summary-stat-label">TOTAL CORRECTIONS</span>
          </div>
          <div className="summary-divider" />
          <div className="summary-stat">
            <span className="summary-stat-value" style={{ color: "#C2410C" }}>{criticalCount}</span>
            <span className="summary-stat-label">CRITICAL (&lt;60% CONF.)</span>
          </div>
          <div className="summary-divider" />
          <div className="summary-stat">
            <span className="summary-stat-value">{uniqueFields}</span>
            <span className="summary-stat-label">FIELDS AFFECTED</span>
          </div>
          <div className="summary-divider" />
          <div className="summary-stat">
            <span className="summary-stat-value">{uniqueAdmins}</span>
            <span className="summary-stat-label">REVIEWERS</span>
          </div>
        </div>
      )}

      <CorrectionsFilters
        search={search}
        companyFilter={companyFilter}
        fieldFilter={fieldFilter}
        companies={companies}
        fields={fields}
        onSearch={setSearch}
        onCompanyFilter={setCompanyFilter}
        onFieldFilter={setFieldFilter}
        onClear={clearFilters}
      />

      <CorrectionsTable corrections={filtered} loading={loading} />
    </MainLayout>
  );
};

export default AuditLogPage;