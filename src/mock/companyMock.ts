export interface Company {
  id: string;
  name: string;
  tin: string;
  industry: string;
  email: string;
  status: "active" | "inactive";
  dateRegistered: string;
  totalReceipts: number;
}

export interface CompanyReceipt {
  id: string;
  companyId: string;
  timestamp: string;
  fileName: string;
  documentType: string;
  confidenceLevel: number;
  date: string;
  vendorParty: string;
  tin: string;
  vatRegistered: boolean;
  vatableSales: number;
  vatAmount: number;
  vatExempt: number;
  totalAmount: number;
  currency: string;
  expenseCategory: string;
  glAccount: string;
  debitAccount: string;
  creditAccount: string;
  vatClaimable: boolean;
  requiresReview: boolean;
  reviewReason: string;
  anomalies: string;
  modelUsed: string;
  costUsd: number;
}

export const MOCK_COMPANIES: Company[] = [
  { id: "c1", name: "Prime Biznest Corp",      tin: "123-456-789-000", industry: "Business Services",  email: "admin@primebiznest.com",   status: "active",   dateRegistered: "2023-01-15", totalReceipts: 42 },
  { id: "c2", name: "Vertex Solutions Inc",    tin: "987-654-321-000", industry: "IT Consulting",      email: "finance@vertexsol.com",    status: "active",   dateRegistered: "2022-06-10", totalReceipts: 28 },
  { id: "c3", name: "Meridian Trading Co",     tin: "456-789-123-000", industry: "Trading",            email: "ops@meridiantrading.com",  status: "inactive", dateRegistered: "2021-11-22", totalReceipts: 15 },
  { id: "c4", name: "Apex Freight & Logistics",tin: "321-654-987-000", industry: "Logistics",          email: "billing@apexfreight.com",  status: "active",   dateRegistered: "2023-08-01", totalReceipts: 63 },
  { id: "c5", name: "Solaris Energy PH",       tin: "654-321-000-789", industry: "Energy",             email: "accounts@solarisenergy.ph",status: "active",   dateRegistered: "2024-02-14", totalReceipts: 9  },
  { id: "c6", name: "BluePeak Realty Corp",    tin: "789-000-321-654", industry: "Real Estate",        email: "cfo@bluepeak.com",         status: "inactive", dateRegistered: "2020-03-30", totalReceipts: 31 },
];

const DOC_TYPES    = ["Official Receipt", "Sales Invoice", "Delivery Receipt", "Purchase Order"];
const CATEGORIES   = ["Office Supplies", "Travel", "Utilities", "Professional Fees", "Rent", "Meals & Entertainment"];
const MODELS       = ["tesseract+gpt-4o", "tesseract+claude-3-5", "tesseract-only"];
const ANOMALY_LIST = ["", "", "", "Duplicate amount detected", "VAT mismatch", "Missing TIN"];

const rand = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];
const randNum = (min: number, max: number) => parseFloat((Math.random() * (max - min) + min).toFixed(2));

const generateReceipts = (companyId: string, count: number): CompanyReceipt[] =>
  Array.from({ length: count }, (_, i) => {
    const vatableSales = randNum(500, 50000);
    const vatAmount    = parseFloat((vatableSales * 0.12).toFixed(2));
    const vatExempt    = randNum(0, 1000);
    const totalAmount  = parseFloat((vatableSales + vatAmount + vatExempt).toFixed(2));
    const confidence   = randNum(60, 100);
    const requiresReview = confidence < 80;
    const anomaly      = rand(ANOMALY_LIST);

    return {
      id:              `${companyId}_r${i + 1}`,
      companyId,
      timestamp:       new Date(Date.now() - Math.random() * 1e10).toISOString(),
      fileName:        `receipt_${companyId}_${i + 1}.jpg`,
      documentType:    rand(DOC_TYPES),
      confidenceLevel: confidence,
      date:            new Date(Date.now() - Math.random() * 5e9).toISOString().split("T")[0],
      vendorParty:     rand(["SM Supermarket", "Lazada PH", "Globe Telecom", "Meralco", "Grab PH"]),
      tin:             `${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 900 + 100)}-000`,
      vatRegistered:   Math.random() > 0.2,
      vatableSales,
      vatAmount,
      vatExempt,
      totalAmount,
      currency:        "PHP",
      expenseCategory: rand(CATEGORIES),
      glAccount:       `GL-${Math.floor(Math.random() * 9000 + 1000)}`,
      debitAccount:    `DB-${Math.floor(Math.random() * 9000 + 1000)}`,
      creditAccount:   `CR-${Math.floor(Math.random() * 9000 + 1000)}`,
      vatClaimable:    Math.random() > 0.3,
      requiresReview,
      reviewReason:    requiresReview ? "Low confidence score" : "",
      anomalies:       anomaly,
      modelUsed:       rand(MODELS),
      costUsd:         parseFloat((Math.random() * 0.05).toFixed(4)),
    };
  });

const RECEIPT_CACHE: Record<string, CompanyReceipt[]> = {};

export const mockGetCompanies = (): Promise<Company[]> =>
  new Promise((resolve) => setTimeout(() => resolve(MOCK_COMPANIES), 600));

export const mockGetCompanyById = (id: string): Promise<Company | null> =>
  new Promise((resolve) =>
    setTimeout(() => resolve(MOCK_COMPANIES.find((c) => c.id === id) ?? null), 300)
  );

export const mockGetCompanyReceipts = (companyId: string): Promise<CompanyReceipt[]> => {
  if (!RECEIPT_CACHE[companyId]) {
    const company = MOCK_COMPANIES.find((c) => c.id === companyId);
    RECEIPT_CACHE[companyId] = generateReceipts(companyId, company?.totalReceipts ?? 10);
  }
  return new Promise((resolve) => setTimeout(() => resolve(RECEIPT_CACHE[companyId]), 700));
};