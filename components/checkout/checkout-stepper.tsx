"use client";

import { CheckIcon } from "@heroicons/react/24/outline";

const DEFAULT_STEPS = [
  { id: 1, label: "Customer info" },
  { id: 2, label: "Delivery" },
  { id: 3, label: "Payment" },
] as const;

type CheckoutStepperProps = {
  currentStep: number;
  steps?: ReadonlyArray<{ id: number; label: string }>;
  onStepClick?: (stepId: number) => void;
};

export function CheckoutStepper({
  currentStep,
  steps = DEFAULT_STEPS,
  onStepClick,
}: CheckoutStepperProps) {
  return (
    <div className="mb-8 flex items-center justify-between gap-2">
      {steps.map((step, idx) => {
        const isActive = currentStep === step.id;
        const isDone = currentStep > step.id;
        const isClickable = onStepClick && (isDone || isActive);
        const handleClick = () => {
          if (isClickable) onStepClick(step.id);
        };
        const StepContent = (
          <>
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                isDone
                  ? "bg-neutral-900 text-white"
                  : isActive
                    ? "bg-neutral-700 text-white"
                    : "bg-neutral-200 text-neutral-500"
              } ${isClickable ? "group-hover:bg-neutral-800" : ""}`}
            >
              {isDone ? (
                <CheckIcon className="h-4 w-4" strokeWidth={2.5} />
              ) : (
                step.id
              )}
            </div>
            <span
              className={`ml-2 hidden text-sm font-medium sm:inline ${
                isActive ? "text-neutral-900" : "text-neutral-500"
              }`}
            >
              {step.label}
            </span>
          </>
        );
        return (
          <div key={step.id} className="flex flex-1 items-center">
            {isClickable ? (
              <button
                type="button"
                onClick={handleClick}
                aria-label={`Go to ${step.label}`}
                aria-current={isActive ? "step" : undefined}
                className="group flex items-center cursor-pointer"
              >
                {StepContent}
              </button>
            ) : (
              <div className="flex items-center">{StepContent}</div>
            )}
            {idx < steps.length - 1 && (
              <div className="ml-2 flex-1 border-t border-neutral-200" />
            )}
          </div>
        );
      })}
    </div>
  );
}
