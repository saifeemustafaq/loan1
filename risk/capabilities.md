# **Intuit Universal Underwriting & Risk Profiling Platform - POC Capabilities Matrix**

This document outlines the functional capabilities for the **Proof of Concept (POC) / Prototype**.
**Note:** This is a **high-fidelity simulation**. There are no real backend integrations. All data, API calls, and processing steps are mocked to demonstrate the user experience and platform value.

---

## **Status Legend**
- `[ ]` **Pending** - Not started
- `[/]` **In Progress** - Currently being developed
- `[x]` **Completed** - Built and verified
- `[-]` **Future/Deferred** - Planned for later phases

---

## **1. Identity & Onboarding (The Entry Point)**
*Goal: Simulate a seamless identification process to capture user intent.*

| Status | Capability | Description |
| :---: | :--- | :--- |
| [x] | **Mock SSO Login** | A simulated login screen allowing selection of pre-set personas (e.g., "Good Credit User," "Self-Employed User") to bypass real auth. |
| [x] | **Goal Selection Flow** | Interactive onboarding screens where the user selects a goal (e.g., "Buy a Home"). Dynamically adjusts the *mock* data requirements. |
| [x] | **Simulated Consent** | Screens displaying the granular permission requests (OAuth style) to demonstrate the "Value Exchange" UI to stakeholders. |
| [x] | **Mock KYC Check** | A loading state that simulates the time and visual feedback of an identity verification process, always returning "Verified." |

## **2. Mock Data Aggregation (The Raw Material)**
*Goal: Inject pre-defined datasets to simulate the pulling of financial data.*

| Status | Capability | Description |
| :---: | :--- | :--- |
| [x] | **Credit Data Stub (Credit Karma-like)** | Inject static JSON data representing a full credit report (history, score, utilization) based on the selected persona, simulating a Credit Karma-style data pull. |
| [x] | **Tax & Income Stub (TurboTax-like)** | Inject static tax return data (1040/W-2 visuals) to simulate a TurboTax-like income and tax transcript integration. |
| [x] | **Asset & Cashflow Stub (Mint-like)** | Inject mock bank account balances and transaction lists to simulate Mint-style banking aggregation and cashflow analysis. |
| [x] | **MLS Data Stub** | A search bar that accepts any address and returns a pre-defined "Target Property" profile (Price, Taxes, Specs) to simulate an MLS integration. |
| [ ] | **Manual Entry UI** | Functional form fields for users to "correct" or add data, updating the local state risk profile in real-time. |

## **3. Universal Underwriting Core (The Simulation)**
*Goal: Demonstrate the logic and output of the risk engine using local calculations.*

| Status | Capability | Description |
| :---: | :--- | :--- |
| [x] | **DTI Calculation Logic** | Frontend logic that calculates Debt-to-Income ratio in real-time based on the injected mock data. |
| [x] | **Asset Analysis Logic** | Frontend logic that compares "Cash Available" (from mock assets) vs. "Cash to Close" (from mock property). |
| [x] | **Mock Risk Score** | A simple algorithm to output a "Readiness Score" (0-100) based on the DTI and Credit inputs. |
| [x] | **Loan Capacity Visualizer** | A dynamic slider/graph that changes the "Max Loan Amount" as the user adjusts their mock income or debts. |
| [x] | **Universal Packet Generation UI** | A visual representation (e.g., a "loading" progress bar) that creates a *universal, lender-ready underwriting packet* (mock JSON/schema) and displays a success state, simulating what is sent to multiple lenders. |

## **4. Consumer Dashboard & Navigation (The Experience)**
*Goal: Visualize the financial health and readiness for the user in a persistent app shell.*

| Status | Capability | Description |
| :---: | :--- | :--- |
| [x] | **App Shell & Sidebar** | A persistent sidebar navigation layout that users land on after onboarding. Contains links to Dashboard, Documents, Offers, and Settings. |
| [x] | **Readiness Dashboard** | The main home view showing the synthesized risk profile (DTI, Credit, Assets) with red/green status indicators. |
| [ ] | **"What-If" Simulator** | Interactive UI allowing the user to toggle scenarios (e.g., "What if I pay off this car loan?") to see the score update instantly. |
| [x] | **Document Vault UI** | A comprehensive document management system acting as a secure digital wallet. Upload, organize, share documents with lenders. Features drag-and-drop upload, categorization, status tracking, and secure storage indicators. |
| [x] | **Settings & Preferences** | Complete settings management including profile editing, security controls, connected account management, notification preferences, privacy settings, and data export/deletion options. |

## **5. Marketplace & Rate Shopping (The Demo)**
*Goal: Simulate the interaction with external lenders and the return of offers.*

| Status | Capability | Description |
| :---: | :--- | :--- |
| [x] | **Lender Matching Animation** | A visual "Searching..." state that simulates sending the universal underwriting packet to multiple banks at once. |
| [x] | **Mock Rate Engine** | Generates 3-4 realistic loan offers (Chase, Wells Fargo, etc.) with different rates/terms based on the user's risk score, simulating **real** rate shopping rather than generic estimates. |
| [x] | **Offer Comparison Table** | A working sorting/filtering UI to compare the mock offers by Monthly Payment, APR, etc. |
| [x] | **Pre-Approval Badges** | Visual UI elements showing "High Probability" or "Guaranteed" tags on specific lender cards. |

## **6. Application & Closing (The Happy Path)**
*Goal: Show the end-to-end flow from selection to "funding."*

| Status | Capability | Description |
| :---: | :--- | :--- |
| [x] | **Handoff Simulation** | A transition screen showing "Transferring Data to [Bank Name]..." and a success confirmation. |
| [x] | **Mock Tracker** | A timeline view showing the loan progressing through stages (Underwriting -> Approval -> Funded) with clickable steps to advance state. |
| [x] | **Closing Celebration** | A "Congratulations" screen to signify the end of the user journey. |

## **7. Post-Loan (The Stickiness)**
*Goal: Show future engagement opportunities.*

| Status | Capability | Description |
| :---: | :--- | :--- |
| [ ] | **Refi Alert Mockup** | A notification or dashboard card showing "Rates dropped! You could save $X/mo." |
| [ ] | **Cross-Sell Cards** | UI components suggesting "Home Insurance" or "Move-in Services" relevant to the new home. |
