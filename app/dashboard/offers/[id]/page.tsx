"use client";

import { useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { 
  CheckCircle, 
  ArrowLeft,
  Shield,
  Clock,
  DollarSign,
  FileText,
  Building2,
  CreditCard,
  AlertCircle
} from "lucide-react";
import { useApp } from "@/lib/context/AppContext";
import { PERSONAS } from "@/lib/data/personas";
import AppShell from "@/components/AppShell";
import { Button } from "@/components/Button";
import { Badge } from "@/components/UI";

export default function OfferDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const { state, setLoanStatus } = useApp();

  useEffect(() => {
    if (!state.user || !state.underwritingPacket || !state.selectedOffer) {
      router.push("/dashboard/offers");
    }
  }, [state.user, state.underwritingPacket, state.selectedOffer, router]);

  if (!state.user || !state.underwritingPacket || !state.selectedOffer) {
    return null;
  }

  const offer = state.selectedOffer;
  const persona = PERSONAS[state.user.persona];
  const packet = state.underwritingPacket;

  const handleApply = () => {
    setLoanStatus("underwriting");
    router.push("/dashboard/application-success");
  };

  const getApprovalBadge = () => {
    switch (offer.approvalProbability) {
      case "guaranteed":
        return <Badge variant="success">Guaranteed Approval</Badge>;
      case "high":
        return <Badge variant="info">High Probability</Badge>;
      case "moderate":
        return <Badge variant="warning">Moderate</Badge>;
      default:
        return <Badge variant="default">Low</Badge>;
    }
  };

  const totalLoanCost = offer.monthlyPayment * offer.loanTerm;
  const totalInterest = totalLoanCost - offer.loanAmount;

  return (
    <AppShell>
      <div className="p-6">
        {/* Back Button */}
        <button
          onClick={() => router.push("/dashboard/offers")}
          className="btn-ghost mb-6 flex items-center gap-2 px-0"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all offers
        </button>

        {/* Lender Header */}
        <div className="mb-6 card">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img
                src={offer.lenderLogo || ""}
                alt={offer.lenderName}
                className="h-16 w-16 rounded-lg object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div>
                <h1 className="mb-1 text-2xl font-bold text-gray-900">{offer.lenderName}</h1>
                <p className="text-sm text-gray-600">30-Year Fixed Rate Mortgage</p>
              </div>
            </div>
            {getApprovalBadge()}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Rate Card */}
            <div className="card">
              <h2 className="mb-4 text-lg font-semibold text-gray-900">Loan Terms</h2>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <div className="mb-2 text-sm text-gray-500">Interest Rate (APR)</div>
                  <div className="text-4xl font-bold text-primary">{offer.apr.toFixed(2)}%</div>
                </div>
                <div>
                  <div className="mb-2 text-sm text-gray-500">Monthly Payment</div>
                  <div className="text-4xl font-bold text-gray-900">
                    ${Math.round(offer.monthlyPayment).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>

            {/* Loan Breakdown */}
            <div className="card">
              <h2 className="mb-4 text-lg font-semibold text-gray-900">Loan Breakdown</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Principal Amount</span>
                  <span className="font-semibold text-gray-900">
                    ${(offer.loanAmount / 1000).toFixed(0)}K
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Loan Term</span>
                  <span className="font-semibold text-gray-900">30 years</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Interest Paid</span>
                  <span className="font-semibold text-gray-900">
                    ${(totalInterest / 1000).toFixed(0)}K
                  </span>
                </div>
                <div className="flex justify-between border-t border-gray-200 pt-3">
                  <span className="font-semibold text-gray-900">Total Loan Cost</span>
                  <span className="font-bold text-gray-900">
                    ${(totalLoanCost / 1000).toFixed(0)}K
                  </span>
                </div>
              </div>
            </div>

            {/* Closing Costs */}
            <div className="card">
              <h2 className="mb-4 text-lg font-semibold text-gray-900">Closing Costs</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Origination Fee</span>
                  <span className="font-semibold text-gray-900">
                    ${Math.round(offer.closingCosts * 0.4).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Appraisal & Inspection</span>
                  <span className="font-semibold text-gray-900">
                    ${Math.round(offer.closingCosts * 0.2).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Title & Escrow</span>
                  <span className="font-semibold text-gray-900">
                    ${Math.round(offer.closingCosts * 0.3).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Other Fees</span>
                  <span className="font-semibold text-gray-900">
                    ${Math.round(offer.closingCosts * 0.1).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between border-t border-gray-200 pt-3">
                  <span className="font-semibold text-gray-900">Total Closing Costs</span>
                  <span className="font-bold text-gray-900">
                    ${Math.round(offer.closingCosts).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Special Offers */}
            {offer.specialOffers && offer.specialOffers.length > 0 && (
              <div className="card bg-green-muted">
                <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
                  <CheckCircle className="h-5 w-5 text-green" strokeWidth={2} />
                  Special Offers
                </h2>
                <ul className="space-y-2">
                  {offer.specialOffers.map((special, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 flex-shrink-0 text-green" strokeWidth={2} />
                      {special}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Next Steps */}
            <div className="card">
              <h3 className="mb-4 font-semibold text-gray-900">Ready to Apply?</h3>
              <p className="mb-4 text-sm text-gray-700">
                Your verified profile is ready. Click below to submit your application to {offer.lenderName}.
              </p>
              <Button
                variant="primary"
                onClick={handleApply}
                className="w-full"
              >
                Submit Application
              </Button>
              <p className="mt-3 text-xs text-gray-500">
                Est. closing: {new Date(offer.estimatedClosingDate).toLocaleDateString()}
              </p>
            </div>

            {/* What's Included */}
            <div className="card">
              <h3 className="mb-4 font-semibold text-gray-900">What&apos;s Included</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 flex-shrink-0 text-primary" strokeWidth={2} />
                  <div>
                    <div className="text-sm font-medium text-gray-900">Pre-Verified Profile</div>
                    <div className="text-xs text-gray-500">No document uploads needed</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 flex-shrink-0 text-primary" strokeWidth={2} />
                  <div>
                    <div className="text-sm font-medium text-gray-900">Fast Processing</div>
                    <div className="text-xs text-gray-500">
                      {offer.processingSpeed === "fast" ? "10-15 days" : "20-30 days"} to close
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <DollarSign className="h-5 w-5 flex-shrink-0 text-primary" strokeWidth={2} />
                  <div>
                    <div className="text-sm font-medium text-gray-900">Rate Lock</div>
                    <div className="text-xs text-gray-500">60-day guarantee</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Your Profile Summary */}
            <div className="card">
              <h3 className="mb-4 font-semibold text-gray-900">Your Profile</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Credit Score</span>
                  <span className="font-semibold text-gray-900">{persona.credit.score}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">DTI Ratio</span>
                  <span className="font-semibold text-gray-900">
                    {packet.riskMetrics.debtToIncomeRatio}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Readiness Score</span>
                  <span className="font-semibold text-primary">
                    {packet.riskMetrics.readinessScore}/100
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

