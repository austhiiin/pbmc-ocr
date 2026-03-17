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
  receiptId: string;
  imageUrl: string;
  merchant:       ReceiptField;
  date:           ReceiptField;
  total:          ReceiptField<number>;
  tax:            ReceiptField<number>;
  paymentMethod:  ReceiptField;
  lineItems:      LineItem[];
  extractedAt:    string;
}

const MOCK_IMAGE_URL = "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Camponotus_flavomarginatus_ant.jpg/400px-Camponotus_flavomarginatus_ant.jpg";

// Simulates Tesseract first pass
const tesseractScan = (): Partial<ExtractedReceiptData> => ({
  merchant:      { value: "PRIME BIZNEST CORP",  confidence: "high",   source: "tesseract", rawText: "PRIME BIZNEST CORP" },
  date:          { value: "2025-03-17",           confidence: "high",   source: "tesseract", rawText: "03/17/2025" },
  total:         { value: 128.50,                 confidence: "low",    source: "tesseract", rawText: "1Z8.50" },
  tax:           { value: 0,                      confidence: "failed", source: "tesseract", rawText: "" },
  paymentMethod: { value: "",                     confidence: "failed", source: "tesseract", rawText: "" },
});

// Simulates AI second pass — fills in gaps and fixes low-confidence fields
const aiEnhance = (tesseract: Partial<ExtractedReceiptData>): ExtractedReceiptData => ({
  receiptId:   `receipt_mock_001`,
  imageUrl:    MOCK_IMAGE_URL,
  extractedAt: new Date().toISOString(),
  merchant:      tesseract.merchant!,
  date:          tesseract.date!,
  total:         { value: 128.50, confidence: "high",   source: "both",      rawText: "128.50" },
  tax:           { value: 15.42,  confidence: "low",    source: "ai",        rawText: "~15.42" },
  paymentMethod: { value: "Visa **** 4242", confidence: "low", source: "ai", rawText: "VISA ending 4242" },
  lineItems: [
    { id: "1", description: "Business Registration Fee", quantity: 1, unitPrice: 80.00, total: 80.00,  confidence: "high" },
    { id: "2", description: "Compliance Review",         quantity: 1, unitPrice: 33.08, total: 33.08,  confidence: "low"  },
    { id: "3", description: "Document Processing",       quantity: 1, unitPrice: 0,     total: 0,      confidence: "failed" },
  ],
});

export const mockExtractReceipt = (_receiptId: string): Promise<ExtractedReceiptData> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const tesseract = tesseractScan();
      const result    = aiEnhance(tesseract);
      resolve(result);
    }, 800);
  });
};

export const mockApproveReceipt = (_receiptId: string): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, 600));

export const mockRejectReceipt = (_receiptId: string): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, 600));