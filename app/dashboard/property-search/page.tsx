"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Home, MapPin, DollarSign, TrendingUp, ArrowRight, Check } from "lucide-react";
import { useApp } from "@/lib/context/AppContext";
import { searchProperty, SAMPLE_PROPERTIES } from "@/lib/data/properties";
import { PERSONAS } from "@/lib/data/personas";
import AppShell from "@/components/AppShell";
import { Button } from "@/components/Button";
import { Input } from "@/components/UI";
import type { PropertyData } from "@/lib/types";

export default function PropertySearchPage() {
  const router = useRouter();
  const { state, selectProperty } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchedProperty, setSearchedProperty] = useState<PropertyData | null>(null);
  const [showRecommendations, setShowRecommendations] = useState(true);

  if (!state.user || !state.underwritingPacket) {
    return null;
  }

  const persona = PERSONAS[state.user.persona];
  const monthlyIncome = persona.tax.incomeSources.reduce((sum, s) => sum + s.monthlyAmount, 0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const property = searchProperty(searchQuery);
    if (property) {
      setSearchedProperty(property);
      setShowRecommendations(false);
    }
  };

  const handleSelectProperty = (property: PropertyData) => {
    selectProperty(property);
    router.push("/dashboard");
  };

  const calculateAffordability = (property: PropertyData) => {
    const downPayment = Math.min(property.price * 0.2, persona.assets.totalLiquidAssets * 0.7);
    const loanAmount = property.price - downPayment;
    const monthlyPI = loanAmount * 0.005; // Rough 6% APR
    const monthlyTax = property.propertyTax / 12;
    const monthlyInsurance = property.estimatedInsurance;
    const monthlyHOA = property.hoaFees;
    const totalMonthly = monthlyPI + monthlyTax + monthlyInsurance + monthlyHOA;
    const housingRatio = (totalMonthly / monthlyIncome) * 100;

    return {
      downPayment,
      loanAmount,
      monthlyPayment: totalMonthly,
      housingRatio,
      isAffordable: housingRatio <= 28 && downPayment <= persona.assets.totalLiquidAssets * 0.7,
    };
  };

  const recommendedProperties = Object.values(SAMPLE_PROPERTIES)
    .slice(0, 3)
    .filter(prop => {
      const affordability = calculateAffordability(prop);
      return affordability.isAffordable;
    });

  const PropertyCard = ({ property }: { property: PropertyData }) => {
    const affordability = calculateAffordability(property);

    return (
      <div className="card card-hover">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h3 className="mb-1 text-lg font-semibold text-gray-900">{property.address}</h3>
            <p className="flex items-center gap-1 text-sm text-gray-500">
              <MapPin className="h-4 w-4" />
              {property.city}, {property.state} {property.zip}
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900">
              ${(property.price / 1000).toFixed(0)}K
            </div>
          </div>
        </div>

        <div className="mb-4 flex gap-4 text-sm text-gray-700">
          <span>{property.bedrooms} beds</span>
          <span>•</span>
          <span>{property.bathrooms} baths</span>
          <span>•</span>
          <span>{property.squareFeet.toLocaleString()} sqft</span>
        </div>

        <div className="mb-4 rounded-lg bg-gray-50 p-4">
          <div className="mb-2 text-xs font-medium text-gray-500">Estimated Monthly Payment</div>
          <div className="mb-3 text-2xl font-bold text-gray-900">
            ${Math.round(affordability.monthlyPayment).toLocaleString()}/mo
          </div>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Down Payment (20%)</span>
              <span className="font-medium text-gray-900">
                ${(affordability.downPayment / 1000).toFixed(0)}K
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Loan Amount</span>
              <span className="font-medium text-gray-900">
                ${(affordability.loanAmount / 1000).toFixed(0)}K
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Housing Expense Ratio</span>
              <span
                className={`font-medium ${
                  affordability.housingRatio <= 28 ? "text-green" : "text-yellow-dark"
                }`}
              >
                {affordability.housingRatio.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>

        {affordability.isAffordable ? (
          <div className="mb-3 flex items-center gap-2 text-sm text-green">
            <Check className="h-4 w-4" strokeWidth={2} />
            <span className="font-medium">Within your budget</span>
          </div>
        ) : (
          <div className="mb-3 text-sm text-yellow-dark">
            ⚠️ May be above your comfortable budget
          </div>
        )}

        <Button
          variant="primary"
          onClick={() => handleSelectProperty(property)}
          icon={ArrowRight}
          iconPosition="right"
          className="w-full"
        >
          Select This Property
        </Button>
      </div>
    );
  };

  return (
    <AppShell>
      <div className="p-6">
        {/* Header */}
        <div className="mb-6">
          <h2 className="mb-2 text-2xl font-bold text-gray-900">Find Your Property</h2>
          <p className="text-gray-700">
            Search for a property to see exact loan terms and monthly payments.
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mb-8">
          <div className="flex gap-3">
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Enter property address (e.g., 123 Oak Street, Austin, TX)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button type="submit" variant="primary" icon={Search}>
              Search
            </Button>
          </div>
          <p className="mt-2 text-xs text-gray-500">
            Demo Mode: Try addresses like "123 Oak Street" or "456 Maple Avenue"
          </p>
        </form>

        {/* Search Result */}
        {searchedProperty && !showRecommendations && (
          <div className="mb-8">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Search Result</h3>
              <button
                onClick={() => {
                  setSearchedProperty(null);
                  setShowRecommendations(true);
                  setSearchQuery("");
                }}
                className="text-sm text-primary hover:underline"
              >
                Back to recommendations
              </button>
            </div>
            <PropertyCard property={searchedProperty} />
          </div>
        )}

        {/* Recommendations */}
        {showRecommendations && (
          <>
            <div className="mb-6">
              <h3 className="mb-2 text-lg font-semibold text-gray-900">
                Recommended Properties
              </h3>
              <p className="text-sm text-gray-600">
                Based on your income of ${monthlyIncome.toLocaleString()}/month and available
                assets of ${(persona.assets.totalLiquidAssets / 1000).toFixed(0)}K
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
              {recommendedProperties.map((property) => (
                <PropertyCard key={property.mlsId} property={property} />
              ))}
            </div>

            {recommendedProperties.length === 0 && (
              <div className="card text-center">
                <Home className="mx-auto mb-3 h-12 w-12 text-gray-400" />
                <h3 className="mb-2 text-lg font-semibold text-gray-900">
                  No properties match your current budget
                </h3>
                <p className="text-sm text-gray-600">
                  Try searching for specific properties or consider adjusting your loan parameters.
                </p>
              </div>
            )}
          </>
        )}

        {/* Skip Option */}
        <div className="mt-8 rounded-lg border border-gray-200 bg-white p-6 text-center">
          <h3 className="mb-2 font-semibold text-gray-900">Don&apos;t have a property yet?</h3>
          <p className="mb-4 text-sm text-gray-600">
            You can still get pre-approved and see loan offers without selecting a specific property.
          </p>
          <Button variant="secondary" onClick={() => router.push("/dashboard")}>
            Skip for Now
          </Button>
        </div>
      </div>
    </AppShell>
  );
}

