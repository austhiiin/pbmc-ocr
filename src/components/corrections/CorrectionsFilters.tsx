import React from "react";
import "../../styles/companies.css";

interface CorrectionsFiltersProps {
  search: string;
  companyFilter: string;
  fieldFilter: string;
  companies: { id: string; name: string }[];
  fields: string[];
  onSearch:        (v: string) => void;
  onCompanyFilter: (v: string) => void;
  onFieldFilter:   (v: string) => void;
  onClear:         () => void;
}

const SearchIcon: React.FC = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const CorrectionsFilters: React.FC<CorrectionsFiltersProps> = ({
  search, companyFilter, fieldFilter,
  companies, fields,
  onSearch, onCompanyFilter, onFieldFilter, onClear,
}) => {
  const hasFilters = search || companyFilter || fieldFilter;

  return (
    <div className="filters-bar">
      <div className="filter-search-wrap">
        <span className="filter-search-icon"><SearchIcon /></span>
        <input
          className="filter-input"
          placeholder="Search by receipt name or ID..."
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>

      <select
        className="filter-date"
        value={companyFilter}
        onChange={(e) => onCompanyFilter(e.target.value)}
        style={{ minWidth: 180 }}
      >
        <option value="">All Companies</option>
        {companies.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>

      <select
        className="filter-date"
        value={fieldFilter}
        onChange={(e) => onFieldFilter(e.target.value)}
        style={{ minWidth: 160 }}
      >
        <option value="">All Fields</option>
        {fields.map((f) => (
          <option key={f} value={f}>{f}</option>
        ))}
      </select>

      {hasFilters && (
        <button className="filter-clear" onClick={onClear}>Clear filters</button>
      )}
    </div>
  );
};

export default CorrectionsFilters;