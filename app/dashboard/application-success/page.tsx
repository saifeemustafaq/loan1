"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle, Home, FileText, Clock, ArrowRight } from "lucide-react";
import { useApp } from "@/lib/context/AppContext";
import AppShell from "@/components/AppShell";
import { Button } from "@/components/Button";

export default function ApplicationSuccessPage() {
  const router = useRouter();
  const { state } = useApp();

  useEffect(() => {
    if (!state.user || !state.selectedOffer) {
      router.push("/dashboard/offers");
    }
  }, [state.user, state.selectedOffer, router]);

  if (!state.user || !state.selectedOffer) {
    return null;
  }

  const offer = state.selectedOffer;

  return (
    <AppShell>
      <div className="flex min-h-full items-center justify-center p-6">
        <div className="w-full max-w-2xl text-center">
          {/* Success Icon */}
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-muted">
            <CheckCircle className="h-12 w-12 text-green" strokeWidth={2.5} />
          </div>

          {/* Success Message */}
          <h1 className="mb-3 text-3xl font-bold text-gray-900">
            Application Submitted Successfully!
          </h1>
          <p className="mb-8 text-lg text-gray-700">
            Your verified underwriting profile has been sent to{" "}
            <span className="font-semibold text-primary">{offer.lenderName}</span>.
          </p>

          {/* What Happens Next */}
          <div className="card mb-6 text-left">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">What Happens Next</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary-muted text-sm font-bold text-primary">
                  1
                </div>
                <div>
                  <div className="mb-1 font-medium text-gray-900">Underwriter Review</div>
                  <div className="text-sm text-gray-600">
                    {offer.lenderName} will review your complete profile. This typically takes
                    24-48 hours.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary-muted text-sm font-bold text-primary">
                  2
                </div>
                <div>
                  <div className="mb-1 font-medium text-gray-900">Formal Approval</div>
                  <div className="text-sm text-gray-600">
                    You&apos;ll receive a formal approval letter with your locked rate and final terms.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary-muted text-sm font-bold text-primary">
                  3
                </div>
                <div>
                  <div className="mb-1 font-medium text-gray-900">Closing Process</div>
                  <div className="text-sm text-gray-600">
                    Schedule your closing and receive your loan documents. Est. closing date:{" "}
                    <span className="font-medium">
                      {new Date(offer.estimatedClosingDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Info */}
          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <div className="mb-2 text-sm text-gray-500">Your Rate (APR)</div>
              <div className="text-2xl font-bold text-primary">{offer.apr.toFixed(2)}%</div>
            </div>
            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <div className="mb-2 text-sm text-gray-500">Monthly Payment</div>
              <div className="text-2xl font-bold text-gray-900">
                ${Math.round(offer.monthlyPayment).toLocaleString()}
              </div>
            </div>
            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <div className="mb-2 text-sm text-gray-500">Rate Lock</div>
              <div className="text-2xl font-bold text-green">60 Days</div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <Button
              variant="primary"
              onClick={() => router.push("/dashboard")}
              icon={Home}
              className="w-full"
            >
              Return to Dashboard
            </Button>
            <Button
              variant="secondary"
              onClick={() => router.push("/dashboard/offers")}
              className="w-full"
            >
              View Other Offers
            </Button>
          </div>

          {/* Demo Notice */}
          <p className="mt-6 text-xs text-gray-500">
            Demo Mode: This is a simulated application. No real loan application has been submitted.
          </p>
        </div>
      </div>
    </AppShell>
  );
}

