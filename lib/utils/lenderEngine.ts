import type { LenderOffer } from "@/lib/types";

// Generate realistic loan offers based on user's risk metrics
export function generateLenderOffers(
  loanAmount: number,
  readinessScore: number,
  creditScore: number,
  dtiRatio: number,
  propertyPrice?: number
): LenderOffer[] {
  const loanTerm = 360; // 30 years in months
  
  // Base APR calculation based on risk
  const getBaseAPR = () => {
    if (creditScore >= 780 && dtiRatio <= 36) return 6.25;
    if (creditScore >= 740 && dtiRatio <= 43) return 6.50;
    if (creditScore >= 700 && dtiRatio <= 43) return 6.75;
    if (creditScore >= 660 && dtiRatio <= 43) return 7.25;
    return 7.75;
  };

  const baseAPR = getBaseAPR();

  // Calculate monthly payment
  const calculateMonthlyPayment = (principal: number, apr: number, months: number) => {
    const monthlyRate = apr / 100 / 12;
    return principal * (monthlyRate * Math.pow(1 + monthlyRate, months)) / 
           (Math.pow(1 + monthlyRate, months) - 1);
  };

  // Determine approval probability
  const getApprovalProbability = (score: number): LenderOffer['approvalProbability'] => {
    if (score >= 80) return "guaranteed";
    if (score >= 60) return "high";
    if (score >= 40) return "moderate";
    return "low";
  };

  const approvalProb = getApprovalProbability(readinessScore);

  const offers: LenderOffer[] = [
    // Chase - Competitive rates for good credit
    {
      id: "offer-chase",
      lenderName: "Chase Bank",
      lenderLogo: "https://logo.clearbit.com/chase.com",
      apr: baseAPR - 0.15,
      monthlyPayment: calculateMonthlyPayment(loanAmount, baseAPR - 0.15, loanTerm),
      loanTerm,
      loanAmount,
      closingCosts: loanAmount * 0.025, // 2.5%
      estimatedClosingDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      approvalProbability: approvalProb,
      specialOffers: creditScore >= 760 ? ["No origination fee", "0.25% APR discount for autopay"] : [],
      lenderRating: 4.5,
      processingSpeed: "fast",
    },

    // Wells Fargo - Established bank with reliable service
    {
      id: "offer-wellsfargo",
      lenderName: "Wells Fargo",
      lenderLogo: "https://logo.clearbit.com/wellsfargo.com",
      apr: baseAPR,
      monthlyPayment: calculateMonthlyPayment(loanAmount, baseAPR, loanTerm),
      loanTerm,
      loanAmount,
      closingCosts: loanAmount * 0.03, // 3%
      estimatedClosingDate: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      approvalProbability: approvalProb,
      specialOffers: dtiRatio <= 36 ? ["Relationship discount available"] : [],
      lenderRating: 4.2,
      processingSpeed: "average",
    },

    // Rocket Mortgage - Fast digital experience
    {
      id: "offer-rocket",
      lenderName: "Rocket Mortgage",
      lenderLogo: "https://logo.clearbit.com/rocketmortgage.com",
      apr: baseAPR + 0.10,
      monthlyPayment: calculateMonthlyPayment(loanAmount, baseAPR + 0.10, loanTerm),
      loanTerm,
      loanAmount,
      closingCosts: loanAmount * 0.02, // 2%
      estimatedClosingDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      approvalProbability: approvalProb,
      specialOffers: ["Fastest closing guarantee", "Digital-first process"],
      lenderRating: 4.4,
      processingSpeed: "fast",
    },

    // Bank of America - Good for existing customers
    {
      id: "offer-bofa",
      lenderName: "Bank of America",
      lenderLogo: "https://logo.clearbit.com/bankofamerica.com",
      apr: baseAPR - 0.05,
      monthlyPayment: calculateMonthlyPayment(loanAmount, baseAPR - 0.05, loanTerm),
      loanTerm,
      loanAmount,
      closingCosts: loanAmount * 0.028, // 2.8%
      estimatedClosingDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      approvalProbability: approvalProb,
      specialOffers: readinessScore >= 70 ? ["Preferred Rewards discount", "Closing cost credits available"] : [],
      lenderRating: 4.3,
      processingSpeed: "average",
    },
  ];

  // Sort by APR (best rate first)
  return offers.sort((a, b) => a.apr - b.apr);
}

