import { useState } from "react";
import { mockProcessing, ProcessingStatus, ProcessingResult } from "../mock/processingMock";

interface UseProcessingReturn {
  currentStep: ProcessingStatus | null;
  processing: boolean;
  error: string | null;
  result: ProcessingResult | null;
  startProcessing: () => Promise<void>;
  reset: () => void;
}

export const useProcessing = (): UseProcessingReturn => {
  const [currentStep, setCurrentStep]   = useState<ProcessingStatus | null>(null);
  const [processing,  setProcessing]    = useState<boolean>(false);
  const [error,       setError]         = useState<string | null>(null);
  const [result,      setResult]        = useState<ProcessingResult | null>(null);

  const startProcessing = async (): Promise<void> => {
    setProcessing(true);
    setError(null);
    setResult(null);
    setCurrentStep(null);

    try {
      const res = await mockProcessing((step) => setCurrentStep(step));
      setResult(res);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Processing failed.";
      setError(message);
      setCurrentStep("failed");
    } finally {
      setProcessing(false);
    }
  };

  const reset = (): void => {
    setCurrentStep(null);
    setProcessing(false);
    setError(null);
    setResult(null);
  };

  return { currentStep, processing, error, result, startProcessing, reset };
};