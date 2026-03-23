import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { ScanDataPoint } from "../../mock/dashboardMock";
import "../../styles/dashboard.css";

interface SavingsChartProps {
  data: ScanDataPoint[];
  loading: boolean;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  const actual   = payload.find((p: any) => p.dataKey === "aiFees");
  const fullCost = payload.find((p: any) => p.dataKey === "fullAICost");
  const savings  = fullCost && actual ? fullCost.value - actual.value : 0;
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: "10px 14px", fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>
      <p style={{ fontWeight: 700, marginBottom: 6, color: "var(--text)" }}>{label}</p>
      {fullCost && <p style={{ color: "#F97316", marginBottom: 2 }}>Full AI Cost: <strong>${fullCost.value.toFixed(4)}</strong></p>}
      {actual   && <p style={{ color: "#1DB954", marginBottom: 2 }}>Actual Cost:  <strong>${actual.value.toFixed(4)}</strong></p>}
      <p style={{ color: "#3B82F6", borderTop: "1px solid var(--border)", paddingTop: 4, marginTop: 4 }}>
        Saved: <strong>${savings.toFixed(4)}</strong>
      </p>
    </div>
  );
};

const SavingsChart: React.FC<SavingsChartProps> = ({ data, loading }) => (
  <div className="chart-card">
    <div className="chart-card-header">
      <div>
        <p className="chart-title">Savings vs Full AI Cost</p>
        <p className="chart-subtitle">Actual cost vs $0.02/scan full AI pricing</p>
      </div>
      <div className="chart-legend">
        <span className="legend-item"><span className="legend-dot" style={{ background: "#F97316" }} />Full AI Cost</span>
        <span className="legend-item"><span className="legend-dot" style={{ background: "#1DB954" }} />Actual Cost</span>
      </div>
    </div>
    {loading ? (
      <div className="skeleton chart-skeleton" />
    ) : (
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barSize={14} barGap={2}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={52}
            tickFormatter={(v) => `$${v.toFixed(2)}`} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "var(--accent-dim)" }} />
          <Bar dataKey="fullAICost" name="Full AI Cost" fill="#F97316" radius={[4, 4, 0, 0]} opacity={0.7} />
          <Bar dataKey="aiFees"     name="Actual Cost"  fill="#1DB954" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    )}
  </div>
);

export default SavingsChart;