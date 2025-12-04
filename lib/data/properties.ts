import type { PropertyData } from "@/lib/types";

// Sample Properties for different price ranges and locations

export const SAMPLE_PROPERTIES: Record<string, PropertyData> = {
  // Starter Home
  "123-oak-street": {
    address: "123 Oak Street",
    city: "Austin",
    state: "TX",
    zip: "78701",
    price: 425000,
    propertyType: "single_family",
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 1850,
    yearBuilt: 2015,
    propertyTax: 9350, // ~2.2% of value
    hoaFees: 0,
    estimatedInsurance: 185,
    mlsId: "MLS-TX-78701-001",
  },

  // Mid-Range Home
  "456-maple-avenue": {
    address: "456 Maple Avenue",
    city: "Charlotte",
    state: "NC",
    zip: "28202",
    price: 550000,
    propertyType: "single_family",
    bedrooms: 4,
    bathrooms: 2.5,
    squareFeet: 2400,
    yearBuilt: 2018,
    propertyTax: 5500, // ~1% of value
    hoaFees: 125,
    estimatedInsurance: 220,
    mlsId: "MLS-NC-28202-045",
  },

  // Upscale Home
  "789-elm-drive": {
    address: "789 Elm Drive",
    city: "San Francisco",
    state: "CA",
    zip: "94102",
    price: 1250000,
    propertyType: "single_family",
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 2800,
    yearBuilt: 2020,
    propertyTax: 13750, // ~1.1% of value
    hoaFees: 0,
    estimatedInsurance: 425,
    mlsId: "MLS-CA-94102-189",
  },

  // Luxury Home
  "321-pine-court": {
    address: "321 Pine Court",
    city: "Seattle",
    state: "WA",
    zip: "98101",
    price: 1850000,
    propertyType: "single_family",
    bedrooms: 5,
    bathrooms: 4.5,
    squareFeet: 4200,
    yearBuilt: 2021,
    propertyTax: 16650, // ~0.9% of value
    hoaFees: 0,
    estimatedInsurance: 550,
    mlsId: "MLS-WA-98101-267",
  },

  // Condo
  "555-bay-plaza": {
    address: "555 Bay Plaza #1204",
    city: "Miami",
    state: "FL",
    zip: "33131",
    price: 675000,
    propertyType: "condo",
    bedrooms: 2,
    bathrooms: 2,
    squareFeet: 1650,
    yearBuilt: 2019,
    propertyTax: 6750, // ~1% of value
    hoaFees: 625,
    estimatedInsurance: 285,
    mlsId: "MLS-FL-33131-456",
  },

  // Townhouse
  "888-cedar-lane": {
    address: "888 Cedar Lane",
    city: "Denver",
    state: "CO",
    zip: "80202",
    price: 485000,
    propertyType: "townhouse",
    bedrooms: 3,
    bathrooms: 2.5,
    squareFeet: 1950,
    yearBuilt: 2017,
    propertyTax: 4365, // ~0.9% of value
    hoaFees: 185,
    estimatedInsurance: 175,
    mlsId: "MLS-CO-80202-712",
  },

  // Multi-Family Investment
  "999-birch-street": {
    address: "999 Birch Street",
    city: "Portland",
    state: "OR",
    zip: "97201",
    price: 825000,
    propertyType: "multi_family",
    bedrooms: 6, // 2 units with 3 bedrooms each
    bathrooms: 4,
    squareFeet: 3200,
    yearBuilt: 2012,
    propertyTax: 8250, // ~1% of value
    hoaFees: 0,
    estimatedInsurance: 365,
    mlsId: "MLS-OR-97201-334",
  },

  // Affordable Starter
  "147-willow-way": {
    address: "147 Willow Way",
    city: "Nashville",
    state: "TN",
    zip: "37201",
    price: 325000,
    propertyType: "townhouse",
    bedrooms: 2,
    bathrooms: 2,
    squareFeet: 1450,
    yearBuilt: 2016,
    propertyTax: 2925, // ~0.9% of value
    hoaFees: 95,
    estimatedInsurance: 145,
    mlsId: "MLS-TN-37201-892",
  },
};

// Helper function to search properties (simulates MLS search)
export function searchProperty(address: string): PropertyData | null {
  // Normalize the address for matching
  const normalized = address.toLowerCase().replace(/[^a-z0-9]/g, "");

  // Search through all properties
  for (const [key, property] of Object.entries(SAMPLE_PROPERTIES)) {
    const propertyAddress = property.address
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
    if (propertyAddress.includes(normalized) || normalized.includes(propertyAddress)) {
      return property;
    }
  }

  // If no exact match, return a default property based on price hints in the search
  if (normalized.includes("luxury") || normalized.includes("million")) {
    return SAMPLE_PROPERTIES["321-pine-court"];
  }
  if (normalized.includes("starter") || normalized.includes("affordable")) {
    return SAMPLE_PROPERTIES["147-willow-way"];
  }

  // Default to mid-range property
  return SAMPLE_PROPERTIES["456-maple-avenue"];
}

// Get property recommendations based on user profile
export function getRecommendedProperties(
  liquidAssets: number,
  monthlyIncome: number
): PropertyData[] {
  const maxDownPayment = liquidAssets * 0.7; // Use 70% of liquid assets max
  const maxMonthlyPayment = monthlyIncome * 0.28; // 28% front-end DTI rule

  // Rough estimate: monthly payment = (loan amount * 0.005) + taxes/insurance
  // So max price ≈ (maxMonthlyPayment - 300) / 0.005 + downPayment

  const recommendations: PropertyData[] = [];

  for (const property of Object.values(SAMPLE_PROPERTIES)) {
    const requiredDownPayment = property.price * 0.2; // Assume 20% down
    const loanAmount = property.price - requiredDownPayment;
    const estimatedMonthlyPayment =
      loanAmount * 0.005 + // Principal + interest (~6% APR over 30 years)
      property.propertyTax / 12 + // Property tax
      property.estimatedInsurance + // Insurance
      property.hoaFees; // HOA

    if (
      requiredDownPayment <= maxDownPayment &&
      estimatedMonthlyPayment <= maxMonthlyPayment
    ) {
      recommendations.push(property);
    }
  }

  // Return top 3 recommendations sorted by price (ascending)
  return recommendations
    .sort((a, b) => a.price - b.price)
    .slice(0, 3);
}

