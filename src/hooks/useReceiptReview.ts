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
import { mockAddCorrection, CorrectionEntry } from "../mock/correctionsMock";

export interface CorrectedField {
  field: string;
  originalValue: string;
  correctedValue: string;
}

interface UseReceiptReviewReturn {
  data:            ExtractedReceiptData | null;
  loading:         boolean;
  saving:          boolean;
  correctedAt:     string | null;
  correctedBy:     string | null;
  // General Info
  merchant:        string;
  date:            string;
  paymentMethod:   string;
  documentType:    string;
  vendorParty:     string;
  tin:             string;
  currency:        string;
  // Tax Info
  vatRegistered:   boolean;
  vatClaimable:    boolean;
  // Amounts
  total:           string;
  tax:             string;
  vatableSales:    string;
  vatAmount:       string;
  vatExempt:       string;
  // Accounting
  expenseCategory: string;
  glAccount:       string;
  debitAccount:    string;
  creditAccount:   string;
  // Line Items
  lineItems:       LineItem[];
  // Setters — General Info
  setMerchant:        (v: string) => void;
  setDate:            (v: string) => void;
  setPaymentMethod:   (v: string) => void;
  setDocumentType:    (v: string) => void;
  setVendorParty:     (v: string) => void;
  setTin:             (v: string) => void;
  setCurrency:        (v: string) => void;
  // Setters — Tax Info
  setVatRegistered:   (v: boolean) => void;
  setVatClaimable:    (v: boolean) => void;
  // Setters — Amounts
  setTotal:           (v: string) => void;
  setTax:             (v: string) => void;
  setVatableSales:    (v: string) => void;
  setVatAmount:       (v: string) => void;
  setVatExempt:       (v: string) => void;
  // Setters — Accounting
  setExpenseCategory: (v: string) => void;
  setGlAccount:       (v: string) => void;
  setDebitAccount:    (v: string) => void;
  setCreditAccount:   (v: string) => void;
  // Actions
  updateLineItem:  (id: string, field: keyof LineItem, value: string | number) => void;
  handleApprove:   () => Promise<void>;
  handleReject:    () => Promise<void>;
  handleCorrection: (fields: CorrectedField[], method: "manual" | "ai") => Promise<void>;
}

export const useReceiptReview = (receiptId: string): UseReceiptReviewReturn => {
  const { pendingReceipts } = useUploadQueue();

  const [data,    setData]    = useState<ExtractedReceiptData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [saving,  setSaving]  = useState<boolean>(false);
  const [correctedAt, setCorrectedAt] = useState<string | null>(null);
  const [correctedBy, setCorrectedBy] = useState<string | null>(null);

  // General Info
  const [merchant,      setMerchant]      = useState("");
  const [date,          setDate]          = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [documentType,  setDocumentType]  = useState("");
  const [vendorParty,   setVendorParty]   = useState("");
  const [tin,           setTin]           = useState("");
  const [currency,      setCurrency]      = useState("");
  // Tax Info
  const [vatRegistered, setVatRegistered] = useState(false);
  const [vatClaimable,  setVatClaimable]  = useState(false);
  // Amounts
  const [total,         setTotal]         = useState("");
  const [tax,           setTax]           = useState("");
  const [vatableSales,  setVatableSales]  = useState("");
  const [vatAmount,     setVatAmount]     = useState("");
  const [vatExempt,     setVatExempt]     = useState("");
  // Accounting
  const [expenseCategory, setExpenseCategory] = useState("");
  const [glAccount,       setGlAccount]       = useState("");
  const [debitAccount,    setDebitAccount]     = useState("");
  const [creditAccount,   setCreditAccount]    = useState("");
  // Line Items
  const [lineItems, setLineItems] = useState<LineItem[]>([]);

  const applyData = (result: ExtractedReceiptData) => {
    setData(result);
    setMerchant(result.merchant.value);
    setDate(result.date.value);
    setPaymentMethod(result.paymentMethod.value);
    setDocumentType(result.documentType.value);
    setVendorParty(result.vendorParty.value);
    setTin(result.tin.value);
    setCurrency(result.currency.value);
    setVatRegistered(result.vatRegistered.value);
    setVatClaimable(result.vatClaimable.value);
    setTotal(String(result.total.value));
    setTax(String(result.tax.value));
    setVatableSales(String(result.vatableSales.value));
    setVatAmount(String(result.vatAmount.value));
    setVatExempt(String(result.vatExempt.value));
    setExpenseCategory(result.expenseCategory.value);
    setGlAccount(result.glAccount.value);
    setDebitAccount(result.debitAccount.value);
    setCreditAccount(result.creditAccount.value);
    setLineItems(result.lineItems);
  };

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        if (receiptId.startsWith("new_")) {
          const pending = pendingReceipts.find((r) => r.id === receiptId);
          if (!pending) throw new Error("Receipt not found.");
          const conf = pending.confidenceLevel >= 85 ? "high" : pending.confidenceLevel >= 70 ? "low" : "failed";
          const mapped: ExtractedReceiptData = {
            receiptId:       pending.id,
            imageUrl:        "",
            extractedAt:     pending.timestamp,
            merchant:        { value: pending.vendorParty  || "—", confidence: conf,     source: "both" },
            date:            { value: pending.date         || "—", confidence: conf,     source: "both" },
            paymentMethod:   { value: "—",                         confidence: "failed", source: "ai"   },
            documentType:    { value: pending.documentType || "—", confidence: "high",   source: "both" },
            vendorParty:     { value: pending.vendorParty  || "—", confidence: conf,     source: "both" },
            tin:             { value: pending.tin          || "—", confidence: "low",    source: "both" },
            currency:        { value: pending.currency     || "PHP", confidence: "high", source: "both" },
            vatRegistered:   { value: pending.vatRegistered,        confidence: "high",  source: "both" },
            vatClaimable:    { value: pending.vatClaimable,         confidence: "low",   source: "ai"   },
            total:           { value: pending.totalAmount,          confidence: conf,    source: "both" },
            tax:             { value: pending.vatAmount,            confidence: "low",   source: "both" },
            vatableSales:    { value: pending.vatableSales,         confidence: conf,    source: "both" },
            vatAmount:       { value: pending.vatAmount,            confidence: conf,    source: "both" },
            vatExempt:       { value: pending.vatExempt,            confidence: conf,    source: "both" },
            expenseCategory: { value: pending.expenseCategory || "—", confidence: "low", source: "ai"  },
            glAccount:       { value: pending.glAccount    || "—", confidence: "failed", source: "ai"  },
            debitAccount:    { value: pending.debitAccount || "—", confidence: "failed", source: "ai"  },
            creditAccount:   { value: pending.creditAccount|| "—", confidence: "failed", source: "ai"  },
            lineItems:       [],
          };
          applyData(mapped);
        } else {
          const result = await mockExtractReceipt(receiptId);
          applyData(result);
        }
      } catch {
        toast.error("Failed to load receipt data.");
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [receiptId, pendingReceipts]);

  const updateLineItem = (id: string, field: keyof LineItem, value: string | number) => {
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

  const handleCorrection = async (
    fields: CorrectedField[],
    method: "manual" | "ai"
  ): Promise<void> => {
    if (!data) return;
    try {
      for (const f of fields) {
        await mockAddCorrection({
          receiptId:       data.receiptId,
          receiptFileName: receiptId,
          companyId:       "",
          companyName:     "",
          fieldCorrected:  f.field,
          originalValue:   f.originalValue,
          correctedValue:  f.correctedValue,
          confidenceLevel: 0,
          correctedBy:     method === "ai" ? "AI-Assisted" : "Admin User",
          correctedAt:     new Date().toISOString(),
        });
      }
      // Apply corrected values to state
      fields.forEach((f) => {
        const v = f.correctedValue;
        const map: Record<string, () => void> = {
          "Merchant Name":    () => setMerchant(v),
          "Date":             () => setDate(v),
          "Payment Method":   () => setPaymentMethod(v),
          "Document Type":    () => setDocumentType(v),
          "Vendor / Party":   () => setVendorParty(v),
          "TIN":              () => setTin(v),
          "Currency":         () => setCurrency(v),
          "VAT Registered":   () => setVatRegistered(v === "true"),
          "VAT Claimable":    () => setVatClaimable(v === "true"),
          "Total Amount":     () => setTotal(v),
          "Tax":              () => setTax(v),
          "Vatable Sales":    () => setVatableSales(v),
          "VAT Amount":       () => setVatAmount(v),
          "VAT Exempt":       () => setVatExempt(v),
          "Expense Category": () => setExpenseCategory(v),
          "GL Account":       () => setGlAccount(v),
          "Debit Account":    () => setDebitAccount(v),
          "Credit Account":   () => setCreditAccount(v),
        };
        map[f.field]?.();
      });
      setCorrectedAt(new Date().toISOString());
      setCorrectedBy(method === "ai" ? "AI-Assisted" : "Admin User");
      toast.success("Corrections saved.");
    } catch {
      toast.error("Failed to save corrections.");
    }
  };

  return {
    data, loading, saving, correctedAt, correctedBy,
    merchant, date, paymentMethod, documentType, vendorParty, tin, currency,
    vatRegistered, vatClaimable,
    total, tax, vatableSales, vatAmount, vatExempt,
    expenseCategory, glAccount, debitAccount, creditAccount,
    lineItems,
    setMerchant, setDate, setPaymentMethod, setDocumentType, setVendorParty,
    setTin, setCurrency, setVatRegistered, setVatClaimable,
    setTotal, setTax, setVatableSales, setVatAmount, setVatExempt,
    setExpenseCategory, setGlAccount, setDebitAccount, setCreditAccount,
    updateLineItem, handleApprove, handleReject, handleCorrection,
  };
};