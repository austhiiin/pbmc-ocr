export type ProcessingStatus = "reading" | "processing" | "complete" | "failed";

export interface ProcessingStep {
  id: ProcessingStatus;
  label: string;
  duration: number;
}

export const PROCESSING_STEPS: ProcessingStep[] = [
  { id: "reading",    label: "AI is reading your receipt...", duration: 2000 },
  { id: "processing", label: "Processing data...",            duration: 1800 },
  { id: "complete",   label: "Complete",                      duration: 800  },
];

export interface ProcessingResult {
  receiptId: string;
  status: ProcessingStatus;
  total?: number;
  tax?: number;
  merchant?: string;
}

export const mockProcessing = (
  onStep: (step: ProcessingStatus) => void
): Promise<ProcessingResult> => {
  return new Promise((resolve, reject) => {
    let index = 0;

    const runStep = () => {
      if (index >= PROCESSING_STEPS.length) return;
      const step = PROCESSING_STEPS[index];
      onStep(step.id);

      setTimeout(() => {
        const shouldFail = step.id === "processing" && Math.random() < 0.05;
        if (shouldFail) {
          reject(new Error("AI processing failed. Please try again."));
          return;
        }
        index++;
        if (index < PROCESSING_STEPS.length) {
          runStep();
        } else {
          resolve({
            receiptId: `receipt_${Date.now()}`,
            status: "complete",
            total: parseFloat((Math.random() * 200 + 10).toFixed(2)),
            tax:   parseFloat((Math.random() * 20 + 1).toFixed(2)),
            merchant: "Mock Merchant",
          });
        }
      }, step.duration);
    };

    runStep();
  });
};