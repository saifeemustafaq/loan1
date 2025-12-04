"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, Check, Loader2, User, Lock, FileCheck } from "lucide-react";
import { useApp } from "@/lib/context/AppContext";
import { Button } from "@/components/Button";

const verificationSteps = [
  {
    id: "identity",
    icon: User,
    title: "Identity Verification",
    description: "Confirming your personal information",
  },
  {
    id: "security",
    icon: Lock,
    title: "Security Check",
    description: "Running fraud detection and risk assessment",
  },
  {
    id: "compliance",
    icon: FileCheck,
    title: "Compliance Review",
    description: "Verifying regulatory requirements (KYC/AML)",
  },
];

export default function VerificationPage() {
  const router = useRouter();
  const { state } = useApp();
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [verificationComplete, setVerificationComplete] = useState(false);

  useEffect(() => {
    if (!state.user || !state.underwritingPacket) {
      router.push("/onboarding");
      return;
    }

    // Simulate KYC verification steps
    const steps = ["identity", "security", "compliance"];
    let stepIndex = 0;

    const interval = setInterval(() => {
      if (stepIndex < steps.length) {
        setCurrentStep(stepIndex);
        setCompletedSteps((prev) => [...prev, steps[stepIndex]]);
        stepIndex++;
      } else {
        clearInterval(interval);
        setVerificationComplete(true);
      }
    }, 1800); // Each step takes 1.8 seconds

    return () => clearInterval(interval);
  }, [state.user, state.underwritingPacket, router]);

  const handleContinue = () => {
    router.push("/dashboard");
  };

  if (!state.user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-3xl px-6 py-16">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-primary-muted">
            <Shield className="h-8 w-8 text-primary" strokeWidth={2} />
          </div>
          <h1 className="mb-3 text-3xl font-bold text-gray-900">
            {verificationComplete ? "Verification Complete!" : "Verifying Your Identity"}
          </h1>
          <p className="text-lg text-gray-700">
            {verificationComplete
              ? "Your profile is verified and ready"
              : "Ensuring security and compliance"}
          </p>
        </div>

        {/* Verification Steps */}
        <div className="space-y-6">
          {verificationSteps.map((step, index) => {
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
                    <h3
                      className={`mb-1 font-semibold ${
                        isPending ? "text-gray-500" : "text-gray-900"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`text-sm ${
                        isPending ? "text-gray-400" : "text-gray-700"
                      }`}
                    >
                      {isCompleted
                        ? "Verified successfully"
                        : isCurrent
                        ? step.description
                        : "Pending..."}
                    </p>
                  </div>

                  {/* Status Badge */}
                  {isCompleted && (
                    <div className="rounded-full bg-green px-3 py-1 text-xs font-semibold text-white">
                      Verified
                    </div>
                  )}
                  {isCurrent && (
                    <div className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                      Checking
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Success Message */}
        {verificationComplete && (
          <div className="mt-8 rounded-lg border border-green bg-green-muted p-6">
            <div className="mb-4 flex items-center gap-2">
              <Check className="h-6 w-6 text-green" strokeWidth={2.5} />
              <h3 className="text-lg font-semibold text-green-dark">
                All Checks Passed!
              </h3>
            </div>
            <p className="mb-4 text-sm text-green-dark">
              Your identity has been verified and your financial profile is complete.
              You&apos;re now ready to see your loan capacity and get real offers from lenders.
            </p>
            <Button
              variant="primary"
              onClick={handleContinue}
              className="w-full"
            >
              Continue to Dashboard
            </Button>
          </div>
        )}

        {/* Progress Bar */}
        {!verificationComplete && (
          <div className="mt-8">
            <div className="mx-auto mb-3 h-2 w-full max-w-xs overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full bg-primary transition-all duration-500 ease-out"
                style={{
                  width: `${((completedSteps.length) / verificationSteps.length) * 100}%`,
                }}
              />
            </div>
            <p className="text-center text-sm text-gray-500">
              Verification in progress. Please wait...
            </p>
          </div>
        )}

        {/* Security Badges */}
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          <div className="text-center">
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
              <Lock className="h-5 w-5 text-gray-700" strokeWidth={2} />
            </div>
            <div className="text-sm font-medium text-gray-900">256-bit SSL</div>
            <div className="text-xs text-gray-500">Bank-level encryption</div>
          </div>
          <div className="text-center">
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
              <Shield className="h-5 w-5 text-gray-700" strokeWidth={2} />
            </div>
            <div className="text-sm font-medium text-gray-900">SOC 2 Certified</div>
            <div className="text-xs text-gray-500">Industry standard</div>
          </div>
          <div className="text-center">
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
              <FileCheck className="h-5 w-5 text-gray-700" strokeWidth={2} />
            </div>
            <div className="text-sm font-medium text-gray-900">FCRA Compliant</div>
            <div className="text-xs text-gray-500">Fair Credit Reporting</div>
          </div>
        </div>

        {/* Demo Notice */}
        <p className="mt-8 text-center text-xs text-gray-500">
          Demo Mode: This is a simulated verification process. In production, real KYC/AML checks
          would be performed.
        </p>
      </div>
    </div>
  );
}

