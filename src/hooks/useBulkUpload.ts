import { useCallback } from "react";
import { toast } from "react-hot-toast";
import { CompanyReceipt } from "../mock/companyMock";
import { ReceiptStatus } from "../components/companies/ReceiptStatusBadge";
import { useUploadQueue } from "../context/UploadQueueContext";

export interface PendingReceipt extends Omit<CompanyReceipt, "status"> {
  status: ReceiptStatus;
  isNew: boolean;
}

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "application/pdf"];
const MAX_SIZE_BYTES = 10 * 1024 * 1024;

interface UseBulkUploadReturn {
  handleFilesSelected: (files: File[], companyId: string) => void;
}

export const useBulkUpload = (): UseBulkUploadReturn => {
  const { addReceipts } = useUploadQueue();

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

    addReceipts(valid, companyId);
    toast.success(`${valid.length} receipt${valid.length > 1 ? "s" : ""} queued for processing.`);
  }, [addReceipts]);

  return { handleFilesSelected };
};