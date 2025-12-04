"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  TrendingUp, 
  CreditCard, 
  DollarSign, 
  Building2,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Home
} from "lucide-react";
import { useApp } from "@/lib/context/AppContext";
import { PERSONAS } from "@/lib/data/personas";
import { Button } from "@/components/Button";
import AppShell from "@/components/AppShell";
import { Badge } from "@/components/UI";

export default function DashboardPage() {
  const router = useRouter();
  const { state } = useApp();

  useEffect(() => {
    if (!state.user || !state.underwritingPacket) {
      router.push("/onboarding");
    }
  }, [state.user, state.underwritingPacket, router]);

  if (!state.user || !state.underwritingPacket) {
    return null;
  }

  const persona = PERSONAS[state.user.persona];
  const packet = state.underwritingPacket;
  const metrics = packet.riskMetrics;

  // Determine readiness level
  const getReadinessLevel = (score: number) => {
    if (score >= 80) return { level: "Excellent", color: "text-green", bg: "bg-green-muted" };
    if (score >= 60) return { level: "Good", color: "text-primary", bg: "bg-primary-muted" };
    if (score >= 40) return { level: "Fair", color: "text-yellow-dark", bg: "bg-yellow-muted" };
    return { level: "Needs Work", color: "text-red", bg: "bg-red-muted" };
  };

  const readiness = getReadinessLevel(metrics.readinessScore);

  // Calculate estimated loan capacity (simplified)
  const monthlyIncome = persona.tax.incomeSources.reduce((sum, s) => sum + s.monthlyAmount, 0);
  const maxMonthlyPayment = monthlyIncome * 0.28; // 28% front-end DTI
  const estimatedLoanCapacity = Math.round((maxMonthlyPayment / 0.005) * 0.9); // Rough 6% APR, 90% conservative

  return (
    <AppShell>
      <div className="p-6">
        {/* Welcome Header */}
        <div className="mb-6">
          <h2 className="mb-2 text-2xl font-bold text-gray-900">
            Welcome back, {state.user.name.split(' ')[0]}!
          </h2>
          <p className="text-gray-700">
            Your financial profile is ready. Here&apos;s your underwriting readiness overview.
          </p>
        </div>

        {/* Readiness Score Hero */}
        <div className="mb-6 rounded-lg border border-primary bg-primary-muted p-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-primary" strokeWidth={2} />
                <span className="text-sm font-medium text-primary-dark">
                  Underwriting Readiness Score
                </span>
              </div>
              <div className="mb-2 flex items-baseline gap-3">
                <span className="text-5xl font-bold text-primary">
                  {metrics.readinessScore}
                </span>
                <span className="text-xl text-primary-dark">/ 100</span>
              </div>
              <div className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${readiness.bg} ${readiness.color}`}>
                {readiness.level}
              </div>
            </div>
            <div className="text-right">
              <div className="mb-2 text-sm text-primary-dark">
                Based on your verified data:
              </div>
              <div className="space-y-1 text-sm text-primary-dark">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" strokeWidth={2} />
                  Credit Score: {persona.credit.score}
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" strokeWidth={2} />
                  DTI Ratio: {metrics.debtToIncomeRatio}%
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" strokeWidth={2} />
                  Verified Income
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="mb-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Credit Score */}
          <div className="card">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-muted">
                <CreditCard className="h-5 w-5 text-primary" strokeWidth={2} />
              </div>
              <Badge variant={persona.credit.score >= 700 ? "success" : "warning"}>
                {persona.credit.score >= 700 ? "Excellent" : "Good"}
              </Badge>
            </div>
            <div className="mb-1 text-sm font-medium text-gray-500">Credit Score</div>
            <div className="mb-1 text-2xl font-bold text-gray-900">
              {persona.credit.score}
            </div>
            <div className="text-xs text-gray-500">
              Utilization: {metrics.creditUtilization}%
            </div>
          </div>

          {/* DTI Ratio */}
          <div className="card">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-muted">
                <TrendingUp className="h-5 w-5 text-primary" strokeWidth={2} />
              </div>
              <Badge variant={metrics.debtToIncomeRatio <= 36 ? "success" : "warning"}>
                {metrics.debtToIncomeRatio <= 36 ? "Healthy" : "Moderate"}
              </Badge>
            </div>
            <div className="mb-1 text-sm font-medium text-gray-500">Debt-to-Income</div>
            <div className="mb-1 text-2xl font-bold text-gray-900">
              {metrics.debtToIncomeRatio}%
            </div>
            <div className="text-xs text-gray-500">
              Target: &lt; 43%
            </div>
          </div>

          {/* Monthly Income */}
          <div className="card">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary-muted">
              <DollarSign className="h-5 w-5 text-primary" strokeWidth={2} />
            </div>
            <div className="mb-1 text-sm font-medium text-gray-500">Monthly Income</div>
            <div className="mb-1 text-2xl font-bold text-gray-900">
              ${monthlyIncome.toLocaleString()}
            </div>
            <div className="text-xs text-gray-500">
              Verified by TurboTax
            </div>
          </div>

          {/* Liquid Assets */}
          <div className="card">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary-muted">
              <Building2 className="h-5 w-5 text-primary" strokeWidth={2} />
            </div>
            <div className="mb-1 text-sm font-medium text-gray-500">Liquid Assets</div>
            <div className="mb-1 text-2xl font-bold text-gray-900">
              ${(persona.assets.totalLiquidAssets / 1000).toFixed(0)}K
            </div>
            <div className="text-xs text-gray-500">
              {metrics.monthsOfReserves.toFixed(1)} months reserves
            </div>
          </div>
        </div>

        {/* Loan Capacity & Next Steps */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Loan Capacity */}
          <div className="card">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
              <Home className="h-5 w-5 text-primary" strokeWidth={2} />
              Estimated Loan Capacity
            </h3>
            <div className="mb-4">
              <div className="mb-2 text-3xl font-bold text-gray-900">
                ${(estimatedLoanCapacity / 1000).toFixed(0)}K
              </div>
              <div className="text-sm text-gray-600">
                Based on 28% front-end DTI ratio at current market rates
              </div>
            </div>
            <div className="space-y-2 rounded-lg bg-gray-50 p-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Max Monthly Payment</span>
                <span className="font-semibold text-gray-900">
                  ${Math.round(maxMonthlyPayment).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Available for Down Payment</span>
                <span className="font-semibold text-gray-900">
                  ${(persona.assets.totalLiquidAssets * 0.7 / 1000).toFixed(0)}K
                </span>
              </div>
            </div>
            <Button
              variant="primary"
              onClick={() => router.push("/dashboard/property-search")}
              icon={ArrowRight}
              iconPosition="right"
              className="mt-4 w-full"
            >
              Find a Property
            </Button>
          </div>

          {/* Next Steps */}
          <div className="card">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">
              Ready to Get Loan Offers?
            </h3>
            <p className="mb-4 text-sm text-gray-700">
              Your universal underwriting profile is complete. You can now get real interest
              rates from multiple lenders instantly.
            </p>
            <div className="mb-4 space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 flex-shrink-0 text-green" strokeWidth={2} />
                <div>
                  <div className="text-sm font-medium text-gray-900">Profile Verified</div>
                  <div className="text-xs text-gray-500">Credit, income, and assets confirmed</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 flex-shrink-0 text-green" strokeWidth={2} />
                <div>
                  <div className="text-sm font-medium text-gray-900">Identity Verified</div>
                  <div className="text-xs text-gray-500">KYC/AML checks completed</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                {state.selectedProperty ? (
                  <CheckCircle className="h-5 w-5 flex-shrink-0 text-green" strokeWidth={2} />
                ) : (
                  <AlertCircle className="h-5 w-5 flex-shrink-0 text-yellow-dark" strokeWidth={2} />
                )}
                <div>
                  <div className="text-sm font-medium text-gray-900">Property Selected</div>
                  <div className="text-xs text-gray-500">
                    {state.selectedProperty ? "Property details added" : "Optional: Select a property to see exact rates"}
                  </div>
                </div>
              </div>
            </div>
            <Button
              variant="primary"
              onClick={() => router.push("/dashboard/offers")}
              icon={ArrowRight}
              iconPosition="right"
              className="w-full"
            >
              Get Real Loan Offers
            </Button>
          </div>
        </div>

        {/* Financial Details */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Debt Breakdown */}
          <div className="card">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">Debt Breakdown</h3>
            <div className="space-y-3">
              {persona.credit.accounts.slice(0, 4).map((account) => (
                <div key={account.id} className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{account.creditor}</div>
                    <div className="text-xs text-gray-500 capitalize">{account.type.replace('_', ' ')}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-gray-900">
                      ${account.balance.toLocaleString()}
                    </div>
                    <div className="text-xs text-gray-500">
                      ${account.monthlyPayment}/mo
                    </div>
                  </div>
                </div>
              ))}
              <div className="border-t border-gray-200 pt-3">
                <div className="flex justify-between text-sm font-semibold">
                  <span className="text-gray-900">Total Monthly Debt</span>
                  <span className="text-gray-900">
                    ${persona.credit.monthlyDebtPayments.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Income Sources */}
          <div className="card">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">Income Sources</h3>
            <div className="space-y-3">
              {persona.tax.incomeSources.map((source) => (
                <div key={source.id} className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      {source.employer || source.type.toUpperCase()}
                    </div>
                    <div className="text-xs text-gray-500 capitalize">
                      {source.type.replace('_', ' ')} • Verified
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-gray-900">
                      ${(source.annualAmount / 1000).toFixed(0)}K/yr
                    </div>
                    <div className="text-xs text-gray-500">
                      ${source.monthlyAmount.toLocaleString()}/mo
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

