import React from "react";
import { CorrectionEntry } from "../../mock/correctionsMock";
import "../../styles/companies.css";
import "../../styles/corrections.css";

interface CorrectionsTableProps {
  corrections: CorrectionEntry[];
  loading: boolean;
}

const confClass = (c: number) =>
  c >= 70 ? "conf-medium" : "conf-low";

const CorrectionsTable: React.FC<CorrectionsTableProps> = ({ corrections, loading }) => {
  return (
    <div className="table-container">
      <div className="table-scroll">
        <table className="data-table" style={{ minWidth: 1100 }}>
          <thead>
            <tr>
              <th>RECEIPT</th>
              <th>COMPANY</th>
              <th>FIELD CORRECTED</th>
              <th>ORIGINAL AI VALUE</th>
              <th>CORRECTED VALUE</th>
              <th>CONFIDENCE</th>
              <th>CORRECTED BY</th>
              <th>CORRECTED AT</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(6)].map((_, i) => (
                <tr key={i} className="skeleton-row">
                  {[...Array(8)].map((__, j) => (
                    <td key={j}>
                      <div className="skeleton skeleton-cell" style={{ width: j === 0 ? 160 : 100 }} />
                    </td>
                  ))}
                </tr>
              ))
            ) : corrections.length === 0 ? (
              <tr>
                <td colSpan={8}>
                  <div className="table-empty">
                    <div className="table-empty-icon">✏️</div>
                    <p>No corrections found</p>
                  </div>
                </td>
              </tr>
            ) : (
              corrections.map((c) => (
                <tr key={c.id} className={c.confidenceLevel < 60 ? "correction-row-critical" : ""}>
                  <td>
                    <div style={{ fontWeight: 500, fontSize: 13 }}>{c.receiptFileName}</div>
                    <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{c.receiptId}</div>
                  </td>
                  <td style={{ fontSize: 13 }}>{c.companyName}</td>
                  <td>
                    <span className="field-badge">{c.fieldCorrected}</span>
                  </td>
                  <td>
                    <span className="value-original">{c.originalValue}</span>
                  </td>
                  <td>
                    <div className="value-diff">
                      <span className="diff-arrow">→</span>
                      <span className="value-corrected">{c.correctedValue}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`conf-badge ${confClass(c.confidenceLevel)}`}>
                      {c.confidenceLevel.toFixed(1)}%
                    </span>
                  </td>
                  <td>
                    <div className="corrected-by">
                      <div className="corrector-avatar">
                        {c.correctedBy.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)}
                      </div>
                      <span style={{ fontSize: 13 }}>{c.correctedBy}</span>
                    </div>
                  </td>
                  <td style={{ fontSize: 12, color: "var(--muted)" }}>
                    {new Date(c.correctedAt).toLocaleString("en-PH", {
                      year: "numeric", month: "short", day: "numeric",
                      hour: "2-digit", minute: "2-digit",
                    })}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {!loading && corrections.length > 0 && (
        <div className="table-footer">
          <span>{corrections.length} correction{corrections.length !== 1 ? "s" : ""} found</span>
        </div>
      )}
    </div>
  );
};

export default CorrectionsTable;