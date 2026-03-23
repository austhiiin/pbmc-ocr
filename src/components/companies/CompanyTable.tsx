import React from "react";
import CompanyTableRow from "./CompanyTableRow";
import { Company } from "../../mock/companyMock";
import "../../styles/companies.css";

interface CompanyTableProps {
  companies: Company[];
  loading: boolean;
  onSelect: (id: string) => void;
}

const CompanyTable: React.FC<CompanyTableProps> = ({ companies, loading, onSelect }) => {
  return (
    <div className="table-container">
      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>COMPANY</th>
              <th>INDUSTRY</th>
              <th>EMAIL</th>
              <th>STATUS</th>
              <th>DATE REGISTERED</th>
              <th>TOTAL RECEIPTS</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i} className="skeleton-row">
                  {[...Array(6)].map((__, j) => (
                    <td key={j}>
                      <div className="skeleton skeleton-cell" style={{ width: j === 0 ? "180px" : "100px" }} />
                    </td>
                  ))}
                </tr>
              ))
            ) : companies.length === 0 ? (
              <tr>
                <td colSpan={6}>
                  <div className="table-empty">
                    <div className="table-empty-icon">🏢</div>
                    <p>No companies found</p>
                  </div>
                </td>
              </tr>
            ) : (
              companies.map((company) => (
                <CompanyTableRow key={company.id} company={company} onClick={onSelect} />
              ))
            )}
          </tbody>
        </table>
      </div>
      {!loading && companies.length > 0 && (
        <div className="table-footer">
          <span>{companies.length} {companies.length === 1 ? "company" : "companies"} found</span>
        </div>
      )}
    </div>
  );
};

export default CompanyTable;