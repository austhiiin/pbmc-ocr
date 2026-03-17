import { useState, useRef } from "react";
import { toast } from "react-hot-toast";
import { mockUpload, UploadResponse } from "../mock/uploadMock";

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "application/pdf"];
const MAX_SIZE_MB = 10;
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;

interface UseUploadReturn {
  selectedFile: File | null;
  uploading: boolean;
  fileInputRef: React.RefObject<HTMLInputElement>;
  cameraInputRef: React.RefObject<HTMLInputElement>;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleUpload: () => Promise<UploadResponse | null>;
  handleClear: () => void;
  triggerFileInput: () => void;
  triggerCameraInput: () => void;
}

export const useUpload = (): UseUploadReturn => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File): boolean => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      toast.error("Only JPG, PNG, and PDF files are accepted.");
      return false;
    }
    if (file.size > MAX_SIZE_BYTES) {
      toast.error(`File size must be under ${MAX_SIZE_MB}MB.`);
      return false;
    }
    return true;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!validateFile(file)) return;
    setSelectedFile(file);
    e.target.value = "";
  };

  const handleUpload = async (): Promise<UploadResponse | null> => {
    if (!selectedFile) return null;
    setUploading(true);
    try {
      const response = await mockUpload(selectedFile);
      toast.success("Receipt uploaded successfully!");
      setSelectedFile(null);
      return response;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Upload failed.";
      toast.error(message);
      return null;
    } finally {
      setUploading(false);
    }
  };

  const handleClear = (): void => {
    setSelectedFile(null);
  };

  const triggerFileInput = (): void => {
    fileInputRef.current?.click();
  };

  const triggerCameraInput = (): void => {
    cameraInputRef.current?.click();
  };

  return {
    selectedFile,
    uploading,
    fileInputRef,
    cameraInputRef,
    handleFileChange,
    handleUpload,
    handleClear,
    triggerFileInput,
    triggerCameraInput,
  };
};