"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { 
  CheckCircle, 
  TrendingUp, 
  ArrowRight,
  Loader2,
  ArrowUpDown,
  Shield,
  Clock,
  DollarSign,
  Star
} from "lucide-react";
import { useApp } from "@/lib/context/AppContext";
import { PERSONAS } from "@/lib/data/personas";
import { generateLenderOffers } from "@/lib/utils/lenderEngine";
import AppShell from "@/components/AppShell";
import { Button } from "@/components/Button";
import { Badge } from "@/components/UI";
import type { LenderOffer } from "@/lib/types";

type SortOption = "rate" | "payment" | "closing" | "speed";

export default function OffersPage() {
  const router = useRouter();
  const { state, setLenderOffers, selectOffer } = useApp();
  const [isMatching, setIsMatching] = useState(true);
  const [matchedLenders, setMatchedLenders] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>("rate");
  const [offers, setOffers] = useState<LenderOffer[]>([]);

  useEffect(() => {
    if (!state.user || !state.underwritingPacket) {
      router.push("/onboarding");
      return;
    }

    // Simulate lender matching animation
    const lenders = ["Chase Bank", "Wells Fargo", "Rocket Mortgage", "Bank of America"];
    let index = 0;

    const matchInterval = setInterval(() => {
      if (index < lenders.length) {
        setMatchedLenders((prev) => [...prev, lenders[index]]);
        index++;
      } else {
        clearInterval(matchInterval);
        
        // Generate offers after matching complete
        setTimeout(() => {
          const persona = PERSONAS[state.user!.persona];
          const packet = state.underwritingPacket!;
          
          // Calculate loan amount
          let loanAmount = 400000; // Default
          if (state.selectedProperty) {
            const downPayment = Math.min(
              state.selectedProperty.price * 0.2,
              persona.assets.totalLiquidAssets * 0.7
            );
            loanAmount = state.selectedProperty.price - downPayment;
          }

          const generatedOffers = generateLenderOffers(
            loanAmount,
            packet.riskMetrics.readinessScore,
            persona.credit.score,
            packet.riskMetrics.debtToIncomeRatio,
            state.selectedProperty?.price
          );

          setOffers(generatedOffers);
          setLenderOffers(generatedOffers);
          setIsMatching(false);
        }, 1000);
      }
    }, 800);

    return () => clearInterval(matchInterval);
  }, [state.user, state.underwritingPacket, state.selectedProperty, router, setLenderOffers]);

  const sortedOffers = [...offers].sort((a, b) => {
    switch (sortBy) {
      case "rate":
        return a.apr - b.apr;
      case "payment":
        return a.monthlyPayment - b.monthlyPayment;
      case "closing":
        return a.closingCosts - b.closingCosts;
      case "speed":
        const speedOrder = { fast: 0, average: 1, slow: 2 };
        return speedOrder[a.processingSpeed] - speedOrder[b.processingSpeed];
      default:
        return 0;
    }
  });

  const handleSelectOffer = (offer: LenderOffer) => {
    selectOffer(offer);
    router.push(`/dashboard/offers/${offer.id}`);
  };

  if (!state.user || !state.underwritingPacket) {
    return null;
  }

  const getApprovalBadge = (probability: LenderOffer['approvalProbability']) => {
    switch (probability) {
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

  // Matching Animation
  if (isMatching) {
    return (
      <AppShell>
        <div className="flex min-h-full items-center justify-center p-6">
          <div className="w-full max-w-2xl text-center">
            <div className="mb-8">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary-muted">
                <Loader2 className="h-10 w-10 animate-spin text-primary" strokeWidth={2} />
              </div>
              <h2 className="mb-2 text-2xl font-bold text-gray-900">
                Finding Your Best Loan Offers
              </h2>
              <p className="text-gray-700">
                Sending your verified underwriting profile to partner lenders...
              </p>
            </div>

            <div className="space-y-4">
              {["Chase Bank", "Wells Fargo", "Rocket Mortgage", "Bank of America"].map((lender, index) => {
                const isMatched = matchedLenders.includes(lender);
                const isCurrent = matchedLenders.length === index;

                return (
                  <div
                    key={lender}
                    className={`card transition-all ${
                      isMatched
                        ? "border-green bg-green-muted"
                        : isCurrent
                        ? "border-primary bg-primary-muted"
                        : "border-gray-200 bg-white opacity-50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        {isMatched ? (
                          <CheckCircle className="h-6 w-6 text-green" strokeWidth={2.5} />
                        ) : isCurrent ? (
                          <Loader2 className="h-6 w-6 animate-spin text-primary" strokeWidth={2} />
                        ) : (
                          <div className="h-6 w-6 rounded-full border-2 border-gray-300" />
                        )}
                        <span className="font-semibold text-gray-900">{lender}</span>
                      </div>
                      {isMatched && (
                        <span className="text-sm font-medium text-green">Matched</span>
                      )}
                      {isCurrent && (
                        <span className="text-sm font-medium text-primary">Connecting...</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-6 text-sm text-gray-500">
              This typically takes 30-60 seconds. We&apos;re comparing rates from top lenders.
            </p>
          </div>
        </div>
      </AppShell>
    );
  }

  // Offers Display
  return (
    <AppShell>
      <div className="p-6">
        {/* Header */}
        <div className="mb-6">
          <div className="mb-4 flex items-center gap-2">
            <CheckCircle className="h-6 w-6 text-green" strokeWidth={2} />
            <span className="text-sm font-medium text-green">
              {offers.length} Offers Matched
            </span>
          </div>
          <h2 className="mb-2 text-2xl font-bold text-gray-900">Your Loan Offers</h2>
          <p className="text-gray-700">
            Compare real rates from top lenders based on your verified financial profile.
          </p>
        </div>

        {/* Sort Options */}
        <div className="mb-6 flex items-center gap-4 rounded-lg border border-gray-200 bg-white p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
            <ArrowUpDown className="h-4 w-4" />
            Sort by:
          </div>
          <div className="flex gap-2">
            {[
              { value: "rate" as SortOption, label: "Best Rate" },
              { value: "payment" as SortOption, label: "Lowest Payment" },
              { value: "closing" as SortOption, label: "Closing Costs" },
              { value: "speed" as SortOption, label: "Fastest Closing" },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => setSortBy(option.value)}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  sortBy === option.value
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Offers Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {sortedOffers.map((offer, index) => (
            <div
              key={offer.id}
              className={`card card-hover ${
                index === 0 ? "border-primary ring-2 ring-primary ring-opacity-20" : ""
              }`}
            >
              {index === 0 && (
                <div className="mb-4 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                  <Star className="h-3 w-3" fill="currentColor" />
                  Best Offer
                </div>
              )}

              {/* Lender Header */}
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={offer.lenderLogo || ""}
                    alt={offer.lenderName}
                    className="h-10 w-10 rounded-md object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900">{offer.lenderName}</h3>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      {offer.lenderRating} rating
                    </div>
                  </div>
                </div>
                {getApprovalBadge(offer.approvalProbability)}
              </div>

              {/* APR */}
              <div className="mb-4">
                <div className="mb-1 text-sm text-gray-500">Interest Rate (APR)</div>
                <div className="text-3xl font-bold text-primary">{offer.apr.toFixed(2)}%</div>
              </div>

              {/* Key Details */}
              <div className="mb-4 space-y-2 rounded-lg bg-gray-50 p-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Monthly Payment</span>
                  <span className="font-semibold text-gray-900">
                    ${Math.round(offer.monthlyPayment).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Loan Amount</span>
                  <span className="font-semibold text-gray-900">
                    ${(offer.loanAmount / 1000).toFixed(0)}K
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Closing Costs</span>
                  <span className="font-semibold text-gray-900">
                    ${Math.round(offer.closingCosts).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Est. Closing Date</span>
                  <span className="font-semibold text-gray-900">
                    {new Date(offer.estimatedClosingDate).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {/* Special Offers */}
              {offer.specialOffers && offer.specialOffers.length > 0 && (
                <div className="mb-4 space-y-1">
                  {offer.specialOffers.map((special, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-green">
                      <CheckCircle className="h-3 w-3" strokeWidth={2} />
                      {special}
                    </div>
                  ))}
                </div>
              )}

              {/* Processing Speed */}
              <div className="mb-4 flex items-center gap-2">
                <Clock className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600">
                  Processing: {offer.processingSpeed === "fast" ? "Fast" : "Standard"}
                </span>
              </div>

              {/* CTA */}
              <Button
                variant="primary"
                onClick={() => handleSelectOffer(offer)}
                icon={ArrowRight}
                iconPosition="right"
                className="w-full"
              >
                View Details & Apply
              </Button>
            </div>
          ))}
        </div>

        {/* Trust Footer */}
        <div className="mt-8 rounded-lg border border-gray-200 bg-white p-6">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex items-start gap-3">
              <Shield className="h-5 w-5 flex-shrink-0 text-primary" strokeWidth={2} />
              <div>
                <div className="mb-1 font-semibold text-gray-900">Verified Profile</div>
                <div className="text-sm text-gray-600">
                  These rates are based on your actual verified financial data
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <DollarSign className="h-5 w-5 flex-shrink-0 text-primary" strokeWidth={2} />
              <div>
                <div className="mb-1 font-semibold text-gray-900">No Hidden Fees</div>
                <div className="text-sm text-gray-600">
                  All costs disclosed upfront. No surprises.
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <TrendingUp className="h-5 w-5 flex-shrink-0 text-primary" strokeWidth={2} />
              <div>
                <div className="mb-1 font-semibold text-gray-900">Rate Lock Available</div>
                <div className="text-sm text-gray-600">
                  Lock in your rate for 60 days after selection
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

