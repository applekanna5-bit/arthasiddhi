import type { FinancialRuleSet } from "./types";

export type TaxSlab = { upTo: number | null; rate: number };
export type IncomeTaxRules = {
  maximumSupportedIncome: number;
  cessRate: number;
  newRegime: { slabs: TaxSlab[]; rebateIncomeLimit: number; maximumRebate: number; marginalReliefAboveRebateLimit: boolean };
  oldRegime: {
    slabsByAge: Record<"below-60" | "60-to-below-80" | "80-or-above", TaxSlab[]>;
    rebateIncomeLimit: number;
    maximumRebate: number;
  };
};

export const incomeTaxRuleSet: FinancialRuleSet<IncomeTaxRules> = {
  id: "income-tax-tax-year-2026-27",
  label: "Income Tax — Tax Year 2026–27",
  effectivePeriod: "Tax Year 2026–27 (FY 2026–27)",
  periodLabels: [{ label: "Applicable Tax Year", value: "Tax Year 2026–27" }, { label: "Corresponding Financial Year", value: "FY 2026–27" }],
  lastVerified: "2026-09-12",
  rules: {
    maximumSupportedIncome: 5_000_000,
    cessRate: 4,
    newRegime: {
      slabs: [{ upTo: 400_000, rate: 0 }, { upTo: 800_000, rate: 5 }, { upTo: 1_200_000, rate: 10 }, { upTo: 1_600_000, rate: 15 }, { upTo: 2_000_000, rate: 20 }, { upTo: 2_400_000, rate: 25 }, { upTo: null, rate: 30 }],
      rebateIncomeLimit: 1_200_000,
      maximumRebate: 60_000,
      marginalReliefAboveRebateLimit: true,
    },
    oldRegime: {
      slabsByAge: {
        "below-60": [{ upTo: 250_000, rate: 0 }, { upTo: 500_000, rate: 5 }, { upTo: 1_000_000, rate: 20 }, { upTo: null, rate: 30 }],
        "60-to-below-80": [{ upTo: 300_000, rate: 0 }, { upTo: 500_000, rate: 5 }, { upTo: 1_000_000, rate: 20 }, { upTo: null, rate: 30 }],
        "80-or-above": [{ upTo: 500_000, rate: 0 }, { upTo: 1_000_000, rate: 20 }, { upTo: null, rate: 30 }],
      },
      rebateIncomeLimit: 500_000,
      maximumRebate: 12_500,
    },
  },
  sources: [
    { title: "Finance Act, 2026", authority: "Ministry of Law and Justice, Government of India", effectiveFrom: "2026-04-01", reference: "https://www.incometaxindia.gov.in/documents/d/guest/finance-act-2026-pdf-1", sourceType: "official", accessedAt: "2026-08-23" },
    { title: "Income-tax Act, 2025 — section 202: new tax regime", authority: "Income Tax Department", effectiveFrom: "2026-04-01", reference: "https://www.incometaxindia.gov.in/w/section-202-78", sourceType: "official", accessedAt: "2026-08-23" },
    { title: "Income-tax Act, 2025 — section 156: resident-individual rebate and marginal relief", authority: "Income Tax Department", effectiveFrom: "2026-04-01", reference: "https://www.incometaxindia.gov.in/Documents/Act/Income-tax-Act-2025.pdf", sourceType: "official", accessedAt: "2026-08-23" },
    { title: "Budget 2026 FAQs — slabs, rebate, marginal relief and special-rate income", authority: "Income Tax Department", reference: "https://incometaxindia.gov.in/Documents/Budget2026/FAQs-Budget-2026.pdf", sourceType: "official", accessedAt: "2026-08-23" },
    { title: "Memorandum explaining the provisions of the Finance Bill, 2026", authority: "Ministry of Finance", reference: "https://www.indiabudget.gov.in/doc/memo.pdf", sourceType: "official", accessedAt: "2026-08-23" },
  ],
};

export type GstRules = { minimumRate: number; maximumRate: number; presets: number[] };

export type PpfRules = {
  schemeName: string;
  minimumAnnualContribution: number;
  maximumAnnualContribution: number;
  maturityYearsFromEndOfOpeningYear: number;
  extensionBlockYears: number;
  extensionOptionDeadlineYears: number;
  interestEligibleBalanceFromDay: number;
  interestCreditedAnnually: boolean;
};

export const ppfRuleSet: FinancialRuleSet<PpfRules> = {
  id: "ppf-scheme-2019-amended-2020",
  label: "Public Provident Fund Scheme, 2019 (as amended in 2020)",
  effectivePeriod: "Public Provident Fund Scheme, 2019, as amended by G.S.R. 290(E) dated 5 May 2020",
  periodLabels: [{ label: "Applicable scheme", value: "Public Provident Fund Scheme, 2019 (as amended in 2020)" }],
  lastVerified: "2026-08-20",
  rules: {
    schemeName: "Public Provident Fund Scheme, 2019",
    minimumAnnualContribution: 500,
    maximumAnnualContribution: 150_000,
    maturityYearsFromEndOfOpeningYear: 15,
    extensionBlockYears: 5,
    extensionOptionDeadlineYears: 1,
    interestEligibleBalanceFromDay: 5,
    interestCreditedAnnually: true,
  },
  sources: [
    { title: "Public Provident Fund Scheme, 2019", authority: "National Savings Institute, Ministry of Finance", reference: "https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=169", sourceType: "official", accessedAt: "2026-08-20" },
    { title: "Public Provident Fund Scheme, 2019 — scheme text", authority: "National Savings Institute, Ministry of Finance", reference: "https://www.nsiindia.gov.in/writereaddata/SchemeRules/PublicProvidentFundSchemeRule.pdf", sourceType: "official", accessedAt: "2026-08-20" },
    { title: "Acts and Rules Governing Small Savings Schemes", authority: "Department of Economic Affairs, Ministry of Finance", reference: "https://dea.gov.in/budget-division/477", sourceType: "official", accessedAt: "2026-08-20" },
    { title: "Government Savings Promotion General Rules, 2018", authority: "Department of Economic Affairs, Ministry of Finance", reference: "https://dea.gov.in/budget-division/government-savings-promotion-general-rules-2018", sourceType: "official", accessedAt: "2026-08-20" },
  ],
};

export const gstRuleSet: FinancialRuleSet<GstRules> = {
  id: "gst-generic-arithmetic-2026-08",
  label: "GST generic arithmetic rules",
  effectivePeriod: "Generic GST arithmetic; presets are illustrative, not a current statutory rate schedule",
  lastVerified: "2026-08-16",
  rules: { minimumRate: 0, maximumRate: 100, presets: [0, 5, 18, 40] },
  sources: [{ title: "GST rates portal (CBIC directory)", authority: "Central Board of Indirect Taxes and Customs", reference: "https://cbic-gst.gov.in/gst-goods-services-rates.html", sourceType: "official", accessedAt: "2027-01-01" }],
};

export type EpfRules = {
  schemeIdentity: string;
  pensionSchemeIdentity: string;
  standardEmployeeRate: number;
  standardEmployerRate: number;
  qualifyingReducedRate: number;
  epsDiversionRate: number;
  epsWageCeiling: number;
  higherWageContributionRequiresJointRequest: boolean;
  employerNeedNotMatchVoluntaryExcess: boolean;
  internationalWorkerLegalStatus: "judicially-contested";
  defaultInterestRate: number;
  approvedInterestPeriod: string;
  approvedInterestRate: number;
  recommendedInterestPeriod: string;
  recommendedInterestRate: number;
  recommendedInterestStatus: "approved-by-epfo-circular";
};
export const epfRuleSet: FinancialRuleSet<EpfRules> = {
  id: "epf-schemes-contributions-2026-08",
  label: "EPF and EPS ordinary contribution projection — 2026 scheme context",
  effectivePeriod: "Ordinary forward-looking EPS allocation uses the ₹25,000 ceiling effective 17 September 2026; contribution ceiling and EPS rounding verified against official scheme and Gazette texts on 29 December 2026. Other assumptions retain their earlier verification context.",
  periodLabels: [
    { label: "Earlier government-approved EPF interest", value: "8.25% for FY 2024–25" },
    { label: "FY 2025–26 status", value: "EPFO confirmed 8.25% for FY 2025–26 in circular 2519 dated 1 July 2026. Future rates may differ." },
  ],
  lastVerified: "2026-08-28",
  rules: {
    schemeIdentity: "Employees’ Provident Funds Scheme, 2026 (ordinary projection; historical provisions excluded)",
    pensionSchemeIdentity: "Employees’ Pension Scheme, 2026",
    standardEmployeeRate: 12,
    standardEmployerRate: 12,
    qualifyingReducedRate: 10,
    epsDiversionRate: 8.33,
    epsWageCeiling: 25_000,
    higherWageContributionRequiresJointRequest: true,
    employerNeedNotMatchVoluntaryExcess: true,
    internationalWorkerLegalStatus: "judicially-contested",
    defaultInterestRate: 8.25,
    approvedInterestPeriod: "FY 2025–26",
    approvedInterestRate: 8.25,
    recommendedInterestPeriod: "FY 2025–26",
    recommendedInterestRate: 8.25,
    recommendedInterestStatus: "approved-by-epfo-circular",
  },
  sources: [
    { title: "Employees’ Pension Scheme, 2026 — G.S.R. 527(E), paragraphs 4 and 7", authority: "EPFO training institute", reference: "https://pdunass.epfo.gov.in/wp-content/uploads/pdunass-documents/research/e-resources/labour-codes/schemes-2026/eps-scheme-2026.pdf", sourceType: "official", accessedAt: "2026-12-29", effectiveFrom: "2026-06-29" },
    { title: "Employees’ Provident Funds Scheme, 2026 — G.S.R. 525(E), paragraph 42", authority: "EPFO training institute", reference: "https://pdunass.epfo.gov.in/wp-content/uploads/pdunass-documents/research/e-resources/labour-codes/schemes-2026/epf-scheme-2026.pdf", sourceType: "official", accessedAt: "2026-12-29", effectiveFrom: "2026-06-29" },
    { title: "Official Gazette S.O. 5109(E) — revised Chapter III wage ceiling", authority: "Ministry of Labour & Employment", reference: "https://www.labour.gov.in/static/uploads/2026/09/2b0f1dbbd3769fc388416186ec145328.pdf", sourceType: "official", accessedAt: "2026-12-29", effectiveFrom: "2026-09-17" },
    { title: "EPFO State Profile 2026 — current approved EPF interest and ordinary EPS contribution context", authority: "Employees’ Provident Fund Organisation", reference: "https://pdunass.epfo.gov.in/wp-content/uploads/pdunass-documents/research/key-documents/state-profile-2026.pdf#page=12", sourceType: "official", accessedAt: "2026-12-29" },
    { title: "EPFO clarification on the current approved interest rate and the revised wage ceiling", authority: "Press Information Bureau", reference: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2311968&lang=2&reg=48", sourceType: "official", accessedAt: "2026-12-29" },
    { title: "Additional labour-code FAQs, 22 December 2026 — revised wage ceiling, contribution and membership context", authority: "Ministry of Labour & Employment", reference: "https://www.labour.gov.in/static/uploads/2026/12/c04cb2d8b2c5c0cf867ffa37f23f7f43.pdf", sourceType: "official", accessedAt: "2026-12-29" },
    { title: "Employees’ Pension Scheme, 2026 — EPFO training institute scheme index", authority: "EPFO training institute", reference: "https://pdunass.epfo.gov.in/research.html", sourceType: "official", accessedAt: "2026-12-16" },
    { title: "EPFO clarification on revised ordinary employer EPS contribution", authority: "Press Information Bureau", reference: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2314111&lang=1&reg=3", sourceType: "official", accessedAt: "2026-12-16", effectiveFrom: "2026-09-17" },
    { title: "Ministry of Labour November 2026 FAQ — revised PF wage ceiling effective 17 September 2026", authority: "Ministry of Labour & Employment", reference: "https://www.labour.gov.in/static/uploads/2026/11/da640b1558a315e81e22ce5ac12f463f.pdf", sourceType: "official", accessedAt: "2026-11-21" },
    { title: "Employees' Provident Fund Scheme — 12% contribution and ₹15,000 wage context", authority: "Ministry of Labour & Employment, Press Information Bureau", reference: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1944361&lang=2&reg=48", sourceType: "official", accessedAt: "2026-08-28" },
    { title: "Employees' Pension Scheme — 8.33% employer allocation and ₹15,000 context", authority: "Ministry of Labour & Employment", reference: "https://www.labour.gov.in/static/uploads/2025/06/234a069a1beae3e3f9c3e8cc9ea69b1a.pdf", sourceType: "official", accessedAt: "2026-08-28" },
    { title: "Delhi High Court judgment on EPF Scheme paragraph 83 and ordinary contribution provisions", authority: "High Court of Delhi", reference: "https://delhihighcourt.nic.in/app/showFileJudgment/68304112025CW29412012_155558.pdf", sourceType: "official", accessedAt: "2026-08-28" },
    { title: "Supreme Court cause list — LG Electronics India Limited v. Union of India and others", authority: "Supreme Court of India", reference: "https://api.sci.gov.in/jonew/cl/2026-03-12/M_J_1.pdf", sourceType: "official", accessedAt: "2026-08-28" },
    { title: "Central Government approval of 8.25% EPF interest for FY 2024–25", authority: "Ministry of Labour & Employment, Press Information Bureau", reference: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2209767&lang=1&reg=1", sourceType: "official", accessedAt: "2026-08-28", effectiveFrom: "2024-04-01", effectiveTo: "2025-03-31" },
    { title: "EPFO circular 2519 of 1 July 2026 and Ministry approval of 17 June 2026 — FY 2025–26 interest", authority: "Employees’ Provident Fund Organisation", reference: "https://pmvbry-cdn.epfindia.gov.in/wp-content/uploads/2026/12/Circular_ROI_01072026.pdf", sourceType: "official", accessedAt: "2027-01-01", effectiveFrom: "2025-04-01", effectiveTo: "2026-03-31" },
    { title: "Central Board recommends 8.25% EPF interest for FY 2025–26", authority: "Ministry of Labour & Employment, Press Information Bureau", reference: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2234502&lang=1&reg=3", sourceType: "official", accessedAt: "2026-08-22" },
  ],
};

export type NpsRules = {
  subscriberModel: "all-citizen";
  regulationTitle: string;
  minimumCurrentAge: number;
  maximumRetirementAge: number;
  minimumAnnuityAllocation: number;
  maximumAnnuityAllocation: number;
  normalExit: { fullWithdrawalThreshold: number; intermediateCorpusThreshold: number; maximumDirectLumpSumInIntermediateBand: number; maximumLumpSumAllocation: number; minimumAnnuityAllocation: number };
  prematureExit: { fullWithdrawalThreshold: number; maximumLumpSumAllocation: number; minimumAnnuityAllocation: number };
};
export const npsRuleSet: FinancialRuleSet<NpsRules> = {
  id: "nps-all-citizen-exits-2026-07",
  label: "NPS All Citizen Model under current exit regulations",
  effectivePeriod: "PFRDA Exits and Withdrawals Regulations, 2015, last amended 20 July 2026",
  periodLabels: [{ label: "Applicable regulation", value: "PFRDA Exits and Withdrawals Regulations, 2015 (last amended 20 July 2026)" }],
  lastVerified: "2026-08-22",
  rules: {
    subscriberModel: "all-citizen",
    regulationTitle: "PFRDA Exits and Withdrawals Regulations, 2015, last amended 20 July 2026",
    minimumCurrentAge: 18,
    maximumRetirementAge: 85,
    minimumAnnuityAllocation: 20,
    maximumAnnuityAllocation: 100,
    normalExit: { fullWithdrawalThreshold: 800_000, intermediateCorpusThreshold: 1_200_000, maximumDirectLumpSumInIntermediateBand: 600_000, maximumLumpSumAllocation: 80, minimumAnnuityAllocation: 20 },
    prematureExit: { fullWithdrawalThreshold: 500_000, maximumLumpSumAllocation: 20, minimumAnnuityAllocation: 80 },
  },
  sources: [
    { title: "NPS All Citizen Model", authority: "Pension Fund Regulatory and Development Authority", reference: "https://www.pfrda.org.in/en/schemes/national-pension-system/nps-for-all-citizen-models", sourceType: "official", accessedAt: "2026-08-22" },
    { title: "PFRDA Exits and Withdrawals Regulations, 2015, last amended 20 July 2026", authority: "Pension Fund Regulatory and Development Authority", reference: "https://www.pfrda.org.in/w/pension-fund-regulatory-and-development-authority-exits-and-withdrawals-under-the-national-pension-system-regulations-2015-last-amended-on-20th-july-2026-.", sourceType: "official", accessedAt: "2026-08-22", effectiveFrom: "2026-07-20" },
    { title: "All Citizen Model exits and withdrawals FAQ, updated March 2026", authority: "Pension Fund Regulatory and Development Authority", reference: "https://www.pfrda.org.in/documents/33652/676426/Exits%2Band%2BWithdrawals%2Bunder%2BNPS%2Bfor%2BAll%2BCitizen%2BModel%2B%281%29.pdf", sourceType: "official", accessedAt: "2026-08-22" },
  ],
};

export type GratuityRules = {
  framework: string;
  commencementDate: string;
  ordinaryMonthlyRatedNumerator: number;
  ordinaryMonthlyRatedDenominator: number;
  additionalMonthsMustExceed: number;
  generalContinuousServiceYears: number;
  deathException: boolean;
  disablementException: boolean;
  fixedTermContext: string;
  statutoryCeiling: number;
  wageDefinitionContext: string;
  specialCasesExcludedFromCalculator: readonly string[];
  betterTermsMayApply: boolean;
};

export const gratuityRuleSet: FinancialRuleSet<GratuityRules> = {
  id: "gratuity-social-security-code-2025-11",
  label: "Code on Social Security, 2020 — gratuity framework",
  effectivePeriod: "Gratuity provisions operative from 21 November 2025",
  periodLabels: [{ label: "Operative framework", value: "Code on Social Security, 2020, effective for gratuity from 21 November 2025" }],
  lastVerified: "2026-08-22",
  rules: {
    framework: "Code on Social Security, 2020",
    commencementDate: "2025-11-21",
    ordinaryMonthlyRatedNumerator: 15,
    ordinaryMonthlyRatedDenominator: 26,
    additionalMonthsMustExceed: 6,
    generalContinuousServiceYears: 5,
    deathException: true,
    disablementException: true,
    fixedTermContext: "Special eligibility and pro-rata treatment apply; current Ministry guidance identifies one year under the fixed-term contract.",
    statutoryCeiling: 2_000_000,
    wageDefinitionContext: "Use wages under the operative Code and applicable employment context; the amount is not universally identical to basic salary, gross salary, CTC or take-home pay.",
    specialCasesExcludedFromCalculator: ["piece-rated", "seasonal", "fixed-term-pro-rata", "death-or-disablement-specific", "forfeiture", "enhanced-employer-terms", "tax"],
    betterTermsMayApply: true,
  },
  sources: [
    { title: "Code on Social Security, 2020 — Gazette text including section 53", authority: "Ministry of Labour & Employment, Government of India", reference: "https://www.labour.gov.in/static/uploads/2025/07/b0620548445580767b5c0d18c95c26f7.pdf", sourceType: "official", accessedAt: "2026-08-28", effectiveFrom: "2025-11-21" },
    { title: "Key provisions under the Code on Social Security, 2020", authority: "Ministry of Labour & Employment", reference: "https://www.labour.gov.in/static/uploads/2026/03/d70bb9f7e87ec48bd64fde40329f9c09.pdf", sourceType: "official", accessedAt: "2026-08-22", effectiveFrom: "2025-11-21" },
    { title: "FAQs on Labour Codes", authority: "Ministry of Labour & Employment", reference: "https://labour.gov.in/sites/default/files/faqs_on_labour_codes.pdf", sourceType: "official", accessedAt: "2026-08-22" },
    { title: "Additional FAQs on Labour Codes", authority: "Ministry of Labour & Employment", reference: "https://www.labour.gov.in/static/uploads/2026/03/a4ccf4c6d97c4f1f36a6d83f8c64213d.pdf", sourceType: "official", accessedAt: "2026-08-22" },
    { title: "Gratuity exemption ceiling notification context", authority: "Income Tax Department", reference: "https://www.incometaxindia.gov.in/w/what-is-the-effective-date-of-enhancement-of-limit-of-gratuity-from-rs-10-lakh-to-20-lakh-for-purpose-of-tax-exemption-computation-under-section-10-10-ii-", sourceType: "official", accessedAt: "2026-08-22", effectiveFrom: "2018-03-29" },
  ],
};

export const dicgcRuleSet = {
  id: "dicgc-deposit-insurance-2026-10",
  label: "DICGC deposit insurance",
  effectivePeriod: "DICGC deposit-insurance rules verified on 2 October 2026",
  lastVerified: "2026-10-02",
  rules: { coverageCeilingRupees: 500_000, includesPrincipalAndInterest: true, aggregationBasis: "per depositor per bank in the same right and capacity" },
  sources: [
      { title: "FAQs — coverage, aggregation, joint accounts and claims", authority: "Deposit Insurance and Credit Guarantee Corporation", reference: "https://www.dicgc.org.in/FAQs", sourceType: "official", accessedAt: "2026-10-02" },
      { title: "A Guide to Deposit Insurance", authority: "Deposit Insurance and Credit Guarantee Corporation", reference: "https://www.dicgc.org.in/guide-to-deposit-insurance", sourceType: "official", accessedAt: "2026-10-02" },
      { title: "DICGC Information Booklet", authority: "Deposit Insurance and Credit Guarantee Corporation", reference: "https://www.dicgc.org.in/sites/default/files/2025-02/dicgc-information-booklet.pdf", sourceType: "official", accessedAt: "2026-10-02" },
      { title: "List of Insured Banks", authority: "Deposit Insurance and Credit Guarantee Corporation", reference: "https://www.dicgc.org.in/insured-banks", sourceType: "official", accessedAt: "2026-10-02" },
    ],
} satisfies FinancialRuleSet<{ coverageCeilingRupees: number; includesPrincipalAndInterest: boolean; aggregationBasis: string }>;

// Shared content-only facts: no calculator consumes this rule set. Read the
// official archived consolidated HTML with the later effective amendments;
// the challenged 153MD.PDF is not a verified source.
export const domesticDepositRuleSet = {
  id: "rbi-commercial-bank-domestic-deposits-2026-10",
  label: "RBI commercial-bank domestic term deposits",
  effectivePeriod: "Ordinary resident domestic rupee FD/RD; RBI commercial-bank framework with amendments effective by 1 October 2026",
  lastVerified: "2026-10-03",
  rules: {
    applicability: "Ordinary resident domestic rupee term deposits at commercial banks within paragraph 4; excludes foreign-branch operations",
    excludedContexts: ["Regional Rural Banks", "Small Finance Banks", "Payments Banks", "Local Area Banks", "co-operative banks", "NRE", "NRO", "FCNR(B)", "foreign-branch operations"],
    termDepositIncludesRecurringDeposit: true,
    ordinaryUnpaidMaturityInterest: "Lower of applicable savings-account rate and contracted rate on matured term deposit; paragraph 16",
    overdueRenewalFramework: "Paragraph 15 subject to paragraph 7, including approved bank interest-rate policy",
    prematureWithdrawalRate: "Rate applicable to amount and actual period held, not contracted rate; paragraph 11(1)",
    prematurePenaltyPolicy: "Board or delegated Board committee approved policy; paragraph 22",
    penaltyDisclosure: "Components disclosed at acceptance; otherwise no penalty; paragraph 23",
  },
  sources: [
    { title: "Commercial Banks – Interest Rate on Deposits Directions, 2025 — current version landing page (1 October 2026)", authority: "Reserve Bank of India", reference: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13157", sourceType: "official", accessedAt: "2026-10-03" },
    { title: "Original direction (28 November 2025) — commencement, applicability and repeal", authority: "Reserve Bank of India", reference: "https://www.rbi.org.in/Scripts/NotificationPreVersion.aspx?Histid=129&id=13157", sourceType: "official", accessedAt: "2026-10-03" },
    { title: "Consolidated direction (25 August 2026) — paragraphs 6, 7, 11, 15–16 and 22–23; read with subsequent effective amendment", authority: "Reserve Bank of India", reference: "https://www.rbi.org.in/Scripts/NotificationPreVersion.aspx?Histid=324&id=13157", sourceType: "official", accessedAt: "2026-10-03" },
    { title: "First Amendment (17 June 2026) — NRE/FCNR(B) provisions outside this article scope", authority: "Reserve Bank of India", reference: "https://rbi.org.in/scripts/NotificationUser.aspx?Id=13509&Mode=0", sourceType: "official", accessedAt: "2026-10-03", effectiveFrom: "2026-06-17" },
    { title: "Second Amendment (30 July 2026) — disclosure and bulk-deposit changes, effective 1 October 2026", authority: "Reserve Bank of India", reference: "https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13656&Mode=0", sourceType: "official", accessedAt: "2026-10-03", effectiveFrom: "2026-10-01" },
    { title: "Third Amendment (25 August 2026) — temporary NRE/FCNR(B) relaxation period outside this article scope", authority: "Reserve Bank of India", reference: "https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13685&Mode=0", sourceType: "official", accessedAt: "2026-10-03", effectiveFrom: "2026-08-25" },
  ],
} satisfies FinancialRuleSet<{
  applicability: string;
  excludedContexts: string[];
  termDepositIncludesRecurringDeposit: boolean;
  ordinaryUnpaidMaturityInterest: string;
  overdueRenewalFramework: string;
  prematureWithdrawalRate: string;
  prematurePenaltyPolicy: string;
  penaltyDisclosure: string;
}>;

export const financialRuleSets = {
  domesticDeposits: domesticDepositRuleSet,
  dicgc: dicgcRuleSet, incomeTax: incomeTaxRuleSet, ppf: ppfRuleSet, gst: gstRuleSet, epf: epfRuleSet, nps: npsRuleSet, gratuity: gratuityRuleSet } as const;
