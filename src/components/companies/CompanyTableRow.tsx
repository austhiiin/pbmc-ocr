import React from "react";
import { Company } from "../../mock/companyMock";
import "../../styles/companies.css";

interface CompanyTableRowProps {
  company: Company;
  onClick: (id: string) => void;
}

const CompanyTableRow: React.FC<CompanyTableRowProps> = ({ company, onClick }) => {
  const initials = company.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <tr onClick={() => onClick(company.id)}>
      <td>
        <div className="company-name-cell">
          <div className="company-avatar">{initials}</div>
          <div>
            <div className="company-name">{company.name}</div>
            <div className="company-tin">{company.tin}</div>
          </div>
        </div>
      </td>
      <td>{company.industry}</td>
      <td>{company.email}</td>
      <td>
        <span className={`status-badge ${company.status}`}>
          <span className="status-dot" />
          {company.status.charAt(0).toUpperCase() + company.status.slice(1)}
        </span>
      </td>
      <td>{new Date(company.dateRegistered).toLocaleDateString("en-PH", { year: "numeric", month: "short", day: "numeric" })}</td>
      <td style={{ fontWeight: 600 }}>{company.totalReceipts}</td>
    </tr>
  );
};

export default CompanyTableRow;