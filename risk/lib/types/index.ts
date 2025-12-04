// Core Type Definitions for Universal Underwriting Platform

export type PersonaType = 
  | "good_credit" 
  | "self_employed" 
  | "marginal_credit" 
  | "high_net_worth";

export type GoalType = 
  | "buy_home" 
  | "refinance" 
  | "personal_loan" 
  | "auto_loan" 
  | "business_loan" 
  | "explore";

export type LoanStatus = 
  | "not_started"
  | "data_gathering"
  | "profile_ready"
  | "shopping"
  | "selected"
  | "underwriting"
  | "approved"
  | "funded";

// Credit Data (Credit Karma-like)
export interface CreditAccount {
  id: string;
  type: "credit_card" | "mortgage" | "auto_loan" | "student_loan" | "personal_loan";
  creditor: string;
  balance: number;
  limit?: number;
  monthlyPayment: number;
  status: "current" | "late" | "paid_off";
  openedDate: string;
  accountAge: number; // months
}

export interface CreditData {
  score: number;
  scoreRange: [number, number];
  utilizationRate: number; // percentage
  accounts: CreditAccount[];
  totalDebt: number;
  monthlyDebtPayments: number;
  delinquencies: number;
  hardInquiries: number;
  creditAge: number; // months
}

// Tax & Income Data (TurboTax-like)
export interface IncomeSource {
  id: string;
  type: "w2" | "1099" | "business" | "rental" | "investment";
  employer?: string;
  annualAmount: number;
  monthlyAmount: number;
  verified: boolean;
}

export interface TaxData {
  year: number;
  filingStatus: "single" | "married" | "head_of_household";
  adjustedGrossIncome: number;
  taxableIncome: number;
  totalTaxPaid: number;
  incomeSources: IncomeSource[];
  deductions: number;
  verified: boolean;
}

// Assets & Cashflow (Mint-like)
export interface BankAccount {
  id: string;
  institution: string;
  type: "checking" | "savings" | "investment" | "retirement";
  balance: number;
  availableForDownPayment: boolean;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: string;
}

export interface CashflowData {
  monthlyIncome: number;
  monthlyExpenses: number;
  netMonthlyCashflow: number;
  savingsRate: number; // percentage
  recentTransactions: Transaction[];
}

export interface AssetData {
  accounts: BankAccount[];
  totalLiquidAssets: number;
  totalNetWorth: number;
  cashflow: CashflowData;
}

// Property Data (MLS-like)
export interface PropertyData {
  address: string;
  city: string;
  state: string;
  zip: string;
  price: number;
  propertyType: "single_family" | "condo" | "townhouse" | "multi_family";
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  yearBuilt: number;
  propertyTax: number; // annual
  hoaFees: number; // monthly
  estimatedInsurance: number; // monthly
  mlsId: string;
}

// Risk Profile & Underwriting
export interface RiskMetrics {
  debtToIncomeRatio: number; // percentage
  housingExpenseRatio: number; // percentage (PITI / gross monthly income)
  loanToValue?: number; // percentage
  creditUtilization: number; // percentage
  monthsOfReserves: number;
  readinessScore: number; // 0-100
}

export interface UnderwritingPacket {
  id: string;
  userId: string;
  createdAt: string;
  credit: CreditData;
  tax: TaxData;
  assets: AssetData;
  property?: PropertyData;
  riskMetrics: RiskMetrics;
  loanAmount?: number;
  downPayment?: number;
  verified: boolean;
}

// Lender Offers
export interface LenderOffer {
  id: string;
  lenderName: string;
  lenderLogo?: string;
  apr: number;
  monthlyPayment: number;
  loanTerm: number; // months
  loanAmount: number;
  closingCosts: number;
  estimatedClosingDate: string;
  approvalProbability: "guaranteed" | "high" | "moderate" | "low";
  specialOffers?: string[];
  lenderRating: number; // 1-5
  processingSpeed: "fast" | "average" | "slow";
}

// User Profile & Session
export interface UserProfile {
  id: string;
  email: string;
  name: string;
  phone?: string;
  persona: PersonaType;
  goal: GoalType;
  onboardingComplete: boolean;
  consentGiven: boolean;
  consentDate?: string;
}

// Document Management
export type DocumentCategory = 
  | "income"
  | "assets"
  | "identity"
  | "credit"
  | "property"
  | "tax"
  | "insurance"
  | "other";

export type DocumentStatus = 
  | "pending"
  | "verified"
  | "rejected"
  | "expired";

export type DocumentType =
  // Income Documents
  | "w2"
  | "paystub"
  | "1099"
  | "tax_return"
  | "bank_statement"
  | "profit_loss"
  | "business_license"
  // Asset Documents
  | "investment_statement"
  | "retirement_statement"
  | "gift_letter"
  // Identity Documents
  | "drivers_license"
  | "passport"
  | "ssn_card"
  | "birth_certificate"
  // Credit Documents
  | "credit_report"
  | "bankruptcy_discharge"
  | "foreclosure_docs"
  // Property Documents
  | "purchase_agreement"
  | "appraisal"
  | "home_inspection"
  | "title_report"
  | "hoa_docs"
  // Insurance
  | "home_insurance"
  | "flood_insurance"
  // Other
  | "other";

export interface Document {
  id: string;
  name: string;
  type: DocumentType;
  category: DocumentCategory;
  status: DocumentStatus;
  uploadedAt: string;
  verifiedAt?: string;
  expiresAt?: string;
  fileSize: number; // bytes
  fileType: string; // mime type
  description?: string;
  notes?: string;
  requestedBy?: string[]; // Array of lender names
  sharedWith?: string[]; // Array of lender names
  source?: "upload" | "turbotax" | "credit_karma" | "mint" | "intuit" | "manual";
  url?: string; // Mock URL for demo
  thumbnailUrl?: string;
}

export interface DocumentRequest {
  id: string;
  lenderName: string;
  lenderLogo?: string;
  documentType: DocumentType;
  description: string;
  dueDate: string;
  priority: "high" | "medium" | "low";
  fulfilled: boolean;
  documentId?: string;
}

export interface AppState {
  user: UserProfile | null;
  underwritingPacket: UnderwritingPacket | null;
  selectedProperty: PropertyData | null;
  lenderOffers: LenderOffer[];
  selectedOffer: LenderOffer | null;
  loanStatus: LoanStatus;
  whatIfScenario: Partial<UnderwritingPacket> | null;
  documents: Document[];
  documentRequests: DocumentRequest[];
}

