export type ConfidenceLevel = "high" | "low" | "failed";
export type ExtractionSource = "tesseract" | "ai" | "both";

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
  confidence: ConfidenceLevel;
}

export interface ReceiptField<T = string> {
  value: T;
  confidence: ConfidenceLevel;
  source: ExtractionSource;
  rawText?: string;
}

export interface ExtractedReceiptData {
  receiptId:      string;
  imageUrl:       string;
  extractedAt:    string;
  // General Info
  merchant:       ReceiptField;
  date:           ReceiptField;
  paymentMethod:  ReceiptField;
  documentType:   ReceiptField;
  vendorParty:    ReceiptField;
  tin:            ReceiptField;
  currency:       ReceiptField;
  // Tax Info
  vatRegistered:  ReceiptField<boolean>;
  vatClaimable:   ReceiptField<boolean>;
  // Amounts
  total:          ReceiptField<number>;
  tax:            ReceiptField<number>;
  vatableSales:   ReceiptField<number>;
  vatAmount:      ReceiptField<number>;
  vatExempt:      ReceiptField<number>;
  // Accounting
  expenseCategory: ReceiptField;
  glAccount:       ReceiptField;
  debitAccount:    ReceiptField;
  creditAccount:   ReceiptField;
  // Line Items
  lineItems: LineItem[];
}

const MOCK_IMAGE_URL = "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Camponotus_flavomarginatus_ant.jpg/400px-Camponotus_flavomarginatus_ant.jpg";

const tesseractScan = (): Partial<ExtractedReceiptData> => ({
  merchant:     { value: "PRIME BIZNEST CORP", confidence: "high",   source: "tesseract", rawText: "PRIME BIZNEST CORP" },
  date:         { value: "2025-03-17",          confidence: "high",   source: "tesseract", rawText: "03/17/2025" },
  total:        { value: 128.50,                confidence: "low",    source: "tesseract", rawText: "1Z8.50" },
  tax:          { value: 0,                     confidence: "failed", source: "tesseract", rawText: "" },
  paymentMethod:{ value: "",                    confidence: "failed", source: "tesseract", rawText: "" },
  tin:          { value: "123-456-789-000",     confidence: "low",    source: "tesseract", rawText: "1Z3-456-7B9-000" },
});

const aiEnhance = (tesseract: Partial<ExtractedReceiptData>): ExtractedReceiptData => ({
  receiptId:    "receipt_mock_001",
  imageUrl:     MOCK_IMAGE_URL,
  extractedAt:  new Date().toISOString(),
  // General Info
  merchant:     tesseract.merchant!,
  date:         tesseract.date!,
  paymentMethod:{ value: "Visa **** 4242",        confidence: "low",    source: "ai",   rawText: "VISA ending 4242" },
  documentType: { value: "Official Receipt",       confidence: "high",   source: "both", rawText: "OFFICIAL RECEIPT" },
  vendorParty:  { value: "Prime Biznest Corp",     confidence: "high",   source: "both", rawText: "PRIME BIZNEST CORP" },
  tin:          tesseract.tin!,
  currency:     { value: "PHP",                    confidence: "high",   source: "both", rawText: "PHP" },
  // Tax Info
  vatRegistered:{ value: true,                     confidence: "high",   source: "both" },
  vatClaimable: { value: true,                     confidence: "low",    source: "ai" },
  // Amounts
  total:        { value: 128.50,                   confidence: "high",   source: "both", rawText: "128.50" },
  tax:          { value: 15.42,                    confidence: "low",    source: "ai",   rawText: "~15.42" },
  vatableSales: { value: 113.08,                   confidence: "low",    source: "ai",   rawText: "~113.08" },
  vatAmount:    { value: 15.42,                    confidence: "low",    source: "ai",   rawText: "~15.42" },
  vatExempt:    { value: 0,                        confidence: "failed", source: "ai",   rawText: "" },
  // Accounting
  expenseCategory:{ value: "Professional Fees",   confidence: "low",    source: "ai" },
  glAccount:      { value: "GL-4021",             confidence: "failed", source: "ai" },
  debitAccount:   { value: "DB-1010",             confidence: "failed", source: "ai" },
  creditAccount:  { value: "CR-2010",             confidence: "failed", source: "ai" },
  // Line Items
  lineItems: [
    { id: "1", description: "Business Registration Fee", quantity: 1, unitPrice: 80.00, total: 80.00, confidence: "high" },
    { id: "2", description: "Compliance Review",         quantity: 1, unitPrice: 33.08, total: 33.08, confidence: "low"  },
    { id: "3", description: "Document Processing",       quantity: 1, unitPrice: 0,     total: 0,     confidence: "failed" },
  ],
});

export const mockExtractReceipt = (_receiptId: string): Promise<ExtractedReceiptData> =>
  new Promise((resolve) => {
    setTimeout(() => {
      const tesseract = tesseractScan();
      resolve(aiEnhance(tesseract));
    }, 800);
  });

export const mockApproveReceipt = (_receiptId: string): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, 600));

export const mockRejectReceipt = (_receiptId: string): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, 600));