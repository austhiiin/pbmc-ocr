import React from "react";
import MainLayout from "../components/layouts/MainLayout";
import StatCard from "../components/dashboard/StatCard";
import ScansChart from "../components/dashboard/ScansChart";
import SuccessFailChart from "../components/dashboard/SuccessFailChart";
import AIFeesChart from "../components/dashboard/AIFeesChart";
import SavingsChart from "../components/dashboard/SavingsChart";
import { useDashboard } from "../hooks/useDashboard";
import { TimePeriod } from "../mock/dashboardMock";
import "../styles/dashboard.css";

const PERIODS: { id: TimePeriod; label: string }[] = [
  { id: "daily",   label: "Daily"   },
  { id: "weekly",  label: "Weekly"  },
  { id: "monthly", label: "Monthly" },
  { id: "yearly",  label: "Yearly"  },
];

const ScanIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/>
  </svg>
);

const CheckIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const DollarIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
  </svg>
);

const SaveIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="20 12 20 22 4 22 4 12"/><polyline points="22 7 12 2 2 7"/><line x1="12" y1="22" x2="12" y2="7"/>
  </svg>
);

const DashboardPage: React.FC = () => {
  const { data, loading, period, setPeriod } = useDashboard();
  const s = data?.summary;

  return (
    <MainLayout activePage="dashboard">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Dashboard</h1>
          <p className="dashboard-subtitle">Performance overview and AI cost analytics</p>
        </div>
        <div className="period-toggle">
          {PERIODS.map((p) => (
            <button
              key={p.id}
              className={`period-btn ${period === p.id ? "active" : ""}`}
              onClick={() => setPeriod(p.id)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="stat-cards">
        <StatCard
          label="TOTAL SCANNED"
          value={s ? s.totalScanned.toLocaleString() : "—"}
          sub="receipts processed"
          color="green"
          icon={<ScanIcon />}
          loading={loading}
        />
        <StatCard
          label="SUCCESS RATE"
          value={s ? `${s.successRate}%` : "—"}
          sub={s ? `${s.totalSuccessful.toLocaleString()} successful` : ""}
          color="blue"
          icon={<CheckIcon />}
          loading={loading}
        />
        <StatCard
          label="TOTAL AI FEES"
          value={s ? `$${s.totalAIFees.toFixed(4)}` : "—"}
          sub={s ? `avg $${s.avgCostPerScan.toFixed(6)}/scan` : ""}
          color="orange"
          icon={<DollarIcon />}
          loading={loading}
        />
        <StatCard
          label="TOTAL SAVINGS"
          value={s ? `$${s.totalSavings.toFixed(4)}` : "—"}
          sub="vs full AI pricing"
          color="purple"
          icon={<SaveIcon />}
          loading={loading}
        />
      </div>

      <div className="charts-grid">
        <ScansChart      data={data?.points ?? []} loading={loading} />
        <SuccessFailChart summary={s ?? null}      loading={loading} />
      </div>

      <div className="charts-grid-full">
        <AIFeesChart  data={data?.points ?? []} loading={loading} />
        <SavingsChart data={data?.points ?? []} loading={loading} />
      </div>
    </MainLayout>
  );
};

export default DashboardPage;