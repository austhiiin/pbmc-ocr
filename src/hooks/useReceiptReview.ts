import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import {
  ExtractedReceiptData,
  LineItem,
  mockExtractReceipt,
  mockApproveReceipt,
  mockRejectReceipt,
} from "../mock/receiptMock";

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
        const result = await mockExtractReceipt(receiptId);
        setData(result);
        setMerchant(result.merchant.value);
        setDate(result.date.value);
        setTotal(String(result.total.value));
        setTax(String(result.tax.value));
        setPaymentMethod(result.paymentMethod.value);
        setLineItems(result.lineItems);
      } catch {
        toast.error("Failed to load receipt data.");
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [receiptId]);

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