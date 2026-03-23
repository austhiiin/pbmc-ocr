import React from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Dot,
} from "recharts";
import { ScanDataPoint } from "../../mock/dashboardMock";
import "../../styles/dashboard.css";

interface AIFeesChartProps {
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
          {p.name}: <strong>${p.value.toFixed(4)}</strong>
        </p>
      ))}
    </div>
  );
};

const AIFeesChart: React.FC<AIFeesChartProps> = ({ data, loading }) => (
  <div className="chart-card">
    <div className="chart-card-header">
      <div>
        <p className="chart-title">AI Fees Over Time</p>
        <p className="chart-subtitle">Actual cost incurred per period (USD)</p>
      </div>
      <div className="chart-legend">
        <span className="legend-item"><span className="legend-dot" style={{ background: "#8B5CF6" }} />AI Fees</span>
      </div>
    </div>
    {loading ? (
      <div className="skeleton chart-skeleton" />
    ) : (
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={48}
            tickFormatter={(v) => `$${v.toFixed(2)}`} />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="aiFees"
            name="AI Fees"
            stroke="#8B5CF6"
            strokeWidth={2.5}
            dot={<Dot r={4} fill="#8B5CF6" stroke="white" strokeWidth={2} />}
            activeDot={{ r: 6, fill: "#8B5CF6", stroke: "white", strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    )}
  </div>
);

export default AIFeesChart;