"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import type {
  AppState,
  UserProfile,
  UnderwritingPacket,
  PropertyData,
  LenderOffer,
  LoanStatus,
  PersonaType,
  GoalType,
  RiskMetrics,
  Document,
  DocumentRequest,
} from "@/lib/types";
import { PERSONAS } from "@/lib/data/personas";
import { MOCK_DOCUMENTS } from "@/lib/data/documents";

interface AppContextType {
  state: AppState;
  
  // User actions
  setUserProfile: (profile: UserProfile) => void;
  selectPersona: (persona: PersonaType, goal: GoalType) => void;
  giveConsent: () => void;
  
  // Property actions
  selectProperty: (property: PropertyData) => void;
  clearProperty: () => void;
  
  // Underwriting actions
  generateUnderwritingPacket: () => void;
  updateRiskMetrics: (metrics: Partial<RiskMetrics>) => void;
  
  // Marketplace actions
  setLenderOffers: (offers: LenderOffer[]) => void;
  selectOffer: (offer: LenderOffer) => void;
  
  // Status management
  setLoanStatus: (status: LoanStatus) => void;
  
  // What-if scenarios
  setWhatIfScenario: (scenario: Partial<UnderwritingPacket> | null) => void;
  
  // Document management
  addDocument: (document: Document) => void;
  updateDocument: (id: string, updates: Partial<Document>) => void;
  deleteDocument: (id: string) => void;
  shareDocumentWithLender: (documentId: string, lenderName: string) => void;
  addDocumentRequest: (request: DocumentRequest) => void;
  fulfillDocumentRequest: (requestId: string, documentId: string) => void;
  
  // Reset
  reset: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialState: AppState = {
  user: null,
  underwritingPacket: null,
  selectedProperty: null,
  lenderOffers: [],
  selectedOffer: null,
  loanStatus: "not_started",
  whatIfScenario: null,
  documents: [],
  documentRequests: [],
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(initialState);

  const setUserProfile = useCallback((profile: UserProfile) => {
    setState((prev) => ({ ...prev, user: profile }));
  }, []);

  const selectPersona = useCallback((persona: PersonaType, goal: GoalType) => {
    const personaData = PERSONAS[persona];
    
    const userProfile: UserProfile = {
      id: personaData.id,
      email: personaData.email,
      name: personaData.name,
      phone: personaData.phone,
      persona,
      goal,
      onboardingComplete: false,
      consentGiven: false,
    };

    // Load mock documents for this persona
    const documents = MOCK_DOCUMENTS[persona] || [];

    setState((prev) => ({
      ...prev,
      user: userProfile,
      loanStatus: "data_gathering",
      documents,
    }));
  }, []);

  const giveConsent = useCallback(() => {
    setState((prev) => {
      if (!prev.user) return prev;
      
      return {
        ...prev,
        user: {
          ...prev.user,
          consentGiven: true,
          consentDate: new Date().toISOString(),
          onboardingComplete: true,
        },
      };
    });
  }, []);

  const selectProperty = useCallback((property: PropertyData) => {
    setState((prev) => ({
      ...prev,
      selectedProperty: property,
    }));
  }, []);

  const clearProperty = useCallback(() => {
    setState((prev) => ({
      ...prev,
      selectedProperty: null,
    }));
  }, []);

  const calculateRiskMetrics = useCallback(
    (
      personaData: typeof PERSONAS[PersonaType],
      property?: PropertyData,
      downPayment?: number
    ): RiskMetrics => {
      const { credit, tax, assets } = personaData;
      const monthlyIncome = tax.incomeSources.reduce(
        (sum, source) => sum + source.monthlyAmount,
        0
      );
      const monthlyDebt = credit.monthlyDebtPayments;

      // Base DTI (without housing)
      let dti = (monthlyDebt / monthlyIncome) * 100;

      // Housing expense ratio (if property selected)
      let housingExpenseRatio = 0;
      let loanToValue = 0;

      if (property && downPayment) {
        const loanAmount = property.price - downPayment;
        const monthlyPI = loanAmount * 0.005; // Rough estimate at 6% over 30 years
        const monthlyTax = property.propertyTax / 12;
        const monthlyInsurance = property.estimatedInsurance;
        const monthlyHOA = property.hoaFees;
        const totalHousing = monthlyPI + monthlyTax + monthlyInsurance + monthlyHOA;

        housingExpenseRatio = (totalHousing / monthlyIncome) * 100;
        dti = ((monthlyDebt + totalHousing) / monthlyIncome) * 100;
        loanToValue = (loanAmount / property.price) * 100;
      }

      // Calculate months of reserves
      const monthsOfReserves = assets.totalLiquidAssets / monthlyIncome;

      // Calculate readiness score (0-100)
      let readinessScore = 100;

      // Deduct for credit score
      if (credit.score < 620) readinessScore -= 30;
      else if (credit.score < 680) readinessScore -= 15;
      else if (credit.score < 740) readinessScore -= 5;

      // Deduct for DTI
      if (dti > 43) readinessScore -= 25;
      else if (dti > 36) readinessScore -= 10;

      // Deduct for credit utilization
      if (credit.utilizationRate > 50) readinessScore -= 15;
      else if (credit.utilizationRate > 30) readinessScore -= 8;

      // Deduct for reserves
      if (monthsOfReserves < 2) readinessScore -= 20;
      else if (monthsOfReserves < 6) readinessScore -= 10;

      // Deduct for delinquencies
      readinessScore -= credit.delinquencies * 15;

      // Ensure score stays in bounds
      readinessScore = Math.max(0, Math.min(100, readinessScore));

      return {
        debtToIncomeRatio: Math.round(dti * 10) / 10,
        housingExpenseRatio: Math.round(housingExpenseRatio * 10) / 10,
        loanToValue: Math.round(loanToValue * 10) / 10,
        creditUtilization: credit.utilizationRate,
        monthsOfReserves: Math.round(monthsOfReserves * 10) / 10,
        readinessScore: Math.round(readinessScore),
      };
    },
    []
  );

  const generateUnderwritingPacket = useCallback(() => {
    setState((prev) => {
      if (!prev.user) return prev;

      const personaData = PERSONAS[prev.user.persona];
      const downPayment = prev.selectedProperty
        ? Math.min(prev.selectedProperty.price * 0.2, personaData.assets.totalLiquidAssets * 0.7)
        : undefined;

      const riskMetrics = calculateRiskMetrics(
        personaData,
        prev.selectedProperty || undefined,
        downPayment
      );

      const packet: UnderwritingPacket = {
        id: `packet-${Date.now()}`,
        userId: prev.user.id,
        createdAt: new Date().toISOString(),
        credit: personaData.credit,
        tax: personaData.tax,
        assets: personaData.assets,
        property: prev.selectedProperty || undefined,
        riskMetrics,
        loanAmount: prev.selectedProperty && downPayment
          ? prev.selectedProperty.price - downPayment
          : undefined,
        downPayment,
        verified: true,
      };

      return {
        ...prev,
        underwritingPacket: packet,
        loanStatus: "profile_ready",
      };
    });
  }, [calculateRiskMetrics]);

  const updateRiskMetrics = useCallback((metrics: Partial<RiskMetrics>) => {
    setState((prev) => {
      if (!prev.underwritingPacket) return prev;

      return {
        ...prev,
        underwritingPacket: {
          ...prev.underwritingPacket,
          riskMetrics: {
            ...prev.underwritingPacket.riskMetrics,
            ...metrics,
          },
        },
      };
    });
  }, []);

  const setLenderOffers = useCallback((offers: LenderOffer[]) => {
    setState((prev) => ({
      ...prev,
      lenderOffers: offers,
      loanStatus: "shopping",
    }));
  }, []);

  const selectOffer = useCallback((offer: LenderOffer) => {
    setState((prev) => ({
      ...prev,
      selectedOffer: offer,
      loanStatus: "selected",
    }));
  }, []);

  const setLoanStatus = useCallback((status: LoanStatus) => {
    setState((prev) => ({ ...prev, loanStatus: status }));
  }, []);

  const setWhatIfScenario = useCallback(
    (scenario: Partial<UnderwritingPacket> | null) => {
      setState((prev) => ({ ...prev, whatIfScenario: scenario }));
    },
    []
  );

  const addDocument = useCallback((document: Document) => {
    setState((prev) => ({
      ...prev,
      documents: [...prev.documents, document],
    }));
  }, []);

  const updateDocument = useCallback((id: string, updates: Partial<Document>) => {
    setState((prev) => ({
      ...prev,
      documents: prev.documents.map((doc) =>
        doc.id === id ? { ...doc, ...updates } : doc
      ),
    }));
  }, []);

  const deleteDocument = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      documents: prev.documents.filter((doc) => doc.id !== id),
    }));
  }, []);

  const shareDocumentWithLender = useCallback((documentId: string, lenderName: string) => {
    setState((prev) => ({
      ...prev,
      documents: prev.documents.map((doc) =>
        doc.id === documentId
          ? { ...doc, sharedWith: [...(doc.sharedWith || []), lenderName] }
          : doc
      ),
    }));
  }, []);

  const addDocumentRequest = useCallback((request: DocumentRequest) => {
    setState((prev) => ({
      ...prev,
      documentRequests: [...prev.documentRequests, request],
    }));
  }, []);

  const fulfillDocumentRequest = useCallback((requestId: string, documentId: string) => {
    setState((prev) => ({
      ...prev,
      documentRequests: prev.documentRequests.map((req) =>
        req.id === requestId ? { ...req, fulfilled: true, documentId } : req
      ),
    }));
  }, []);

  const reset = useCallback(() => {
    setState(initialState);
  }, []);

  const value: AppContextType = {
    state,
    setUserProfile,
    selectPersona,
    giveConsent,
    selectProperty,
    clearProperty,
    generateUnderwritingPacket,
    updateRiskMetrics,
    setLenderOffers,
    selectOffer,
    setLoanStatus,
    setWhatIfScenario,
    addDocument,
    updateDocument,
    deleteDocument,
    shareDocumentWithLender,
    addDocumentRequest,
    fulfillDocumentRequest,
    reset,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}

