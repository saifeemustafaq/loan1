"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { User, Briefcase, TrendingDown, TrendingUp, ArrowLeft } from "lucide-react";
import { useApp } from "@/lib/context/AppContext";
import type { PersonaType, GoalType } from "@/lib/types";

const personas = [
  {
    id: "good_credit" as PersonaType,
    icon: User,
    name: "Sarah Johnson",
    title: "Good Credit User",
    description: "W-2 employee with stable income and excellent credit history",
    stats: {
      credit: 760,
      income: "$95K/year",
      assets: "$45K liquid",
      dti: "24%",
    },
  },
  {
    id: "self_employed" as PersonaType,
    icon: Briefcase,
    name: "Marcus Chen",
    title: "Self-Employed Professional",
    description: "Freelance consultant with multiple income streams and strong financials",
    stats: {
      credit: 715,
      income: "$125K/year",
      assets: "$68K liquid",
      dti: "28%",
    },
  },
  {
    id: "marginal_credit" as PersonaType,
    icon: TrendingDown,
    name: "Jamie Rodriguez",
    title: "Building Credit",
    description: "Working to improve credit with steady employment and growing savings",
    stats: {
      credit: 640,
      income: "$58K/year",
      assets: "$8.5K liquid",
      dti: "38%",
    },
  },
  {
    id: "high_net_worth" as PersonaType,
    icon: TrendingUp,
    name: "Dr. Priya Sharma",
    title: "High Net Worth",
    description: "Medical professional with substantial assets and multiple income sources",
    stats: {
      credit: 820,
      income: "$385K/year",
      assets: "$425K liquid",
      dti: "18%",
    },
  },
];

function OnboardingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { selectPersona } = useApp();
  const [selectedGoal, setSelectedGoal] = useState<GoalType>("buy_home");

  useEffect(() => {
    const goal = searchParams.get("goal") as GoalType;
    if (goal) {
      setSelectedGoal(goal);
    }
  }, [searchParams]);

  const handlePersonaSelect = (persona: PersonaType) => {
    selectPersona(persona, selectedGoal);
    router.push("/onboarding/consent");
  };

  const goalTitles: Record<GoalType, string> = {
    buy_home: "Buy a Home",
    refinance: "Refinance Mortgage",
    personal_loan: "Personal Loan",
    auto_loan: "Auto Loan",
    business_loan: "Business Financing",
    explore: "Explore Options",
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        {/* Back Button */}
        <button
          onClick={() => router.push("/")}
          className="btn-ghost mb-8 flex items-center gap-2 px-0"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to goals
        </button>

        {/* Header */}
        <div className="mb-12 text-center">
          <div className="badge badge-info mb-4">
            Goal: {goalTitles[selectedGoal]}
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Select a Profile to Continue
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-700">
            For this demo, choose a persona to simulate your financial profile.
            In production, we&apos;ll pull your real data from Credit Karma, TurboTax, and Mint.
          </p>
        </div>

        {/* Demo Notice */}
        <div className="notice notice-warning mx-auto mb-8 max-w-4xl">
          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold">Demo Mode</h3>
              <p className="mt-1 text-sm">
                This is a high-fidelity prototype. All data is mocked to demonstrate the platform&apos;s
                capabilities. No real authentication or API calls are made.
              </p>
            </div>
          </div>
        </div>

        {/* Persona Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {personas.map((persona) => {
            const Icon = persona.icon;
            return (
              <button
                key={persona.id}
                onClick={() => handlePersonaSelect(persona.id)}
                className="card card-hover group relative overflow-hidden text-left transition-all hover:border-primary"
              >
                {/* Content */}
                <div className="relative">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary-muted">
                        <Icon className="h-7 w-7 text-primary" strokeWidth={2} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">
                          {persona.name}
                        </h3>
                        <p className="text-sm font-medium text-gray-500">
                          {persona.title}
                        </p>
                      </div>
                    </div>

                    {/* Arrow */}
                    <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gray-100 transition-all group-hover:bg-primary">
                      <svg
                        className="h-5 w-5 text-gray-500 transition-colors group-hover:text-white"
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

                  <p className="mt-4 text-sm leading-6 text-gray-500">
                    {persona.description}
                  </p>

                  {/* Stats Grid */}
                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="rounded-md bg-gray-50 p-3">
                      <div className="text-xs font-medium text-gray-500">Credit Score</div>
                      <div className="mt-1 text-lg font-bold text-gray-900">
                        {persona.stats.credit}
                      </div>
                    </div>
                    <div className="rounded-md bg-gray-50 p-3">
                      <div className="text-xs font-medium text-gray-500">Annual Income</div>
                      <div className="mt-1 text-lg font-bold text-gray-900">
                        {persona.stats.income}
                      </div>
                    </div>
                    <div className="rounded-md bg-gray-50 p-3">
                      <div className="text-xs font-medium text-gray-500">Liquid Assets</div>
                      <div className="mt-1 text-lg font-bold text-gray-900">
                        {persona.stats.assets}
                      </div>
                    </div>
                    <div className="rounded-md bg-gray-50 p-3">
                      <div className="text-xs font-medium text-gray-500">Debt-to-Income</div>
                      <div className="mt-1 text-lg font-bold text-gray-900">
                        {persona.stats.dti}
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Info Footer */}
        <div className="mt-12 text-center text-sm text-gray-500">
          Each persona represents a realistic financial profile with complete credit, tax, and asset data.
        </div>
      </div>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading...</div>}>
      <OnboardingContent />
    </Suspense>
  );
}
