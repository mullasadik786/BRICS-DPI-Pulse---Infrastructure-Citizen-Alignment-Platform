export type BricsCountry =
  | "All BRICS+"
  | "Brazil"
  | "Russia"
  | "India"
  | "China"
  | "South Africa"
  | "UAE"
  | "Egypt"
  | "Ethiopia"
  | "Iran";

export type InfrastructureSector =
  | "All Sectors"
  | "Clean Water & Sanitation"
  | "Clean Energy & Microgrids"
  | "Digital Connectivity & Telecom"
  | "Transport & Urban Mobility"
  | "Healthcare DPI & Cold-chain"
  | "Flood & Climate Resilience"
  | "Public Education & Skills";

export type FeedbackChannel =
  | "Voice / Multilingual IVR"
  | "SMS / USSD Rural Relay"
  | "Citizen DPI Mobile Portal"
  | "Community Town Hall Sync"
  | "Messaging Bot (WhatsApp/Telegram)";

export type IssueStatus =
  | "Under AI Triage"
  | "Clustered in Policy Gap"
  | "Included in DPI Tender"
  | "Active Construction"
  | "Citizen Verified & Resolved";

export interface CitizenFeedback {
  id: string;
  citizenName?: string;
  country: BricsCountry;
  region: string;
  coordinates: [number, number]; // [lat, lng]
  rawText: string;
  originalLanguage: string;
  translatedEnglish: string;
  channel: FeedbackChannel;
  timestamp: string;
  category: string;
  urgencyScore: number; // 1 - 100
  urgencyLevel: "Critical" | "High" | "Medium" | "Low";
  sentiment: string;
  status: IssueStatus;
  upvotes: number;
  verifiedCitizenCount: number;
  estimatedBeneficiaries: number;
  recommendedDpiBlueprint: string;
  actionableRecommendation?: string;
  extractedKeywords: string[];
}

export interface InfrastructureProject {
  id: string;
  title: string;
  country: BricsCountry;
  region: string;
  sector: string;
  allocatedBudgetUSD: number; // in USD millions
  spendingType: "Traditional Legacy Contract" | "Digital Public Infrastructure (DPI)" | "Hybrid Civil-Digital";
  status: "Proposed" | "Budget Approved" | "Procurement" | "Active Execution" | "Delivered";
  citizenAlignmentScore: number; // 0 - 100
  beneficiaryTarget: number;
  completionDate: string;
  verifiedMilestones: {
    title: string;
    completed: boolean;
    date: string;
  }[];
  crossBricsPartner?: string;
  leadMinistry: string;
  dpiStackUsed?: string;
}

export interface DpiBlueprint {
  id: string;
  title: string;
  originCountry: BricsCountry;
  category: string;
  architectureStack: string[];
  costSavingsPercentage: number;
  openStandard: string;
  deployedInCount: number;
  description: string;
  keyFeatures: string[];
  sampleDeployment: string;
}

export interface GapItem {
  gapName: string;
  severity: string;
  citizenDemandVolume: string;
  currentBudgetStatus: string;
  impactRisk: string;
}

export interface GapAnalysisResult {
  alignmentScore: number;
  misalignmentSeverity: string;
  topInfrastructureGaps: GapItem[];
  strategicRecommendations: string[];
  dpiOpportunityIndex: string;
  crossBricsBlueprintSharing: string;
}

export interface AllocationBreakdownItem {
  sector: string;
  allocatedAmountMillions: number;
  percentage: number;
  keyDeliverable: string;
  citizenDemandMatch: string;
}

export interface SimulationResult {
  projectedCitizensBenefited: string;
  projectedEconomicMultiplier: string;
  costPerCitizenReductionPercent: number;
  carbonOffsetMetricTonnes: string;
  allocationBreakdown: AllocationBreakdownItem[];
  summaryRationale: string;
}

// 1. Data-Driven Budget Allocation Types
export interface RegionalBudgetDemand {
  region: string;
  country: BricsCountry;
  flag: string;
  requestCount: number; // in thousands (e.g. 15.9 for 15,900)
  requestExactCount: number; // 15900
  populationEst: string;
  primaryDeficit: string;
  recommendedDpi: string;
  economicMultiplier: string;
}

export interface CalculatedRegionalBudget {
  region: string;
  country: BricsCountry;
  flag: string;
  requestCount: number;
  sharePercent: number; // e.g. 37.95%
  allocatedUSD: number; // in Billions USD
  allocatedFormatted: string; // e.g. "$417.42B"
  perCitizenInvestment: string;
  keyPrioritySector: string;
  dpiProjectedROI: string;
}

// 2. Risk Matrix Types
export type RiskLevel = "High" | "Medium" | "Low";
export type RiskCategory = "Geopolitical" | "Environmental" | "Technical" | "Regulatory";

export interface ProjectRiskItem {
  id: string;
  projectName: string;
  region: string;
  country: BricsCountry;
  currentPhase:
    | "Proposed"
    | "Procurement"
    | "Active Construction"
    | "Active Execution"
    | "Active Deployment"
    | "Public Consultation"
    | "Feasibility Study"
    | "Delivered"
    | string;
  budgetUSD: string;
  primaryBottleneck: string;
  riskCategory: RiskCategory;
  riskLevel: RiskLevel;
  riskScore: number; // 1 - 100
  concreteMitigationStrategy: string;
  sovereignSafeguard: string;
  contingencyTimeframe: string;
}

// 3. Policy Alignment Types
export interface PolicyComplianceItem {
  id: string;
  projectName: string;
  country: BricsCountry;
  sector: string;
  sovereigntyAlignmentScore: number; // 0 - 100
  greenEnergyScore: number; // 0 - 100
  interoperabilityScore: number; // 0 - 100
  complianceStatus: "Full Compliance" | "Partial Compliance" | "Audit Required";
  dataSovereigntyChecklist: {
    rule: string;
    status: "Compliant" | "Pending" | "Non-Compliant";
    detail: string;
  }[];
  greenEnergyChecklist: {
    rule: string;
    status: "Compliant" | "Pending" | "Non-Compliant";
    detail: string;
  }[];
  bricsFrameworkChecklist: {
    rule: string;
    status: "Compliant" | "Pending" | "Non-Compliant";
    detail: string;
  }[];
}

// 4. Predictive Impact & 12-Month Social ROI Types
export interface MonthlyRoiProjection {
  month: number;
  monthName: string;
  quarter: string; // "Q1", "Q2", "Q3", "Q4"
  baselineRoiPercent: number;
  projectedSocialRoiPercent: number;
  deltaGainPercent: number;
  guangdongRoiPercent: number;
  maharashtraRoiPercent: number;
  saoPauloRoiPercent: number;
  gautengRoiPercent: number;
  cumulativeBeneficiariesM: number;
  capitalEfficiencyPct: number;
  co2OffsetKiloTonnes: number;
  milestoneKey?: string;
  milestoneDesc?: string;
}

export interface PredictiveImpactSummary {
  totalBudgetBillions: number;
  startingRoiPercent: number;
  endMonthRoiPercent: number;
  netSocialRoiIncreasePercent: number;
  totalBeneficiariesReachedM: number;
  capitalMisallocationReductionPct: number;
  publicValueGeneratedUSD: string;
}

// 5. Geo-Spatial Node
export interface GeoSpatialNode {
  id: string;
  name: string;
  teluguName?: string;
  country: BricsCountry;
  region: string;
  coordinates: [number, number]; // [lat, lng]
  mapX: number; // percentage 0-100 on SVG world map
  mapY: number; // percentage 0-100 on SVG world map
  sector: string;
  allocatedBudgetBillionUSD: number;
  activeStatus: "Operational" | "Construction" | "Telemetry Testing" | "Under Review";
  sensorHealthScore: number; // 0-100
  telemetryActiveDevices: number;
  directCitizenBeneficiariesM: number;
  liveStatusMessage: string;
  fiveYearJobEstimateLakhs: number;
  fiveYearGdpGrowthPercent: number;
  escrowTxId: string;
}

// 6. AI Predictive Maintenance Alert
export interface PredictiveMaintenanceAlert {
  id: string;
  projectId: string;
  projectName: string;
  location: string;
  component: string;
  riskSeverity: "Critical" | "High" | "Moderate" | "Low";
  failureProbabilityPct: number;
  predictedFailureWindowDays: number;
  estimatedCostOfNeglectUSD: string;
  preventativeActionCostUSD: string;
  aiDiagnosticRationale: string;
  teluguRationale?: string;
  recommendedIntervention: string;
  rebalanceCandidateFundBillionUSD: number;
  status: "Active Alert" | "Auto-Mitigated" | "Dispatched Engineers" | "Resolved";
}

// 7. Blockchain Escrow Transaction Record
export interface BlockchainEscrowRecord {
  txId: string;
  blockNumber: number;
  timestamp: string;
  country: BricsCountry;
  projectName: string;
  recipientEntity: string;
  allocatedUSD: string;
  cryptographicHash: string;
  merkleProofVerified: boolean;
  escrowStatus: "Locked in Multi-Sig" | "Phase 1 Released" | "Phase 2 Milestone Verified" | "Fully Disbursed";
  consensusSignatures: string[];
  smartContractAddress: string;
}

// 8. 5-Year Macroeconomic & Job Creation Forecast (2026-2030)
export interface FiveYearMacroProjection {
  year: number;
  guangdongGdpGrowthPct: number;
  guangdongJobsLakhs: number;
  maharashtraGdpGrowthPct: number;
  maharashtraJobsLakhs: number;
  saoPauloGdpGrowthPct: number;
  saoPauloJobsLakhs: number;
  gautengGdpGrowthPct: number;
  gautengJobsLakhs: number;
  totalCumulativeJobsLakhs: number;
  averageGdpBoostPct: number;
  aggregatePublicValueBillionsUSD: number;
}

// 9. Citizen Sentiment & Feedback NLP Triage
export interface CitizenSentimentInsight {
  totalAnalyzed: number;
  positiveConstructivePct: number;
  urgentGrievancePct: number;
  policySuggestionPct: number;
  regionalSentimentIndex: {
    region: string;
    positiveScore: number;
    topConcern: string;
    topPraise: string;
  }[];
  topIdentifiedThemes: {
    theme: string;
    count: number;
    urgencyWeight: number;
    sentiment: "positive" | "negative" | "neutral";
  }[];
}

