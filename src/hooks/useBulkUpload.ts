import { useState, useCallback } from "react";
import { toast } from "react-hot-toast";
import { CompanyReceipt } from "../mock/companyMock";
import { ReceiptStatus } from "../components/companies/ReceiptStatusBadge";

export interface PendingReceipt extends Omit<CompanyReceipt, "status"> {
  status: ReceiptStatus;
  isNew: boolean;
}

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "application/pdf"];
const MAX_SIZE_BYTES = 10 * 1024 * 1024;

const STEP_DURATIONS: Record<ReceiptStatus, number> = {
  pending:    300,
  reading:    2000,
  processing: 1800,
  complete:   0,
  failed:     0,
};

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

const buildPendingReceipt = (file: File, companyId: string): PendingReceipt => ({
  id:              `new_${Date.now()}_${Math.random().toString(36).slice(2)}`,
  companyId,
  timestamp:       new Date().toISOString(),
  fileName:        file.name,
  documentType:    file.type === "application/pdf" ? "PDF Document" : "Image Receipt",
  confidenceLevel: 0,
  date:            "",
  vendorParty:     "",
  tin:             "",
  vatRegistered:   false,
  vatableSales:    0,
  vatAmount:       0,
  vatExempt:       0,
  totalAmount:     0,
  currency:        "PHP",
  expenseCategory: "",
  glAccount:       "",
  debitAccount:    "",
  creditAccount:   "",
  vatClaimable:    false,
  requiresReview:  false,
  reviewReason:    "",
  anomalies:       "",
  modelUsed:       "",
  costUsd:         0,
  status:          "pending",
  isNew:           true,
});

const simulateProcessing = async (
  receiptId: string,
  onStatusChange: (id: string, status: ReceiptStatus, extra?: Partial<PendingReceipt>) => void
): Promise<void> => {
  const steps: ReceiptStatus[] = ["reading", "processing"];

  for (const step of steps) {
    onStatusChange(receiptId, step);
    await delay(STEP_DURATIONS[step] + Math.random() * 500);
    if (step === "processing" && Math.random() < 0.05) {
      onStatusChange(receiptId, "failed");
      return;
    }
  }

  // Complete — fill in mock extracted data
  onStatusChange(receiptId, "complete", {
    confidenceLevel: parseFloat((Math.random() * 25 + 75).toFixed(1)),
    vendorParty:     ["SM Supermarket", "Grab PH", "Globe Telecom", "Meralco"][Math.floor(Math.random() * 4)],
    totalAmount:     parseFloat((Math.random() * 5000 + 100).toFixed(2)),
    vatAmount:       parseFloat((Math.random() * 500 + 10).toFixed(2)),
    date:            new Date().toISOString().split("T")[0],
    modelUsed:       "tesseract+claude-3-5",
    costUsd:         parseFloat((Math.random() * 0.005).toFixed(4)),
    requiresReview:  Math.random() < 0.2,
  });
};

interface UseBulkUploadReturn {
  pendingReceipts: PendingReceipt[];
  handleFilesSelected: (files: File[], companyId: string) => void;
}

export const useBulkUpload = (): UseBulkUploadReturn => {
  const [pendingReceipts, setPendingReceipts] = useState<PendingReceipt[]>([]);

  const updateStatus = useCallback((
    id: string,
    status: ReceiptStatus,
    extra?: Partial<PendingReceipt>
  ) => {
    setPendingReceipts((prev) =>
      prev.map((r) => r.id === id ? { ...r, status, ...extra } : r)
    );
  }, []);

  const handleFilesSelected = useCallback((files: File[], companyId: string) => {
    const valid = files.filter((f) => {
      if (!ACCEPTED_TYPES.includes(f.type)) {
        toast.error(`${f.name}: unsupported file type.`);
        return false;
      }
      if (f.size > MAX_SIZE_BYTES) {
        toast.error(`${f.name}: exceeds 10MB limit.`);
        return false;
      }
      return true;
    });

    if (!valid.length) return;

    const newReceipts = valid.map((f) => buildPendingReceipt(f, companyId));

    // Prepend to top
    setPendingReceipts((prev) => [...newReceipts, ...prev]);

    toast.success(`${valid.length} receipt${valid.length > 1 ? "s" : ""} queued for processing.`);

    // Process all in parallel
    newReceipts.forEach((r) => {
      simulateProcessing(r.id, updateStatus);
    });
  }, [updateStatus]);

  return { pendingReceipts, handleFilesSelected };
};