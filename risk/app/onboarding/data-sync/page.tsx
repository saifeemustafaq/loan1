"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CreditCard, FileText, Building2, Check, Loader2 } from "lucide-react";
import { useApp } from "@/lib/context/AppContext";
import { PERSONAS } from "@/lib/data/personas";

const dataSteps = [
  {
    id: "credit",
    icon: CreditCard,
    title: "Credit History",
    source: "Credit Karma",
    description: "Retrieving credit report and score",
  },
  {
    id: "tax",
    icon: FileText,
    title: "Tax & Income",
    source: "TurboTax",
    description: "Fetching tax returns and income data",
  },
  {
    id: "assets",
    icon: Building2,
    title: "Assets & Cash Flow",
    source: "Mint",
    description: "Analyzing accounts and transactions",
  },
];

export default function DataSyncPage() {
  const router = useRouter();
  const { state, generateUnderwritingPacket } = useApp();
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [syncComplete, setSyncComplete] = useState(false);

  useEffect(() => {
    if (!state.user || !state.user.consentGiven) {
      router.push("/onboarding");
      return;
    }

    // Simulate data loading for each step
    const steps = ["credit", "tax", "assets"];
    let stepIndex = 0;

    const interval = setInterval(() => {
      if (stepIndex < steps.length) {
        setCurrentStep(stepIndex);
        setCompletedSteps((prev) => [...prev, steps[stepIndex]]);
        stepIndex++;
      } else {
        clearInterval(interval);
        setSyncComplete(true);
        
        // Generate the underwriting packet
        generateUnderwritingPacket();
        
        // Move to KYC verification after a brief delay
        setTimeout(() => {
          router.push("/onboarding/verification");
        }, 1500);
      }
    }, 2000); // Each step takes 2 seconds

    return () => clearInterval(interval);
  }, [state.user, router, generateUnderwritingPacket]);

  if (!state.user) {
    return null;
  }

  const personaData = PERSONAS[state.user.persona];

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-3xl px-6 py-16">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="mb-3 text-3xl font-bold text-gray-900">
            {syncComplete ? "Data Sync Complete!" : "Syncing Your Financial Data"}
          </h1>
          <p className="text-lg text-gray-700">
            {syncComplete
              ? "Your universal underwriting profile is ready"
              : "Securely connecting to your Intuit accounts"}
          </p>
        </div>

        {/* Progress Steps */}
        <div className="space-y-6">
          {dataSteps.map((step, index) => {
            const Icon = step.icon;
            const isCompleted = completedSteps.includes(step.id);
            const isCurrent = currentStep === index && !isCompleted;
            const isPending = !isCompleted && !isCurrent;

            return (
              <div
                key={step.id}
                className={`card transition-all ${
                  isCompleted
                    ? "border-green bg-green-muted"
                    : isCurrent
                    ? "border-primary bg-primary-muted"
                    : "border-gray-200 bg-white"
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* Icon */}
                  <div
                    className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-lg ${
                      isCompleted
                        ? "bg-green"
                        : isCurrent
                        ? "bg-primary"
                        : "bg-gray-100"
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="h-7 w-7 text-white" strokeWidth={2.5} />
                    ) : isCurrent ? (
                      <Loader2 className="h-7 w-7 animate-spin text-white" strokeWidth={2} />
                    ) : (
                      <Icon
                        className={`h-7 w-7 ${isPending ? "text-gray-400" : "text-white"}`}
                        strokeWidth={2}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="mb-1 flex items-center gap-3">
                      <h3
                        className={`font-semibold ${
                          isPending ? "text-gray-500" : "text-gray-900"
                        }`}
                      >
                        {step.title}
                      </h3>
                      <span
                        className={`text-xs font-medium ${
                          isCompleted
                            ? "text-green-dark"
                            : isCurrent
                            ? "text-primary-dark"
                            : "text-gray-400"
                        }`}
                      >
                        {step.source}
                      </span>
                    </div>
                    <p
                      className={`text-sm ${
                        isPending ? "text-gray-400" : "text-gray-700"
                      }`}
                    >
                      {isCompleted
                        ? "Successfully retrieved"
                        : isCurrent
                        ? step.description
                        : "Waiting..."}
                    </p>
                  </div>

                  {/* Status Badge */}
                  {isCompleted && (
                    <div className="rounded-full bg-green px-3 py-1 text-xs font-semibold text-white">
                      Complete
                    </div>
                  )}
                  {isCurrent && (
                    <div className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                      Syncing
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Data Preview (shown when complete) */}
        {syncComplete && (
          <div className="mt-8 rounded-lg border border-green bg-white p-6">
            <div className="mb-4 flex items-center gap-2">
              <Check className="h-5 w-5 text-green" strokeWidth={2} />
              <h3 className="font-semibold text-gray-900">Profile Summary</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <div className="text-sm text-gray-500">Credit Score</div>
                <div className="text-2xl font-bold text-gray-900">
                  {personaData.credit.score}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-500">Annual Income</div>
                <div className="text-2xl font-bold text-gray-900">
                  ${(personaData.tax.adjustedGrossIncome / 1000).toFixed(0)}K
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-500">Liquid Assets</div>
                <div className="text-2xl font-bold text-gray-900">
                  ${(personaData.assets.totalLiquidAssets / 1000).toFixed(0)}K
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Processing Message */}
        {!syncComplete && (
          <div className="mt-8 text-center">
            <div className="mx-auto mb-3 h-2 w-full max-w-xs overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full bg-primary transition-all duration-500 ease-out"
                style={{ width: `${((currentStep + 1) / dataSteps.length) * 100}%` }}
              />
            </div>
            <p className="text-sm text-gray-500">
              This typically takes a few seconds. Your data is encrypted end-to-end.
            </p>
          </div>
        )}

        {/* Next Step Indicator */}
        {syncComplete && (
          <div className="mt-6 text-center">
            <p className="flex items-center justify-center gap-2 text-sm text-gray-600">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              Proceeding to identity verification...
            </p>
          </div>
        )}

        {/* Demo Notice */}
        <p className="mt-8 text-center text-xs text-gray-500">
          Demo Mode: No real API calls are being made. All data is simulated.
        </p>
      </div>
    </div>
  );
}

