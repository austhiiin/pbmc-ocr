import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { TimePeriod, DashboardData, mockGetDashboard } from "../mock/dashboardMock";

interface UseDashboardReturn {
  data:      DashboardData | null;
  loading:   boolean;
  period:    TimePeriod;
  setPeriod: (p: TimePeriod) => void;
}

export const useDashboard = (): UseDashboardReturn => {
  const [data,    setData]    = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [period,  setPeriod]  = useState<TimePeriod>("monthly");

  useEffect(() => {
    setLoading(true);
    mockGetDashboard(period)
      .then(setData)
      .catch(() => toast.error("Failed to load dashboard data."))
      .finally(() => setLoading(false));
  }, [period]);

  return { data, loading, period, setPeriod };
};