export type TimePeriod = "daily" | "weekly" | "monthly" | "yearly";

export interface ScanDataPoint {
  label: string;
  successful: number;
  failed: number;
  total: number;
  aiFees: number;
  fullAICost: number;
}

export interface DashboardSummary {
  totalScanned: number;
  totalSuccessful: number;
  totalFailed: number;
  successRate: number;
  totalAIFees: number;
  totalSavings: number;
  avgCostPerScan: number;
}

const FULL_AI_COST_PER_SCAN = 0.02;

const randomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const generatePoints = (
  count: number,
  labels: string[],
  scanRange: [number, number]
): ScanDataPoint[] =>
  labels.slice(0, count).map((label) => {
    const total      = randomInt(...scanRange);
    const failed     = randomInt(0, Math.floor(total * 0.12));
    const successful = total - failed;
    const aiFees     = parseFloat((total * randomInt(1, 5) * 0.001 + failed * 0.002).toFixed(4));
    const fullAICost = parseFloat((total * FULL_AI_COST_PER_SCAN).toFixed(4));
    return { label, successful, failed, total, aiFees, fullAICost };
  });

const DAILY_LABELS   = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const WEEKLY_LABELS  = ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"];
const MONTHLY_LABELS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const YEARLY_LABELS  = ["2021", "2022", "2023", "2024", "2025"];

const DATA_MAP: Record<TimePeriod, ScanDataPoint[]> = {
  daily:   generatePoints(7,  DAILY_LABELS,   [5,  40]),
  weekly:  generatePoints(5,  WEEKLY_LABELS,  [30, 180]),
  monthly: generatePoints(12, MONTHLY_LABELS, [80, 500]),
  yearly:  generatePoints(5,  YEARLY_LABELS,  [800, 4000]),
};

const summarize = (points: ScanDataPoint[]): DashboardSummary => {
  const totalScanned    = points.reduce((a, p) => a + p.total, 0);
  const totalSuccessful = points.reduce((a, p) => a + p.successful, 0);
  const totalFailed     = points.reduce((a, p) => a + p.failed, 0);
  const totalAIFees     = parseFloat(points.reduce((a, p) => a + p.aiFees, 0).toFixed(4));
  const totalFullCost   = parseFloat(points.reduce((a, p) => a + p.fullAICost, 0).toFixed(4));
  const totalSavings    = parseFloat((totalFullCost - totalAIFees).toFixed(4));
  return {
    totalScanned, totalSuccessful, totalFailed,
    successRate:    parseFloat(((totalSuccessful / totalScanned) * 100).toFixed(1)),
    totalAIFees,
    totalSavings,
    avgCostPerScan: parseFloat((totalAIFees / totalScanned).toFixed(6)),
  };
};

export interface DashboardData {
  summary: DashboardSummary;
  points:  ScanDataPoint[];
}

export const mockGetDashboard = (period: TimePeriod): Promise<DashboardData> =>
  new Promise((resolve) =>
    setTimeout(() => {
      const points = DATA_MAP[period];
      resolve({ summary: summarize(points), points });
    }, 500)
  );