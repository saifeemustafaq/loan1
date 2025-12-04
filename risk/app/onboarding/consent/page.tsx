"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, CreditCard, FileText, Building2, Check, ArrowRight } from "lucide-react";
import { useApp } from "@/lib/context/AppContext";
import { Button } from "@/components/Button";
import { Badge } from "@/components/UI";

const permissions = [
  {
    icon: CreditCard,
    title: "Credit History",
    source: "Credit Karma",
    description: "Your credit score, payment history, account balances, and credit utilization",
    items: [
      "Credit score and history",
      "Open accounts and balances",
      "Payment history",
      "Credit utilization rate",
    ],
  },
  {
    icon: FileText,
    title: "Income & Tax Data",
    source: "TurboTax",
    description: "Your verified income, tax returns, and employment information",
    items: [
      "Tax returns (last 2 years)",
      "W-2 and 1099 forms",
      "Employer information",
      "Adjusted gross income",
    ],
  },
  {
    icon: Building2,
    title: "Assets & Cash Flow",
    source: "Mint",
    description: "Your bank accounts, assets, and spending patterns to verify cash reserves",
    items: [
      "Bank account balances",
      "Investment accounts",
      "Monthly cash flow",
      "Spending patterns",
    ],
  },
];

export default function ConsentPage() {
  const router = useRouter();
  const { state, giveConsent } = useApp();
  const [accepted, setAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!state.user) {
      router.push("/onboarding");
    }
  }, [state.user, router]);

  const handleAccept = async () => {
    setIsSubmitting(true);
    giveConsent();
    
    // Simulate a brief processing delay
    setTimeout(() => {
      router.push("/onboarding/data-sync");
    }, 500);
  };

  if (!state.user) {
    return null;
  }

  const goalTitles: Record<string, string> = {
    buy_home: "Buy a Home",
    refinance: "Refinance Mortgage",
    personal_loan: "Personal Loan",
    auto_loan: "Auto Loan",
    business_loan: "Business Financing",
    explore: "Explore Options",
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-primary-muted">
            <Shield className="h-8 w-8 text-primary" strokeWidth={2} />
          </div>
          <h1 className="mb-2 text-3xl font-bold text-gray-900">
            Connect Your Financial Data
          </h1>
          <p className="text-lg text-gray-700">
            To provide you with real loan offers for{" "}
            <span className="font-semibold text-primary">
              {goalTitles[state.user.goal] || "your goal"}
            </span>
            , we need access to your verified financial information.
          </p>
        </div>

        {/* Value Exchange Notice */}
        <div className="mb-8 rounded-lg border border-primary bg-primary-muted p-6">
          <h3 className="mb-2 flex items-center gap-2 font-semibold text-primary-dark">
            <Check className="h-5 w-5" />
            Why we need this information
          </h3>
          <p className="text-sm text-primary-dark">
            This data creates your universal underwriting profile, which lets banks give you{" "}
            <strong>real interest rates instantly</strong> instead of estimates. You&apos;ll save weeks
            of paperwork and get approved faster.
          </p>
        </div>

        {/* Permissions List */}
        <div className="mb-8 space-y-6">
          <h2 className="text-xl font-semibold text-gray-900">
            We&apos;ll access the following from your Intuit accounts:
          </h2>

          {permissions.map((permission, index) => {
            const Icon = permission.icon;
            return (
              <div
                key={index}
                className="card"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary-muted">
                    <Icon className="h-6 w-6 text-primary" strokeWidth={2} />
                  </div>
                  <div className="flex-1">
                    <div className="mb-1 flex items-center gap-3">
                      <h3 className="font-semibold text-gray-900">{permission.title}</h3>
                      <Badge variant="info">{permission.source}</Badge>
                    </div>
                    <p className="mb-3 text-sm text-gray-700">{permission.description}</p>
                    <ul className="space-y-1">
                      {permission.items.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-500">
                          <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Security & Privacy */}
        <div className="mb-8 rounded-lg bg-gray-50 p-6">
          <h3 className="mb-3 font-semibold text-gray-900">Your data is secure</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex gap-3">
              <Check className="h-5 w-5 flex-shrink-0 text-primary" strokeWidth={2} />
              <div>
                <div className="font-medium text-gray-900">Bank-level encryption</div>
                <div className="text-sm text-gray-500">256-bit SSL encryption</div>
              </div>
            </div>
            <div className="flex gap-3">
              <Check className="h-5 w-5 flex-shrink-0 text-primary" strokeWidth={2} />
              <div>
                <div className="font-medium text-gray-900">Read-only access</div>
                <div className="text-sm text-gray-500">We cannot move money</div>
              </div>
            </div>
            <div className="flex gap-3">
              <Check className="h-5 w-5 flex-shrink-0 text-primary" strokeWidth={2} />
              <div>
                <div className="font-medium text-gray-900">Revoke anytime</div>
                <div className="text-sm text-gray-500">Full control over access</div>
              </div>
            </div>
            <div className="flex gap-3">
              <Check className="h-5 w-5 flex-shrink-0 text-primary" strokeWidth={2} />
              <div>
                <div className="font-medium text-gray-900">Never sold</div>
                <div className="text-sm text-gray-500">Your data stays private</div>
              </div>
            </div>
          </div>
        </div>

        {/* Consent Checkbox */}
        <div className="mb-6">
          <label className="checkbox-label cursor-pointer">
            <input
              type="checkbox"
              className="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
            />
            <span className="text-sm text-gray-700">
              I authorize Intuit to access my financial data from Credit Karma, TurboTax, and Mint
              to create my underwriting profile and share it with lenders I choose.{" "}
              <a href="#" className="text-primary hover:underline">
                Terms & Conditions
              </a>
            </span>
          </label>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <Button
            variant="secondary"
            onClick={() => router.back()}
            className="flex-1"
          >
            Go Back
          </Button>
          <Button
            variant="primary"
            onClick={handleAccept}
            disabled={!accepted || isSubmitting}
            icon={ArrowRight}
            iconPosition="right"
            className="flex-1"
          >
            {isSubmitting ? "Processing..." : "Continue"}
          </Button>
        </div>

        {/* Fine Print */}
        <p className="mt-6 text-center text-xs text-gray-500">
          This is a demo. No real data connections are made. All data is simulated for
          demonstration purposes.
        </p>
      </div>
    </div>
  );
}

