import type {
  PersonaType,
  CreditData,
  TaxData,
  AssetData,
  CreditAccount,
  IncomeSource,
  BankAccount,
  Transaction,
} from "@/lib/types";

// Helper to generate realistic transactions
const generateTransactions = (count: number): Transaction[] => {
  const categories = [
    { name: "Groceries", range: [50, 200] },
    { name: "Restaurants", range: [20, 80] },
    { name: "Utilities", range: [100, 300] },
    { name: "Gas", range: [40, 80] },
    { name: "Shopping", range: [30, 150] },
    { name: "Entertainment", range: [20, 100] },
  ];

  const transactions: Transaction[] = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const amount =
      category.range[0] +
      Math.random() * (category.range[1] - category.range[0]);
    const daysAgo = Math.floor(Math.random() * 30);
    const date = new Date(now);
    date.setDate(date.getDate() - daysAgo);

    transactions.push({
      id: `txn-${i}`,
      date: date.toISOString().split("T")[0],
      description: category.name,
      amount: Math.round(amount * 100) / 100,
      category: category.name,
    });
  }

  return transactions.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
};

// ============================================
// PERSONA 1: Good Credit User
// ============================================
export const goodCreditPersona = {
  id: "user-001",
  name: "Sarah Johnson",
  email: "sarah.johnson@email.com",
  phone: "+1 (555) 123-4567",
  persona: "good_credit" as PersonaType,

  credit: {
    score: 760,
    scoreRange: [300, 850] as [number, number],
    utilizationRate: 18,
    totalDebt: 28500,
    monthlyDebtPayments: 985,
    delinquencies: 0,
    hardInquiries: 1,
    creditAge: 96, // 8 years
    accounts: [
      {
        id: "cc-001",
        type: "credit_card" as const,
        creditor: "Chase Sapphire",
        balance: 2500,
        limit: 15000,
        monthlyPayment: 150,
        status: "current" as const,
        openedDate: "2017-03-15",
        accountAge: 94,
      },
      {
        id: "cc-002",
        type: "credit_card" as const,
        creditor: "American Express",
        balance: 1200,
        limit: 10000,
        monthlyPayment: 85,
        status: "current" as const,
        openedDate: "2018-06-20",
        accountAge: 78,
      },
      {
        id: "auto-001",
        type: "auto_loan" as const,
        creditor: "Honda Financial",
        balance: 12800,
        monthlyPayment: 425,
        status: "current" as const,
        openedDate: "2022-01-10",
        accountAge: 35,
      },
      {
        id: "student-001",
        type: "student_loan" as const,
        creditor: "Federal Student Aid",
        balance: 12000,
        monthlyPayment: 325,
        status: "current" as const,
        openedDate: "2015-09-01",
        accountAge: 111,
      },
    ] as CreditAccount[],
  } as CreditData,

  tax: {
    year: 2024,
    filingStatus: "single" as const,
    adjustedGrossIncome: 95000,
    taxableIncome: 82000,
    totalTaxPaid: 18500,
    deductions: 13000,
    verified: true,
    incomeSources: [
      {
        id: "inc-001",
        type: "w2" as const,
        employer: "Tech Solutions Inc.",
        annualAmount: 95000,
        monthlyAmount: 7916,
        verified: true,
      },
    ] as IncomeSource[],
  } as TaxData,

  assets: {
    totalLiquidAssets: 45000,
    totalNetWorth: 72000,
    accounts: [
      {
        id: "acc-001",
        institution: "Chase Bank",
        type: "checking" as const,
        balance: 8500,
        availableForDownPayment: true,
      },
      {
        id: "acc-002",
        institution: "Ally Bank",
        type: "savings" as const,
        balance: 32000,
        availableForDownPayment: true,
      },
      {
        id: "acc-003",
        institution: "Vanguard",
        type: "investment" as const,
        balance: 18500,
        availableForDownPayment: false,
      },
      {
        id: "acc-004",
        institution: "Fidelity 401(k)",
        type: "retirement" as const,
        balance: 42000,
        availableForDownPayment: false,
      },
    ] as BankAccount[],
    cashflow: {
      monthlyIncome: 7916,
      monthlyExpenses: 4200,
      netMonthlyCashflow: 3716,
      savingsRate: 47,
      recentTransactions: generateTransactions(15),
    },
  } as AssetData,
};

// ============================================
// PERSONA 2: Self-Employed User
// ============================================
export const selfEmployedPersona = {
  id: "user-002",
  name: "Marcus Chen",
  email: "marcus.chen@freelance.com",
  phone: "+1 (555) 234-5678",
  persona: "self_employed" as PersonaType,

  credit: {
    score: 715,
    scoreRange: [300, 850] as [number, number],
    utilizationRate: 32,
    totalDebt: 42000,
    monthlyDebtPayments: 1450,
    delinquencies: 0,
    hardInquiries: 2,
    creditAge: 132, // 11 years
    accounts: [
      {
        id: "cc-003",
        type: "credit_card" as const,
        creditor: "Capital One",
        balance: 4800,
        limit: 12000,
        monthlyPayment: 240,
        status: "current" as const,
        openedDate: "2015-08-12",
        accountAge: 112,
      },
      {
        id: "cc-004",
        type: "credit_card" as const,
        creditor: "Discover",
        balance: 3200,
        limit: 8000,
        monthlyPayment: 160,
        status: "current" as const,
        openedDate: "2016-02-20",
        accountAge: 106,
      },
      {
        id: "business-001",
        type: "personal_loan" as const,
        creditor: "Chase Business Line",
        balance: 18000,
        monthlyPayment: 625,
        status: "current" as const,
        openedDate: "2021-03-15",
        accountAge: 45,
      },
      {
        id: "auto-002",
        type: "auto_loan" as const,
        creditor: "Toyota Financial",
        balance: 16000,
        monthlyPayment: 425,
        status: "current" as const,
        openedDate: "2021-11-05",
        accountAge: 37,
      },
    ] as CreditAccount[],
  } as CreditData,

  tax: {
    year: 2024,
    filingStatus: "married" as const,
    adjustedGrossIncome: 125000,
    taxableIncome: 98000,
    totalTaxPaid: 22000,
    deductions: 27000,
    verified: true,
    incomeSources: [
      {
        id: "inc-002",
        type: "1099" as const,
        employer: "Self-Employed (Consulting)",
        annualAmount: 85000,
        monthlyAmount: 7083,
        verified: true,
      },
      {
        id: "inc-003",
        type: "business" as const,
        employer: "Design Studio LLC",
        annualAmount: 40000,
        monthlyAmount: 3333,
        verified: true,
      },
    ] as IncomeSource[],
  } as TaxData,

  assets: {
    totalLiquidAssets: 68000,
    totalNetWorth: 125000,
    accounts: [
      {
        id: "acc-005",
        institution: "Wells Fargo Business",
        type: "checking" as const,
        balance: 22000,
        availableForDownPayment: true,
      },
      {
        id: "acc-006",
        institution: "Marcus by Goldman Sachs",
        type: "savings" as const,
        balance: 38000,
        availableForDownPayment: true,
      },
      {
        id: "acc-007",
        institution: "Charles Schwab",
        type: "investment" as const,
        balance: 35000,
        availableForDownPayment: false,
      },
      {
        id: "acc-008",
        institution: "SEP IRA",
        type: "retirement" as const,
        balance: 72000,
        availableForDownPayment: false,
      },
    ] as BankAccount[],
    cashflow: {
      monthlyIncome: 10416,
      monthlyExpenses: 6800,
      netMonthlyCashflow: 3616,
      savingsRate: 35,
      recentTransactions: generateTransactions(20),
    },
  } as AssetData,
};

// ============================================
// PERSONA 3: Marginal Credit User
// ============================================
export const marginalCreditPersona = {
  id: "user-003",
  name: "Jamie Rodriguez",
  email: "jamie.rodriguez@email.com",
  phone: "+1 (555) 345-6789",
  persona: "marginal_credit" as PersonaType,

  credit: {
    score: 640,
    scoreRange: [300, 850] as [number, number],
    utilizationRate: 68,
    totalDebt: 38500,
    monthlyDebtPayments: 1280,
    delinquencies: 2,
    hardInquiries: 4,
    creditAge: 54, // 4.5 years
    accounts: [
      {
        id: "cc-005",
        type: "credit_card" as const,
        creditor: "Capital One Quicksilver",
        balance: 4200,
        limit: 5000,
        monthlyPayment: 180,
        status: "current" as const,
        openedDate: "2020-04-10",
        accountAge: 56,
      },
      {
        id: "cc-006",
        type: "credit_card" as const,
        creditor: "Credit One Bank",
        balance: 2800,
        limit: 3000,
        monthlyPayment: 125,
        status: "late" as const,
        openedDate: "2021-08-15",
        accountAge: 40,
      },
      {
        id: "auto-003",
        type: "auto_loan" as const,
        creditor: "CarMax Auto Finance",
        balance: 18500,
        monthlyPayment: 485,
        status: "current" as const,
        openedDate: "2022-06-01",
        accountAge: 30,
      },
      {
        id: "personal-001",
        type: "personal_loan" as const,
        creditor: "LendingClub",
        balance: 13000,
        monthlyPayment: 490,
        status: "current" as const,
        openedDate: "2023-01-10",
        accountAge: 23,
      },
    ] as CreditAccount[],
  } as CreditData,

  tax: {
    year: 2024,
    filingStatus: "single" as const,
    adjustedGrossIncome: 58000,
    taxableIncome: 48000,
    totalTaxPaid: 9200,
    deductions: 10000,
    verified: true,
    incomeSources: [
      {
        id: "inc-004",
        type: "w2" as const,
        employer: "Retail Solutions Corp",
        annualAmount: 58000,
        monthlyAmount: 4833,
        verified: true,
      },
    ] as IncomeSource[],
  } as TaxData,

  assets: {
    totalLiquidAssets: 8500,
    totalNetWorth: 12000,
    accounts: [
      {
        id: "acc-009",
        institution: "Bank of America",
        type: "checking" as const,
        balance: 2200,
        availableForDownPayment: true,
      },
      {
        id: "acc-010",
        institution: "Bank of America",
        type: "savings" as const,
        balance: 6300,
        availableForDownPayment: true,
      },
      {
        id: "acc-011",
        institution: "Robinhood",
        type: "investment" as const,
        balance: 4500,
        availableForDownPayment: false,
      },
      {
        id: "acc-012",
        institution: "Company 401(k)",
        type: "retirement" as const,
        balance: 12000,
        availableForDownPayment: false,
      },
    ] as BankAccount[],
    cashflow: {
      monthlyIncome: 4833,
      monthlyExpenses: 4100,
      netMonthlyCashflow: 733,
      savingsRate: 15,
      recentTransactions: generateTransactions(18),
    },
  } as AssetData,
};

// ============================================
// PERSONA 4: High Net Worth User
// ============================================
export const highNetWorthPersona = {
  id: "user-004",
  name: "Dr. Priya Sharma",
  email: "priya.sharma@medical.com",
  phone: "+1 (555) 456-7890",
  persona: "high_net_worth" as PersonaType,

  credit: {
    score: 820,
    scoreRange: [300, 850] as [number, number],
    utilizationRate: 8,
    totalDebt: 285000,
    monthlyDebtPayments: 3200,
    delinquencies: 0,
    hardInquiries: 0,
    creditAge: 186, // 15.5 years
    accounts: [
      {
        id: "cc-007",
        type: "credit_card" as const,
        creditor: "Chase Sapphire Reserve",
        balance: 3800,
        limit: 50000,
        monthlyPayment: 500,
        status: "current" as const,
        openedDate: "2010-01-15",
        accountAge: 179,
      },
      {
        id: "cc-008",
        type: "credit_card" as const,
        creditor: "American Express Platinum",
        balance: 2200,
        limit: 40000,
        monthlyPayment: 400,
        status: "current" as const,
        openedDate: "2011-05-20",
        accountAge: 163,
      },
      {
        id: "mortgage-001",
        type: "mortgage" as const,
        creditor: "Wells Fargo Mortgage",
        balance: 245000,
        monthlyPayment: 1850,
        status: "current" as const,
        openedDate: "2018-03-01",
        accountAge: 81,
      },
      {
        id: "auto-004",
        type: "auto_loan" as const,
        creditor: "BMW Financial Services",
        balance: 34000,
        monthlyPayment: 450,
        status: "current" as const,
        openedDate: "2023-06-15",
        accountAge: 18,
      },
    ] as CreditAccount[],
  } as CreditData,

  tax: {
    year: 2024,
    filingStatus: "married" as const,
    adjustedGrossIncome: 385000,
    taxableIncome: 325000,
    totalTaxPaid: 98000,
    deductions: 60000,
    verified: true,
    incomeSources: [
      {
        id: "inc-005",
        type: "w2" as const,
        employer: "Metropolitan Hospital",
        annualAmount: 320000,
        monthlyAmount: 26666,
        verified: true,
      },
      {
        id: "inc-006",
        type: "investment" as const,
        employer: "Investment Income",
        annualAmount: 45000,
        monthlyAmount: 3750,
        verified: true,
      },
      {
        id: "inc-007",
        type: "rental" as const,
        employer: "Rental Property Income",
        annualAmount: 20000,
        monthlyAmount: 1666,
        verified: true,
      },
    ] as IncomeSource[],
  } as TaxData,

  assets: {
    totalLiquidAssets: 425000,
    totalNetWorth: 1250000,
    accounts: [
      {
        id: "acc-013",
        institution: "JP Morgan Private Bank",
        type: "checking" as const,
        balance: 85000,
        availableForDownPayment: true,
      },
      {
        id: "acc-014",
        institution: "JP Morgan Private Bank",
        type: "savings" as const,
        balance: 150000,
        availableForDownPayment: true,
      },
      {
        id: "acc-015",
        institution: "Vanguard Brokerage",
        type: "investment" as const,
        balance: 485000,
        availableForDownPayment: false,
      },
      {
        id: "acc-016",
        institution: "Fidelity 401(k) & IRA",
        type: "retirement" as const,
        balance: 680000,
        availableForDownPayment: false,
      },
    ] as BankAccount[],
    cashflow: {
      monthlyIncome: 32082,
      monthlyExpenses: 12500,
      netMonthlyCashflow: 19582,
      savingsRate: 61,
      recentTransactions: generateTransactions(25),
    },
  } as AssetData,
};

// Export all personas as a map for easy lookup
export const PERSONAS = {
  good_credit: goodCreditPersona,
  self_employed: selfEmployedPersona,
  marginal_credit: marginalCreditPersona,
  high_net_worth: highNetWorthPersona,
};

