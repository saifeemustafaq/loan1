"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  PartyPopper,
  Home,
  FileText,
  Shield,
  TrendingUp,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import { useApp } from "@/lib/context/AppContext";
import { PERSONAS } from "@/lib/data/personas";
import AppShell from "@/components/AppShell";
import { Button } from "@/components/Button";

export default function ClosingCelebrationPage() {
  const router = useRouter();
  const { state } = useApp();

  useEffect(() => {
    if (!state.user || !state.selectedOffer) {
      router.push("/dashboard");
    }
  }, [state.user, state.selectedOffer, router]);

  if (!state.user || !state.selectedOffer) {
    return null;
  }

  const offer = state.selectedOffer;
  const persona = PERSONAS[state.user.persona];

  return (
    <AppShell>
      <div className="flex min-h-full items-center justify-center p-6">
        <div className="w-full max-w-3xl">
          {/* Celebration Animation */}
          <div className="mb-8 text-center">
            <div className="mb-6 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 animate-ping rounded-full bg-green opacity-20" />
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-green to-green-light shadow-lg">
                  <PartyPopper className="h-14 w-14 text-white" strokeWidth={2} />
                </div>
              </div>
            </div>

            <h1 className="mb-3 text-4xl font-bold text-gray-900">
              🎉 Congratulations!
            </h1>
            <h2 className="mb-4 text-2xl font-semibold text-primary">
              Your Loan Has Been Funded
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-700">
              Welcome to your new home! Your loan with {offer.lenderName} is complete and funds
              have been disbursed.
            </p>
          </div>

          {/* Journey Summary */}
          <div className="card mb-6">
            <h3 className="mb-6 text-center text-xl font-semibold text-gray-900">
              Your Journey: From Application to Closing
            </h3>
            
            <div className="mb-6 grid gap-4 md:grid-cols-4">
              <div className="text-center">
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-green-muted">
                  <FileText className="h-6 w-6 text-green" strokeWidth={2} />
                </div>
                <div className="text-sm font-medium text-gray-900">Application</div>
                <div className="text-xs text-gray-500">Day 1</div>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-green-muted">
                  <Shield className="h-6 w-6 text-green" strokeWidth={2} />
                </div>
                <div className="text-sm font-medium text-gray-900">Underwriting</div>
                <div className="text-xs text-gray-500">Days 2-3</div>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-green-muted">
                  <CheckCircle className="h-6 w-6 text-green" strokeWidth={2} />
                </div>
                <div className="text-sm font-medium text-gray-900">Approved</div>
                <div className="text-xs text-gray-500">Day 5</div>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-green-muted">
                  <Home className="h-6 w-6 text-green" strokeWidth={2} />
                </div>
                <div className="text-sm font-medium text-gray-900">Funded</div>
                <div className="text-xs text-gray-500">Day 14</div>
              </div>
            </div>

            <div className="rounded-lg bg-green-muted p-4 text-center">
              <div className="mb-1 text-sm font-medium text-green-dark">
                Traditional Process: 4-6 weeks
              </div>
              <div className="text-2xl font-bold text-green">
                Your Process: 14 days ⚡
              </div>
            </div>
          </div>

          {/* Loan Details */}
          <div className="card mb-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">Final Loan Details</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-1 text-sm text-gray-500">Lender</div>
                <div className="text-lg font-semibold text-gray-900">{offer.lenderName}</div>
              </div>
              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-1 text-sm text-gray-500">Loan Amount</div>
                <div className="text-lg font-semibold text-gray-900">
                  ${(offer.loanAmount / 1000).toFixed(0)}K
                </div>
              </div>
              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-1 text-sm text-gray-500">Interest Rate</div>
                <div className="text-lg font-semibold text-primary">{offer.apr.toFixed(2)}%</div>
              </div>
              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-1 text-sm text-gray-500">Monthly Payment</div>
                <div className="text-lg font-semibold text-gray-900">
                  ${Math.round(offer.monthlyPayment).toLocaleString()}
                </div>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="card mb-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">What&apos;s Next?</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 rounded-lg bg-gray-50 p-4">
                <Home className="h-5 w-5 flex-shrink-0 text-primary" strokeWidth={2} />
                <div>
                  <div className="mb-1 font-medium text-gray-900">Move into your new home</div>
                  <div className="text-sm text-gray-600">
                    Coordinate with your real estate agent and start planning your move
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-lg bg-gray-50 p-4">
                <Shield className="h-5 w-5 flex-shrink-0 text-primary" strokeWidth={2} />
                <div>
                  <div className="mb-1 font-medium text-gray-900">Set up home insurance</div>
                  <div className="text-sm text-gray-600">
                    We can help you find competitive home insurance quotes
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-lg bg-gray-50 p-4">
                <TrendingUp className="h-5 w-5 flex-shrink-0 text-primary" strokeWidth={2} />
                <div>
                  <div className="mb-1 font-medium text-gray-900">Monitor your equity</div>
                  <div className="text-sm text-gray-600">
                    We&apos;ll track market rates and alert you to refinance opportunities
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Cross-Sell Opportunities */}
          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <div className="card text-center hover:shadow-md transition-shadow cursor-pointer">
              <Shield className="mx-auto mb-3 h-10 w-10 text-primary" strokeWidth={2} />
              <h4 className="mb-2 font-semibold text-gray-900">Home Insurance</h4>
              <p className="mb-3 text-sm text-gray-600">
                Protect your investment with competitive rates
              </p>
              <Button variant="secondary" size="sm" className="w-full">
                Get Quotes
              </Button>
            </div>

            <div className="card text-center hover:shadow-md transition-shadow cursor-pointer">
              <TrendingUp className="mx-auto mb-3 h-10 w-10 text-primary" strokeWidth={2} />
              <h4 className="mb-2 font-semibold text-gray-900">Refi Alerts</h4>
              <p className="mb-3 text-sm text-gray-600">
                Get notified when rates drop below {(offer.apr - 0.5).toFixed(2)}%
              </p>
              <Button variant="secondary" size="sm" className="w-full">
                Enable Alerts
              </Button>
            </div>

            <div className="card text-center hover:shadow-md transition-shadow cursor-pointer">
              <Home className="mx-auto mb-3 h-10 w-10 text-primary" strokeWidth={2} />
              <h4 className="mb-2 font-semibold text-gray-900">Moving Services</h4>
              <p className="mb-3 text-sm text-gray-600">
                Connect with trusted movers and utilities
              </p>
              <Button variant="secondary" size="sm" className="w-full">
                Explore
              </Button>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Button
              variant="primary"
              size="lg"
              onClick={() => router.push("/dashboard")}
              icon={ArrowRight}
              iconPosition="right"
              className="mb-3"
            >
              Return to Dashboard
            </Button>
            <p className="text-sm text-gray-500">
              Thank you for choosing Intuit for your loan needs!
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

