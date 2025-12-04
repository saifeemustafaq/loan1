"use client";

import { Home, RefreshCw, DollarSign, Car, Briefcase } from "lucide-react";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/context/AppContext";
import type { GoalType } from "@/lib/types";

const goals = [
  {
    id: "buy_home" as GoalType,
    icon: Home,
    title: "Buy a Home",
    description: "Get pre-approved for a mortgage with real rates from multiple lenders",
  },
  {
    id: "refinance" as GoalType,
    icon: RefreshCw,
    title: "Refinance Mortgage",
    description: "Lower your rate and monthly payment with instant refinance offers",
  },
  {
    id: "personal_loan" as GoalType,
    icon: DollarSign,
    title: "Personal Loan",
    description: "Compare personal loan offers based on your verified financial profile",
  },
  {
    id: "auto_loan" as GoalType,
    icon: Car,
    title: "Auto Loan",
    description: "Finance your next vehicle with competitive rates from trusted lenders",
  },
  {
    id: "business_loan" as GoalType,
    icon: Briefcase,
    title: "Business Financing",
    description: "Get funding for your business using verified income and cash flow data",
  },
];

export default function LandingPage() {
  const router = useRouter();
  const { state } = useApp();

  const handleGoalSelect = (goal: GoalType) => {
    router.push(`/onboarding?goal=${goal}`);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
        {/* Header */}
        <div className="text-center">
          <div className="mb-6 flex items-center justify-center gap-3">
            <img
              src="https://logo.clearbit.com/intuit.com"
              alt="Intuit"
              className="h-10 w-10 object-contain"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <span className="text-2xl font-semibold text-gray-900">Intuit</span>
          </div>

          <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Get Real Loan Offers
            <span className="mt-2 block text-primary">
              In Minutes, Not Weeks
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-700">
            Powered by your verified Intuit financial data. No document uploads. No waiting.
            Compare real interest rates from multiple lenders instantly.
          </p>

          {/* Value Props */}
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="rounded-lg border border-gray-200 bg-white p-6">
              <div className="text-3xl font-bold text-primary">1-2 Days</div>
              <div className="mt-2 text-sm text-gray-500">vs. 4-6 weeks traditional</div>
            </div>
            <div className="rounded-lg border border-gray-200 bg-white p-6">
              <div className="text-3xl font-bold text-primary">Real Rates</div>
              <div className="mt-2 text-sm text-gray-500">Not estimates or placeholders</div>
            </div>
            <div className="rounded-lg border border-gray-200 bg-white p-6">
              <div className="text-3xl font-bold text-primary">Zero Docs</div>
              <div className="mt-2 text-sm text-gray-500">Already verified by Intuit</div>
            </div>
          </div>
        </div>

        {/* Goals Section */}
        <div className="mt-20">
          <h2 className="mb-8 text-center text-2xl font-semibold text-gray-900">
            What would you like to do?
          </h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {goals.map((goal) => {
              const Icon = goal.icon;
              return (
                <button
                  key={goal.id}
                  onClick={() => handleGoalSelect(goal.id)}
                  className="card card-hover group relative overflow-hidden text-left transition-all hover:border-primary"
                >
                  {/* Content */}
                  <div className="relative">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary-muted">
                      <Icon className="h-6 w-6 text-primary" strokeWidth={2} />
                    </div>

                    <h3 className="mb-2 text-lg font-semibold text-gray-900">
                      {goal.title}
                    </h3>
                    <p className="text-sm leading-6 text-gray-500">
                      {goal.description}
                    </p>

                    {/* Arrow indicator */}
                    <div className="mt-4 flex items-center text-sm font-medium text-gray-500 transition-all group-hover:translate-x-1 group-hover:text-primary">
                      Get started
                      <svg
                        className="ml-2 h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* How It Works */}
        <div className="mt-24">
          <h2 className="mb-12 text-center text-2xl font-semibold text-gray-900">
            How It Works
          </h2>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-4">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-muted text-xl font-bold text-primary">
                1
              </div>
              <h3 className="mb-2 font-semibold text-gray-900">Choose Your Goal</h3>
              <p className="text-sm text-gray-500">
                Select what you want to finance
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-muted text-xl font-bold text-primary">
                2
              </div>
              <h3 className="mb-2 font-semibold text-gray-900">Connect Data</h3>
              <p className="text-sm text-gray-500">
                One-time consent to pull your verified financial profile
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-muted text-xl font-bold text-primary">
                3
              </div>
              <h3 className="mb-2 font-semibold text-gray-900">Get Real Offers</h3>
              <p className="text-sm text-gray-500">
                Compare actual rates from multiple lenders instantly
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-muted text-xl font-bold text-primary">
                4
              </div>
              <h3 className="mb-2 font-semibold text-gray-900">Choose & Close</h3>
              <p className="text-sm text-gray-500">
                Select your offer and close in days, not weeks
              </p>
            </div>
          </div>
        </div>

        {/* Trust Signals */}
        <div className="mt-20 rounded-lg border border-gray-200 bg-gray-50 p-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900">
            Powered by Your Trusted Financial Data
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-700">
            Your verified information from Credit Karma, TurboTax, and Mint creates a complete
            underwriting-ready profile that banks can trust.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 text-gray-900">
            <div className="text-center">
              <img
                src="https://logo.clearbit.com/creditkarma.com"
                alt="Credit Karma"
                className="mx-auto mb-3 h-12 w-12 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="text-lg font-semibold">Credit Karma</div>
              <div className="text-sm text-gray-500">Credit History</div>
            </div>
            <div className="text-2xl font-light text-gray-300">+</div>
            <div className="text-center">
              <img
                src="https://logo.clearbit.com/turbotax.intuit.com"
                alt="TurboTax"
                className="mx-auto mb-3 h-12 w-12 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="text-lg font-semibold">TurboTax</div>
              <div className="text-sm text-gray-500">Income & Tax Data</div>
            </div>
            <div className="text-2xl font-light text-gray-300">+</div>
            <div className="text-center">
              <img
                src="https://logo.clearbit.com/mint.intuit.com"
                alt="Mint"
                className="mx-auto mb-3 h-12 w-12 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="text-lg font-semibold">Mint</div>
              <div className="text-sm text-gray-500">Assets & Cash Flow</div>
            </div>
            <div className="text-2xl font-light text-gray-300">=</div>
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="text-lg font-semibold text-primary">Instant Approval</div>
              <div className="text-sm text-gray-500">Ready for Lenders</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <button
            onClick={() => handleGoalSelect("buy_home")}
            className="btn-primary btn-lg"
          >
            Get Started Now
          </button>
          <p className="mt-4 text-sm text-gray-500">
            No credit impact. No hidden fees. Takes less than 5 minutes.
          </p>
        </div>
      </div>
    </div>
  );
}
