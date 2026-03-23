import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { DashboardSummary } from "../../mock/dashboardMock";
import "../../styles/dashboard.css";

interface SuccessFailChartProps {
  summary: DashboardSummary | null;
  loading: boolean;
}

const COLORS = ["#1DB954", "#F87171"];

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: "10px 14px", fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>
      <p style={{ color: payload[0].payload.fill, fontWeight: 700 }}>
        {payload[0].name}: <strong>{payload[0].value}</strong>
      </p>
    </div>
  );
};

const SuccessFailChart: React.FC<SuccessFailChartProps> = ({ summary, loading }) => {
  const pieData = summary ? [
    { name: "Successful", value: summary.totalSuccessful },
    { name: "Failed",     value: summary.totalFailed },
  ] : [];

  return (
    <div className="chart-card">
      <div className="chart-card-header">
        <div>
          <p className="chart-title">Success Rate</p>
          <p className="chart-subtitle">Overall scan outcome breakdown</p>
        </div>
        {summary && (
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: "var(--text)" }}>
              {summary.successRate}%
            </div>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>success rate</div>
          </div>
        )}
      </div>
      {loading ? (
        <div className="skeleton chart-skeleton" />
      ) : (
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <ResponsiveContainer width={180} height={180}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} stroke="none" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {pieData.map((d, i) => (
              <div key={d.name}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                  <span className="legend-dot" style={{ background: COLORS[i] }} />
                  <span style={{ fontSize: 12, color: "var(--muted)", fontFamily: "'DM Sans', sans-serif" }}>{d.name}</span>
                </div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700, color: "var(--text)", paddingLeft: 16 }}>{d.value.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SuccessFailChart;