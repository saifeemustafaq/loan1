"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  CheckCircle, 
  Clock,
  FileCheck,
  Shield,
  Home,
  Loader2,
  ArrowRight
} from "lucide-react";
import { useApp } from "@/lib/context/AppContext";
import AppShell from "@/components/AppShell";
import { Button } from "@/components/Button";

type LoanStage = "application" | "underwriting" | "approved" | "funded";

interface Stage {
  id: LoanStage;
  icon: typeof FileCheck;
  title: string;
  description: string;
  estimatedDays: number;
}

const stages: Stage[] = [
  {
    id: "application",
    icon: FileCheck,
    title: "Application Submitted",
    description: "Your verified profile has been sent to the lender",
    estimatedDays: 0,
  },
  {
    id: "underwriting",
    icon: Shield,
    title: "Underwriting Review",
    description: "Lender is reviewing your complete financial profile",
    estimatedDays: 2,
  },
  {
    id: "approved",
    icon: CheckCircle,
    title: "Loan Approved",
    description: "Congratulations! Your loan has been approved with locked rate",
    estimatedDays: 5,
  },
  {
    id: "funded",
    icon: Home,
    title: "Loan Funded",
    description: "Funds have been disbursed. Welcome to your new home!",
    estimatedDays: 14,
  },
];

export default function LoanTrackerPage() {
  const router = useRouter();
  const { state, setLoanStatus } = useApp();
  const [currentStage, setCurrentStage] = useState<LoanStage>("application");
  const [completedStages, setCompletedStages] = useState<LoanStage[]>(["application"]);

  useEffect(() => {
    if (!state.user || !state.selectedOffer) {
      router.push("/dashboard/offers");
    }
  }, [state.user, state.selectedOffer, router]);

  if (!state.user || !state.selectedOffer) {
    return null;
  }

  const offer = state.selectedOffer;
  const currentStageIndex = stages.findIndex(s => s.id === currentStage);

  const handleAdvanceStage = () => {
    const nextIndex = currentStageIndex + 1;
    if (nextIndex < stages.length) {
      const nextStage = stages[nextIndex];
      setCurrentStage(nextStage.id);
      setCompletedStages([...completedStages, nextStage.id]);
      setLoanStatus(nextStage.id === "funded" ? "funded" : nextStage.id as any);
      
      // If we reached funded, redirect to celebration
      if (nextStage.id === "funded") {
        setTimeout(() => {
          router.push("/dashboard/closing-celebration");
        }, 1500);
      }
    }
  };

  const getStageStatus = (stageId: LoanStage): "completed" | "current" | "pending" => {
    if (completedStages.includes(stageId)) {
      return stageId === currentStage ? "current" : "completed";
    }
    return "pending";
  };

  const getEstimatedDate = (daysFromNow: number) => {
    const date = new Date();
    date.setDate(date.getDate() + daysFromNow);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <AppShell>
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-2 flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" strokeWidth={2} />
            <span className="text-sm font-medium text-primary">In Progress</span>
          </div>
          <h1 className="mb-2 text-3xl font-bold text-gray-900">Loan Application Tracker</h1>
          <p className="text-lg text-gray-700">
            Your loan with <span className="font-semibold">{offer.lenderName}</span> is being processed
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Timeline */}
          <div className="lg:col-span-2">
            <div className="card">
              <h2 className="mb-6 text-xl font-semibold text-gray-900">Loan Progress</h2>
              
              <div className="space-y-6">
                {stages.map((stage, index) => {
                  const Icon = stage.icon;
                  const status = getStageStatus(stage.id);
                  const isCompleted = status === "completed";
                  const isCurrent = status === "current";
                  const isPending = status === "pending";

                  return (
                    <div key={stage.id} className="relative">
                      {/* Vertical Line */}
                      {index < stages.length - 1 && (
                        <div
                          className={`absolute left-6 top-14 h-12 w-0.5 ${
                            isCompleted ? "bg-green" : "bg-gray-200"
                          }`}
                        />
                      )}

                      {/* Stage Card */}
                      <div
                        className={`relative flex gap-4 rounded-lg border p-4 transition-all ${
                          isCompleted
                            ? "border-green bg-green-muted"
                            : isCurrent
                            ? "border-primary bg-primary-muted ring-2 ring-primary ring-opacity-20"
                            : "border-gray-200 bg-white"
                        }`}
                      >
                        {/* Icon */}
                        <div
                          className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full ${
                            isCompleted
                              ? "bg-green"
                              : isCurrent
                              ? "bg-primary"
                              : "bg-gray-100"
                          }`}
                        >
                          {isCompleted && stage.id !== currentStage ? (
                            <CheckCircle className="h-6 w-6 text-white" strokeWidth={2.5} />
                          ) : isCurrent ? (
                            <Loader2 className="h-6 w-6 animate-spin text-white" strokeWidth={2} />
                          ) : (
                            <Icon
                              className={`h-6 w-6 ${isPending ? "text-gray-400" : "text-white"}`}
                              strokeWidth={2}
                            />
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                          <div className="mb-1 flex items-center justify-between">
                            <h3
                              className={`text-lg font-semibold ${
                                isPending ? "text-gray-500" : "text-gray-900"
                              }`}
                            >
                              {stage.title}
                            </h3>
                            {isCompleted && stage.id !== currentStage && (
                              <span className="rounded-full bg-green px-2 py-1 text-xs font-semibold text-white">
                                Complete
                              </span>
                            )}
                            {isCurrent && (
                              <span className="rounded-full bg-primary px-2 py-1 text-xs font-semibold text-white">
                                In Progress
                              </span>
                            )}
                          </div>
                          <p
                            className={`mb-2 text-sm ${
                              isPending ? "text-gray-400" : "text-gray-700"
                            }`}
                          >
                            {stage.description}
                          </p>
                          <p className="text-xs text-gray-500">
                            {isCompleted && stage.id !== currentStage
                              ? "✓ Completed"
                              : isCurrent
                              ? "Expected completion: " + getEstimatedDate(stage.estimatedDays)
                              : "Estimated: " + getEstimatedDate(stage.estimatedDays)}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Demo Advance Button */}
              {currentStage !== "funded" && (
                <div className="mt-6 rounded-lg border border-yellow bg-yellow-muted p-4">
                  <div className="mb-2 font-medium text-yellow-dark">Demo Mode</div>
                  <p className="mb-3 text-sm text-yellow-dark">
                    In the real app, stages advance automatically. Click below to simulate progression.
                  </p>
                  <Button
                    variant="primary"
                    onClick={handleAdvanceStage}
                    icon={ArrowRight}
                    iconPosition="right"
                    size="sm"
                  >
                    Advance to Next Stage
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Loan Summary */}
            <div className="card">
              <h3 className="mb-4 font-semibold text-gray-900">Loan Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Lender</span>
                  <span className="font-semibold text-gray-900">{offer.lenderName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Loan Amount</span>
                  <span className="font-semibold text-gray-900">
                    ${(offer.loanAmount / 1000).toFixed(0)}K
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Interest Rate</span>
                  <span className="font-semibold text-primary">{offer.apr.toFixed(2)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Monthly Payment</span>
                  <span className="font-semibold text-gray-900">
                    ${Math.round(offer.monthlyPayment).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between border-t border-gray-200 pt-3">
                  <span className="text-gray-600">Est. Closing</span>
                  <span className="font-semibold text-gray-900">
                    {new Date(offer.estimatedClosingDate).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Next Steps */}
            <div className="card">
              <h3 className="mb-4 font-semibold text-gray-900">What You Need to Do</h3>
              <div className="space-y-3">
                {currentStage === "application" && (
                  <div className="rounded-lg bg-primary-muted p-3 text-sm text-primary-dark">
                    <div className="mb-1 font-medium">Nothing right now!</div>
                    <div className="text-xs">
                      Your verified profile has everything the lender needs. We&apos;ll notify you when
                      underwriting is complete.
                    </div>
                  </div>
                )}
                {currentStage === "underwriting" && (
                  <div className="rounded-lg bg-primary-muted p-3 text-sm text-primary-dark">
                    <div className="mb-1 font-medium">Stay available</div>
                    <div className="text-xs">
                      The lender may contact you if additional information is needed. Check your
                      email regularly.
                    </div>
                  </div>
                )}
                {currentStage === "approved" && (
                  <div className="rounded-lg bg-green-muted p-3 text-sm text-green-dark">
                    <div className="mb-1 font-medium">Review & sign documents</div>
                    <div className="text-xs">
                      Your loan documents are ready. Schedule your closing appointment with the
                      title company.
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Contact Support */}
            <div className="card">
              <h3 className="mb-3 font-semibold text-gray-900">Need Help?</h3>
              <p className="mb-4 text-sm text-gray-600">
                Questions about your loan? Our team is here to help.
              </p>
              <Button variant="secondary" className="w-full" size="sm">
                Contact Support
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

