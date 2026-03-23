import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from "recharts";
import { ScanDataPoint } from "../../mock/dashboardMock";
import "../../styles/dashboard.css";

interface ScansChartProps {
  data: ScanDataPoint[];
  loading: boolean;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: "10px 14px", fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>
      <p style={{ fontWeight: 700, marginBottom: 6, color: "var(--text)" }}>{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ color: p.color, marginBottom: 2 }}>
          {p.name}: <strong>{p.value}</strong>
        </p>
      ))}
    </div>
  );
};

const ScansChart: React.FC<ScansChartProps> = ({ data, loading }) => (
  <div className="chart-card">
    <div className="chart-card-header">
      <div>
        <p className="chart-title">Receipts Scanned</p>
        <p className="chart-subtitle">Successful vs failed scans over time</p>
      </div>
      <div className="chart-legend">
        <span className="legend-item"><span className="legend-dot" style={{ background: "#1DB954" }} />Successful</span>
        <span className="legend-item"><span className="legend-dot" style={{ background: "#F87171" }} />Failed</span>
      </div>
    </div>
    {loading ? (
      <div className="skeleton chart-skeleton" />
    ) : (
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barSize={16} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={32} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "var(--accent-dim)" }} />
          <Bar dataKey="successful" name="Successful" fill="#1DB954" radius={[4, 4, 0, 0]} />
          <Bar dataKey="failed"     name="Failed"     fill="#F87171" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    )}
  </div>
);

export default ScansChart;