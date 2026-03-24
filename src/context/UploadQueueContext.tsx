import React, { createContext, useContext, useState, useCallback } from "react";
import { PendingReceipt } from "../hooks/useBulkUpload";
import { ReceiptStatus } from "../components/companies/ReceiptStatusBadge";

const STEP_DURATIONS: Record<string, number> = {
  reading:    2000,
  processing: 1800,
};

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

interface UploadQueueContextValue {
  pendingReceipts: PendingReceipt[];
  addReceipts: (files: File[], companyId: string) => void;
}

const UploadQueueContext = createContext<UploadQueueContextValue | null>(null);

export const UploadQueueProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [pendingReceipts, setPendingReceipts] = useState<PendingReceipt[]>([]);

  const updateStatus = useCallback((id: string, status: ReceiptStatus, extra?: Partial<PendingReceipt>) => {
    setPendingReceipts((prev) =>
      prev.map((r) => r.id === id ? { ...r, status, ...extra } : r)
    );
  }, []);

  const simulateProcessing = useCallback(async (receipt: PendingReceipt) => {
    const steps: ReceiptStatus[] = ["reading", "processing"];
    for (const step of steps) {
      updateStatus(receipt.id, step);
      await delay(STEP_DURATIONS[step] + Math.random() * 500);
      if (step === "processing" && Math.random() < 0.05) {
        updateStatus(receipt.id, "failed");
        return;
      }
    }
    updateStatus(receipt.id, "complete", {
      confidenceLevel: parseFloat((Math.random() * 25 + 75).toFixed(1)),
      vendorParty:     ["SM Supermarket", "Grab PH", "Globe Telecom", "Meralco"][Math.floor(Math.random() * 4)],
      totalAmount:     parseFloat((Math.random() * 5000 + 100).toFixed(2)),
      vatAmount:       parseFloat((Math.random() * 500 + 10).toFixed(2)),
      date:            new Date().toISOString().split("T")[0],
      modelUsed:       "tesseract+claude-3-5",
      costUsd:         parseFloat((Math.random() * 0.005).toFixed(4)),
      requiresReview:  Math.random() < 0.2,
    });
  }, [updateStatus]);

  const addReceipts = useCallback((files: File[], companyId: string) => {
    const newReceipts: PendingReceipt[] = files.map((file) => ({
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
    }));

    setPendingReceipts((prev) => [...newReceipts, ...prev]);
    newReceipts.forEach((r) => simulateProcessing(r));
  }, [simulateProcessing]);

  return (
    <UploadQueueContext.Provider value={{ pendingReceipts, addReceipts }}>
      {children}
    </UploadQueueContext.Provider>
  );
};

export const useUploadQueue = (): UploadQueueContextValue => {
  const ctx = useContext(UploadQueueContext);
  if (!ctx) throw new Error("useUploadQueue must be used within UploadQueueProvider");
  return ctx;
};