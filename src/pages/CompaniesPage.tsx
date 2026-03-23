import React from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../components/layouts/MainLayout";
import CompanyFilters from "../components/companies/CompanyFilters";
import CompanyTable from "../components/companies/CompanyTable";
import { useCompanies } from "../hooks/useCompanies";
import "../styles/companies.css";

const CompaniesPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    filtered, loading,
    filters,
    setSearch, setDateFrom, setDateTo, clearFilters,
  } = useCompanies();

  return (
    <MainLayout activePage="companies">
      <div className="companies-header">
        <div>
          <h1 className="companies-title">Companies</h1>
          <p className="companies-subtitle">Manage and view all registered companies</p>
        </div>
      </div>

      <CompanyFilters
        search={filters.search}
        dateFrom={filters.dateFrom}
        dateTo={filters.dateTo}
        onSearch={setSearch}
        onDateFrom={setDateFrom}
        onDateTo={setDateTo}
        onClear={clearFilters}
      />

      <CompanyTable
        companies={filtered}
        loading={loading}
        onSelect={(id) => navigate(`/companies/${id}/receipts`)}
      />
    </MainLayout>
  );
};

export default CompaniesPage;