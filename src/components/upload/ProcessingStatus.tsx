import React from "react";
import { ProcessingStatus as TProcessingStatus, PROCESSING_STEPS } from "../../mock/processingMock";
import "../../styles/upload.css";

interface ProcessingStatusProps {
  currentStep: TProcessingStatus | null;
  error: string | null;
  onRetry: () => void;
}

const CheckIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const SpinnerIcon: React.FC = () => (
  <span className="step-spinner" />
);

const FailIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const BrainIcon: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" />
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z" />
  </svg>
);

const getStepState = (
  stepId: TProcessingStatus,
  currentStep: TProcessingStatus | null
): "pending" | "active" | "done" | "failed" => {
  if (currentStep === "failed") return stepId === "processing" ? "failed" : "done";
  if (currentStep === null) return "pending";

  const stepIds = PROCESSING_STEPS.map((s) => s.id);
  const currentIndex = stepIds.indexOf(currentStep);
  const stepIndex    = stepIds.indexOf(stepId);

  if (stepIndex < currentIndex)  return "done";
  if (stepIndex === currentIndex) return "active";
  return "pending";
};

const ProcessingStatusComponent: React.FC<ProcessingStatusProps> = ({
  currentStep,
  error,
  onRetry,
}) => {
  const isComplete = currentStep === "complete";
  const isFailed   = currentStep === "failed";

  return (
    <div className="processing-container">
      {/* AI Icon */}
      <div className={`processing-icon ${isComplete ? "done" : isFailed ? "failed" : "active"}`}>
        <BrainIcon />
        {!isComplete && !isFailed && <span className="icon-pulse" />}
      </div>

      {/* Title */}
      <h3 className="processing-title">
        {isComplete ? "Receipt Processed!" : isFailed ? "Processing Failed" : "AI Processing"}
      </h3>
      <p className="processing-subtitle">
        {isComplete
          ? "Redirecting to receipt details..."
          : isFailed
          ? error ?? "Something went wrong."
          : "Please wait while we analyze your receipt"}
      </p>

      {/* Steps */}
      <div className="processing-steps">
        {PROCESSING_STEPS.filter((s) => s.id !== "complete").map((step) => {
          const state = getStepState(step.id, currentStep);
          return (
            <div key={step.id} className={`processing-step ${state}`}>
              <div className="step-indicator">
                {state === "done"   && <CheckIcon />}
                {state === "active" && <SpinnerIcon />}
                {state === "failed" && <FailIcon />}
                {state === "pending" && <span className="step-dot" />}
              </div>
              <span className="step-label">{step.label}</span>
            </div>
          );
        })}

        {/* Complete step */}
        <div className={`processing-step ${isComplete ? "done" : "pending"}`}>
          <div className="step-indicator">
            {isComplete ? <CheckIcon /> : <span className="step-dot" />}
          </div>
          <span className="step-label">Complete</span>
        </div>
      </div>

      {/* Retry button on failure */}
      {isFailed && (
        <button className="btn-retry" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
};

export default ProcessingStatusComponent;