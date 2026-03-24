import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import {
  ExtractedReceiptData,
  LineItem,
  mockExtractReceipt,
  mockApproveReceipt,
  mockRejectReceipt,
} from "../mock/receiptMock";
import { useUploadQueue } from "../context/UploadQueueContext";

interface UseReceiptReviewReturn {
  data:           ExtractedReceiptData | null;
  loading:        boolean;
  saving:         boolean;
  merchant:       string;
  date:           string;
  total:          string;
  tax:            string;
  paymentMethod:  string;
  lineItems:      LineItem[];
  setMerchant:      React.Dispatch<React.SetStateAction<string>>;
  setDate:          React.Dispatch<React.SetStateAction<string>>;
  setTotal:         React.Dispatch<React.SetStateAction<string>>;
  setTax:           React.Dispatch<React.SetStateAction<string>>;
  setPaymentMethod: React.Dispatch<React.SetStateAction<string>>;
  updateLineItem:   (id: string, field: keyof LineItem, value: string | number) => void;
  handleApprove:    () => Promise<void>;
  handleReject:     () => Promise<void>;
}

export const useReceiptReview = (receiptId: string): UseReceiptReviewReturn => {
  const { pendingReceipts } = useUploadQueue();
  const [data,    setData]    = useState<ExtractedReceiptData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [saving,  setSaving]  = useState<boolean>(false);

  // Editable fields
  const [merchant,      setMerchant]      = useState<string>("");
  const [date,          setDate]          = useState<string>("");
  const [total,         setTotal]         = useState<string>("");
  const [tax,           setTax]           = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<string>("");
  const [lineItems,     setLineItems]     = useState<LineItem[]>([]);

  useEffect(() => {
  const fetch = async () => {
    setLoading(true);
    try {
      if (receiptId.startsWith("new_")) {
        const pending = pendingReceipts.find((r) => r.id === receiptId);
        if (!pending) throw new Error("Receipt not found.");
        const mapped: ExtractedReceiptData = {
          receiptId:    pending.id,
          imageUrl:     "",
          extractedAt:  pending.timestamp,
          merchant:     { value: pending.vendorParty || "—", confidence: "high",   source: "both" },
          date:         { value: pending.date        || "—", confidence: "high",   source: "both" },
          total:        { value: pending.totalAmount,        confidence: pending.confidenceLevel >= 85 ? "high" : pending.confidenceLevel >= 70 ? "low" : "failed", source: "both" },
          tax:          { value: pending.vatAmount,          confidence: "low",    source: "both" },
          paymentMethod:{ value: "—",                        confidence: "failed", source: "ai"   },
          lineItems:    [],
        };
        setData(mapped);
        setMerchant(mapped.merchant.value);
        setDate(mapped.date.value);
        setTotal(String(mapped.total.value));
        setTax(String(mapped.tax.value));
        setPaymentMethod(mapped.paymentMethod.value);
        setLineItems([]);
      } else {
        const result = await mockExtractReceipt(receiptId);
        setData(result);
        setMerchant(result.merchant.value);
        setDate(result.date.value);
        setTotal(String(result.total.value));
        setTax(String(result.tax.value));
        setPaymentMethod(result.paymentMethod.value);
        setLineItems(result.lineItems);
      }
    } catch {
      toast.error("Failed to load receipt data.");
    } finally {
      setLoading(false);
    }
  };
  fetch();
}, [receiptId, pendingReceipts]);

  const updateLineItem = (id: string, field: keyof LineItem, value: string | number): void => {
    setLineItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleApprove = async (): Promise<void> => {
    if (!data) return;
    setSaving(true);
    try {
      await mockApproveReceipt(data.receiptId);
      toast.success("Receipt approved and saved!");
    } catch {
      toast.error("Failed to approve receipt.");
    } finally {
      setSaving(false);
    }
  };

  const handleReject = async (): Promise<void> => {
    if (!data) return;
    setSaving(true);
    try {
      await mockRejectReceipt(data.receiptId);
      toast.success("Receipt rejected.");
    } catch {
      toast.error("Failed to reject receipt.");
    } finally {
      setSaving(false);
    }
  };

  return {
    data, loading, saving,
    merchant, date, total, tax, paymentMethod, lineItems,
    setMerchant, setDate, setTotal, setTax, setPaymentMethod,
    updateLineItem, handleApprove, handleReject,
  };
};