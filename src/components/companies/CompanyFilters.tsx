import React from "react";
import "../../styles/companies.css";

interface CompanyFiltersProps {
  search: string;
  dateFrom: string;
  dateTo: string;
  onSearch: (v: string) => void;
  onDateFrom: (v: string) => void;
  onDateTo: (v: string) => void;
  onClear: () => void;
}

const SearchIcon: React.FC = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const CompanyFilters: React.FC<CompanyFiltersProps> = ({
  search, dateFrom, dateTo,
  onSearch, onDateFrom, onDateTo, onClear,
}) => {
  const hasFilters = search || dateFrom || dateTo;

  return (
    <div className="filters-bar">
      <div className="filter-search-wrap">
        <span className="filter-search-icon"><SearchIcon /></span>
        <input
          className="filter-input"
          placeholder="Search by company name or TIN..."
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
      <input
        type="date"
        className="filter-date"
        value={dateFrom}
        onChange={(e) => onDateFrom(e.target.value)}
        title="Date registered from"
      />
      <input
        type="date"
        className="filter-date"
        value={dateTo}
        onChange={(e) => onDateTo(e.target.value)}
        title="Date registered to"
      />
      {hasFilters && (
        <button className="filter-clear" onClick={onClear}>Clear filters</button>
      )}
    </div>
  );
};

export default CompanyFilters;