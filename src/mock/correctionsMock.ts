import { MOCK_COMPANIES } from "./companyMock";

export interface CorrectionEntry {
  id: string;
  receiptId: string;
  receiptFileName: string;
  companyId: string;
  companyName: string;
  fieldCorrected: string;
  originalValue: string;
  correctedValue: string;
  confidenceLevel: number;
  correctedBy: string;
  correctedAt: string;
}

export const CORRECTABLE_FIELDS = [
  "Total Amount",
  "VAT Amount",
  "Vatable Sales",
  "VAT Exempt",
  "Vendor / Party",
  "TIN",
  "Date",
  "Document Type",
  "Expense Category",
  "GL Account",
  "Payment Method",
];

const ADMINS = ["John Sabater", "Maria Cruz", "Carlo Reyes", "Anna Lim"];

const randItem = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const randNum  = (min: number, max: number) =>
  parseFloat((Math.random() * (max - min) + min).toFixed(2));

const generateCorrections = (count: number): CorrectionEntry[] =>
  Array.from({ length: count }, (_, i) => {
    const company    = randItem(MOCK_COMPANIES);
    const field      = randItem(CORRECTABLE_FIELDS);
    const confidence = randNum(40, 79);

    const originalMap: Record<string, string> = {
      "Total Amount":    `₱ ${randNum(100, 9000).toFixed(2)}`,
      "VAT Amount":      `₱ ${randNum(10, 1000).toFixed(2)}`,
      "Vatable Sales":   `₱ ${randNum(100, 8000).toFixed(2)}`,
      "VAT Exempt":      `₱ ${randNum(0, 500).toFixed(2)}`,
      "Vendor / Party":  randItem(["SM Suprmrkt", "Grb PH", "Glbe Telecom", "Meralc0", "Lazda PH"]),
      "TIN":             `${Math.floor(Math.random() * 900 + 100)}-0OO-${Math.floor(Math.random() * 900 + 100)}`,
      "Date":            `${Math.floor(Math.random() * 12 + 1).toString().padStart(2, "0")}/${Math.floor(Math.random() * 28 + 1).toString().padStart(2, "0")}/202${Math.floor(Math.random() * 4 + 1)}`,
      "Document Type":   randItem(["Offcial Recept", "Sals Invoice", "Delivry Receipt"]),
      "Expense Category":randItem(["Ofice Supplies", "Travle", "Utilitiez"]),
      "GL Account":      `GL-${Math.floor(Math.random() * 9000 + 1000)}X`,
      "Payment Method":  randItem(["Vsa **** 4242", "Mstercard", "Csh"]),
    };

    const correctedMap: Record<string, string> = {
      "Total Amount":    `₱ ${randNum(100, 9000).toFixed(2)}`,
      "VAT Amount":      `₱ ${randNum(10, 1000).toFixed(2)}`,
      "Vatable Sales":   `₱ ${randNum(100, 8000).toFixed(2)}`,
      "VAT Exempt":      `₱ ${randNum(0, 500).toFixed(2)}`,
      "Vendor / Party":  randItem(["SM Supermarket", "Grab PH", "Globe Telecom", "Meralco", "Lazada PH"]),
      "TIN":             `${Math.floor(Math.random() * 900 + 100)}-000-${Math.floor(Math.random() * 900 + 100)}`,
      "Date":            `${Math.floor(Math.random() * 12 + 1).toString().padStart(2, "0")}/${Math.floor(Math.random() * 28 + 1).toString().padStart(2, "0")}/202${Math.floor(Math.random() * 4 + 1)}`,
      "Document Type":   randItem(["Official Receipt", "Sales Invoice", "Delivery Receipt"]),
      "Expense Category":randItem(["Office Supplies", "Travel", "Utilities"]),
      "GL Account":      `GL-${Math.floor(Math.random() * 9000 + 1000)}`,
      "Payment Method":  randItem(["Visa **** 4242", "Mastercard", "Cash"]),
    };

    return {
      id:               `corr_${i + 1}`,
      receiptId:        `receipt_${company.id}_r${Math.floor(Math.random() * 20 + 1)}`,
      receiptFileName:  `receipt_${company.id}_${Math.floor(Math.random() * 50 + 1)}.jpg`,
      companyId:        company.id,
      companyName:      company.name,
      fieldCorrected:   field,
      originalValue:    originalMap[field] ?? "N/A",
      correctedValue:   correctedMap[field] ?? "N/A",
      confidenceLevel:  confidence,
      correctedBy:      randItem(ADMINS),
      correctedAt:      new Date(Date.now() - Math.random() * 8e9).toISOString(),
    };
  });

const CORRECTIONS_DATA = generateCorrections(60);

export const mockGetCorrections = (): Promise<CorrectionEntry[]> =>
  new Promise((resolve) => setTimeout(() => resolve(CORRECTIONS_DATA), 600));

export const mockAddCorrection = (
  entry: Omit<CorrectionEntry, "id">
): Promise<CorrectionEntry> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newEntry: CorrectionEntry = {
        ...entry,
        id: `corr_${Date.now()}_${Math.random().toString(36).slice(2)}`,
      };
      CORRECTIONS_DATA.push(newEntry);
      resolve(newEntry);
    }, 300);
  });
};