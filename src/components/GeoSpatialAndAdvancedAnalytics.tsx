import React, { useState } from "react";
import {
  GeoSpatialNode,
  PredictiveMaintenanceAlert,
  BlockchainEscrowRecord,
  FiveYearMacroProjection,
  CitizenSentimentInsight,
  BricsCountry,
} from "../types";
import { BricsFlagIcon } from "./BricsFlagIcon";
import {
  Globe,
  MapPin,
  ShieldCheck,
  AlertTriangle,
  Zap,
  TrendingUp,
  Cpu,
  Lock,
  CheckCircle2,
  Users,
  Briefcase,
  Layers,
  Copy,
  Check,
  Sparkles,
  RefreshCw,
  Search,
  ExternalLink,
  ChevronRight,
  Activity,
  Radio,
  Sliders,
  DollarSign,
  HeartHandshake,
  MessageSquare,
  Wrench,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import confetti from "canvas-confetti";

// 7 Geo-Spatial Live Project Nodes across BRICS
const GEO_SPATIAL_NODES: GeoSpatialNode[] = [
  {
    id: "node-guangdong",
    name: "Guangdong Smart Grid & Industrial Hub",
    teluguName: "గ్వాంగ్‌డాంగ్ స్మార్ట్ గ్రిడ్ & ఇండస్ట్రియల్ హబ్",
    country: "China",
    region: "Guangdong Province, Greater Bay Area",
    coordinates: [23.13, 113.26],
    mapX: 78.5,
    mapY: 42.0,
    sector: "Clean Energy & Microgrids",
    allocatedBudgetBillionUSD: 417.4,
    activeStatus: "Operational",
    sensorHealthScore: 96,
    telemetryActiveDevices: 14200,
    directCitizenBeneficiariesM: 34.2,
    liveStatusMessage: "Smart load-balancing active across 14,200 grid sensors; peak outage curtailed by 62%.",
    fiveYearJobEstimateLakhs: 12.0,
    fiveYearGdpGrowthPercent: 2.4,
    escrowTxId: "CN-GRID-2026",
  },
  {
    id: "node-maharashtra",
    name: "Maharashtra Rural Telecom & Agri-IoT Mesh",
    teluguName: "మహారాష్ట్ర రూరల్ టెలికాం & అగ్రి-IoT మెష్",
    country: "India",
    region: "Maharashtra (Vidarbha & Marathwada)",
    coordinates: [19.75, 75.71],
    mapX: 68.2,
    mapY: 46.5,
    sector: "Digital Connectivity & Telecom",
    allocatedBudgetBillionUSD: 325.5,
    activeStatus: "Operational",
    sensorHealthScore: 92,
    telemetryActiveDevices: 18500,
    directCitizenBeneficiariesM: 26.8,
    liveStatusMessage: "TVWS broadband & soil moisture mesh online for 4,200 farmer producer organizations.",
    fiveYearJobEstimateLakhs: 15.0,
    fiveYearGdpGrowthPercent: 3.1,
    escrowTxId: "IN-RURAL-2026",
  },
  {
    id: "node-saopaulo",
    name: "São Paulo Urban Transit & Flood AI Matrix",
    teluguName: "సావో పాలో అర్బన్ ట్రాన్సిట్ & వరద నివారణ AI",
    country: "Brazil",
    region: "São Paulo Metropolitan Area",
    coordinates: [-23.55, -46.63],
    mapX: 34.0,
    mapY: 72.0,
    sector: "Transport & Urban Mobility",
    allocatedBudgetBillionUSD: 212.6,
    activeStatus: "Telemetry Testing",
    sensorHealthScore: 89,
    telemetryActiveDevices: 8900,
    directCitizenBeneficiariesM: 14.5,
    liveStatusMessage: "Real-time commuter bus GPS synchronized with Tietê river ultrasonic flood sensors.",
    fiveYearJobEstimateLakhs: 6.5,
    fiveYearGdpGrowthPercent: 1.8,
    escrowTxId: "BR-TRANSIT-2026",
  },
  {
    id: "node-gauteng",
    name: "Gauteng Water Treatment & TVWS Grid",
    teluguName: "గౌటెంగ్ వాటర్ ట్రీట్మెంట్ & TVWS కమ్యూనిటీ గ్రిడ్",
    country: "South Africa",
    region: "Gauteng (Johannesburg & Pretoria)",
    coordinates: [-26.27, 28.11],
    mapX: 56.5,
    mapY: 75.5,
    sector: "Clean Water & Sanitation",
    allocatedBudgetBillionUSD: 144.4,
    activeStatus: "Construction",
    sensorHealthScore: 87,
    telemetryActiveDevices: 6400,
    directCitizenBeneficiariesM: 9.0,
    liveStatusMessage: "Desalination telemetry and acoustic leak detection deployed across 38 municipal reservoirs.",
    fiveYearJobEstimateLakhs: 4.2,
    fiveYearGdpGrowthPercent: 2.1,
    escrowTxId: "ZA-WATER-2026",
  },
  {
    id: "node-arctic-fiber",
    name: "Trans-Siberian Sovereign Fiber Corridor",
    teluguName: "ట్రాన్స్-సైబీరియన్ సార్వభౌమ ఫైబర్ కారిడార్",
    country: "Russia",
    region: "Siberian Federal District",
    coordinates: [55.75, 65.5],
    mapX: 66.0,
    mapY: 23.0,
    sector: "Digital Connectivity & Telecom",
    allocatedBudgetBillionUSD: 45.0,
    activeStatus: "Telemetry Testing",
    sensorHealthScore: 94,
    telemetryActiveDevices: 3200,
    directCitizenBeneficiariesM: 6.8,
    liveStatusMessage: "Sub-zero fiber repeater nodes transmitting at 400 Gbps cross-border throughput.",
    fiveYearJobEstimateLakhs: 2.1,
    fiveYearGdpGrowthPercent: 1.2,
    escrowTxId: "RU-FIBER-2026",
  },
  {
    id: "node-capetown-grid",
    name: "Cape Town AI Microgrid & Desalination Hub",
    teluguName: "కేప్ టౌన్ AI మైక్రోగ్రిడ్ & డీశాలినేషన్ హబ్",
    country: "South Africa",
    region: "Western Cape",
    coordinates: [-33.92, 18.42],
    mapX: 53.5,
    mapY: 82.0,
    sector: "Clean Water & Sanitation",
    allocatedBudgetBillionUSD: 75.0,
    activeStatus: "Operational",
    sensorHealthScore: 91,
    telemetryActiveDevices: 4800,
    directCitizenBeneficiariesM: 4.6,
    liveStatusMessage: "AI desalination load-shifting powered by adjacent Atlantic offshore wind turbine farm.",
    fiveYearJobEstimateLakhs: 2.8,
    fiveYearGdpGrowthPercent: 1.9,
    escrowTxId: "ZA-CAPETOWN-2026",
  },
  {
    id: "node-amazon-basin",
    name: "Amazon Basin Ecological Telemetry Network",
    teluguName: "అమెజాన్ బేసిన్ ఎకోలాజికల్ టెలిమెట్రీ నెట్‌వర్క్",
    country: "Brazil",
    region: "Amazonas & Pará",
    coordinates: [-3.46, -62.21],
    mapX: 30.5,
    mapY: 56.5,
    sector: "Flood & Climate Resilience",
    allocatedBudgetBillionUSD: 38.0,
    activeStatus: "Operational",
    sensorHealthScore: 98,
    telemetryActiveDevices: 5100,
    directCitizenBeneficiariesM: 3.2,
    liveStatusMessage: "Satellite LoRaWAN canopy sensors detecting illegal deforestation within 4-minute latency.",
    fiveYearJobEstimateLakhs: 1.5,
    fiveYearGdpGrowthPercent: 1.4,
    escrowTxId: "BR-AMAZON-2026",
  },
];

// Predictive Maintenance Alerts
const INITIAL_ALERTS: PredictiveMaintenanceAlert[] = [
  {
    id: "alert-za-water-01",
    projectId: "node-gauteng",
    projectName: "Gauteng/Cape Town Water AI Grid",
    location: "Vaal River Main Inflow Conduit #4",
    component: "Ultrasonic Valve Actuator & Acoustic Leak Sensor #882",
    riskSeverity: "Critical",
    failureProbabilityPct: 89,
    predictedFailureWindowDays: 6,
    estimatedCostOfNeglectUSD: "$4.2 Million (Major Pipe Burst & 180k Household Loss)",
    preventativeActionCostUSD: "$140,000 (Autonomous Valve Replacement)",
    aiDiagnosticRationale:
      "Vibrational harmonic distortion exceeds 4.2 kHz threshold. Cavitation detected in primary steel flange due to pressure oscillations.",
    teluguRationale:
      "ప్రస్తుతం కేప్ టౌన్/గౌటెంగ్ వాటర్ పైప్లైన్ లో ప్రెజర్ హెచ్చుతగ్గుల వల్ల లీకేజీ ముప్పు 89% ఉంది. నివారణ బడ్జెట్ ద్వారా $4.2M నష్టాన్ని నివారించవచ్చు.",
    recommendedIntervention:
      "Dispatch robotic telemetry team to calibrate bypass regulator and replace rubber sleeve before peak weekend draw.",
    rebalanceCandidateFundBillionUSD: 0.05,
    status: "Active Alert",
  },
  {
    id: "alert-cn-transformer-02",
    projectId: "node-guangdong",
    projectName: "Guangdong Smart Grid Substation",
    location: "Shenzhen High-Tech Substation B-12",
    component: "Solid-State Step-down Transformer Unit 3",
    riskSeverity: "High",
    failureProbabilityPct: 78,
    predictedFailureWindowDays: 14,
    estimatedCostOfNeglectUSD: "$8.5 Million (Industrial Rolling Blackout)",
    preventativeActionCostUSD: "$220,000 (Liquid Coolant Thermal Purge)",
    aiDiagnosticRationale:
      "Dielectric oil temperature climbed to 84°C during peak industrial shift; micro-arcing signatures logged in Phase B coil.",
    teluguRationale:
      "గ్వాంగ్‌డాంగ్ సబ్‌స్టేషన్ ట్రాన్స్‌ఫార్మర్‌లో అధిక వేడి గమనించబడింది. కూలెంట్ మార్చడం ద్వారా 14 లక్షల మందికి పవర్ కట్ రాకుండా కాపాడవచ్చు.",
    recommendedIntervention:
      "Execute automated dynamic load re-routing to Dongguan auxiliary array and schedule dielectric flush.",
    rebalanceCandidateFundBillionUSD: 0.12,
    status: "Active Alert",
  },
  {
    id: "alert-in-lorawan-03",
    projectId: "node-maharashtra",
    projectName: "Maharashtra Rural Agri-IoT Gateways",
    location: "Vidarbha Cotton Belt Hub 14",
    component: "Solar Battery Storage & TVWS Transceiver Tower",
    riskSeverity: "Moderate",
    failureProbabilityPct: 62,
    predictedFailureWindowDays: 21,
    estimatedCostOfNeglectUSD: "$1.8 Million (Loss of Real-Time Monsoon Irrigation Advice)",
    preventativeActionCostUSD: "$45,000 (Lithium-Iron Phosphate Cell Upgrade)",
    aiDiagnosticRationale:
      "Monsoon humidity exposure caused 14% internal resistance surge in auxiliary photovoltaic battery bank.",
    teluguRationale:
      "మహారాష్ట్ర అగ్రి-IoT టవర్‌లో సోలార్ బ్యాటరీ సామర్థ్యం తగ్గింది. సకాలంలో అప్‌గ్రేడ్ చేయడం ద్వారా 4,200 రైతులకు సేవలు నిరంతరాయంగా అందుతాయి.",
    recommendedIntervention:
      "Deploy district field technicians with sealed IP68 battery packs before heavy monsoon onset.",
    rebalanceCandidateFundBillionUSD: 0.03,
    status: "Active Alert",
  },
  {
    id: "alert-br-flood-04",
    projectId: "node-saopaulo",
    projectName: "São Paulo Tietê River Flood Radar",
    location: "Marginal Tietê Sensor Station S-09",
    component: "Ultrasonic River Stage Transducer",
    riskSeverity: "Moderate",
    failureProbabilityPct: 54,
    predictedFailureWindowDays: 28,
    estimatedCostOfNeglectUSD: "$2.9 Million (Unannounced Expressway Flooding)",
    preventativeActionCostUSD: "$35,000 (Optical Lens & Float Recalibration)",
    aiDiagnosticRationale:
      "Silt accumulation on the sensor cone is inducing a +4.2% measuring drift in river crest predictions.",
    teluguRationale:
      "సావో పాలో వరద సెన్సార్లలో పూడిక చేరడం వల్ల రీడింగ్ తేడా వస్తోంది. సెన్సార్ క్లీనింగ్ ద్వారా ట్రాఫిక్ నిలిచిపోకుండా నివారించవచ్చు.",
    recommendedIntervention:
      "Initiate automated high-pressure nozzle wash cycle and cross-verify with upstream municipal gauge.",
    rebalanceCandidateFundBillionUSD: 0.02,
    status: "Active Alert",
  },
];

// Blockchain Escrow Transactions
const BLOCKCHAIN_ESCROWS: BlockchainEscrowRecord[] = [
  {
    txId: "CN-GRID-2026",
    blockNumber: 1948201,
    timestamp: "2026-08-16 14:22:09 UTC",
    country: "China",
    projectName: "Guangdong Clean Energy Smart Grid",
    recipientEntity: "Guangdong State Grid Digital Infrastructure Bureau",
    allocatedUSD: "$417.40 Billion USD",
    cryptographicHash: "0x8f2a94bc1e7790d238ea120f5c314b98762acdef19320b9876f10321a4bc5e12",
    merkleProofVerified: true,
    escrowStatus: "Phase 2 Milestone Verified",
    consensusSignatures: ["NDB-Node-Shanghai", "RBI-Validator-Mumbai", "SARB-Node-Pretoria", "BNDES-Node-Brasilia"],
    smartContractAddress: "0x9F41b80B72aEb219430c6a51dE8f72aB3411032C",
  },
  {
    txId: "IN-RURAL-2026",
    blockNumber: 1948202,
    timestamp: "2026-08-16 15:05:44 UTC",
    country: "India",
    projectName: "Maharashtra Rural Telecom & Agri-IoT Fund",
    recipientEntity: "National DPI Digital Public Infrastructure Trust India",
    allocatedUSD: "$325.50 Billion USD",
    cryptographicHash: "0x3c7e91024bda6821345f0918cba9834190283401fa9e38201bca982347102e3b",
    merkleProofVerified: true,
    escrowStatus: "Locked in Multi-Sig",
    consensusSignatures: ["NDB-Node-Shanghai", "RBI-Validator-Mumbai", "CBR-Node-Moscow", "SARB-Node-Pretoria"],
    smartContractAddress: "0x7C19c3620Ef4418a09fF83204910ea827104e84D",
  },
  {
    txId: "BR-TRANSIT-2026",
    blockNumber: 1948203,
    timestamp: "2026-08-16 15:40:12 UTC",
    country: "Brazil",
    projectName: "São Paulo Urban Transit & Flood Resilience Matrix",
    recipientEntity: "São Paulo State Infrastructure Development Agency",
    allocatedUSD: "$212.60 Billion USD",
    cryptographicHash: "0x51b88e19fc34910283fa09123847e190283740192834bca091823746190238fa",
    merkleProofVerified: true,
    escrowStatus: "Phase 1 Released",
    consensusSignatures: ["BNDES-Node-Brasilia", "NDB-Node-Shanghai", "SARB-Node-Pretoria"],
    smartContractAddress: "0x3B8819fC449102834710Fa09123847e190283740",
  },
  {
    txId: "ZA-WATER-2026",
    blockNumber: 1948204,
    timestamp: "2026-08-16 16:12:30 UTC",
    country: "South Africa",
    projectName: "Gauteng Water Treatment & TVWS Mesh",
    recipientEntity: "Rand Water & Gauteng Municipal Digital Infrastructure Trust",
    allocatedUSD: "$144.40 Billion USD",
    cryptographicHash: "0x5e0293a182039481029384710293847102938471029384710293847102938471",
    merkleProofVerified: true,
    escrowStatus: "Phase 2 Milestone Verified",
    consensusSignatures: ["SARB-Node-Pretoria", "NDB-Node-Shanghai", "RBI-Validator-Mumbai", "BNDES-Node-Brasilia"],
    smartContractAddress: "0x5E0293a109283471029384710293847102938471",
  },
];

// 5-Year Macroeconomic & Job Creation Forecast (2026 - 2030)
const FIVE_YEAR_PROJECTIONS: FiveYearMacroProjection[] = [
  {
    year: 2026,
    guangdongGdpGrowthPct: 0.6,
    guangdongJobsLakhs: 2.8,
    maharashtraGdpGrowthPct: 0.8,
    maharashtraJobsLakhs: 3.4,
    saoPauloGdpGrowthPct: 0.4,
    saoPauloJobsLakhs: 1.5,
    gautengGdpGrowthPct: 0.5,
    gautengJobsLakhs: 1.0,
    totalCumulativeJobsLakhs: 8.7,
    averageGdpBoostPct: 0.58,
    aggregatePublicValueBillionsUSD: 78.5,
  },
  {
    year: 2027,
    guangdongGdpGrowthPct: 1.2,
    guangdongJobsLakhs: 5.4,
    maharashtraGdpGrowthPct: 1.5,
    maharashtraJobsLakhs: 6.8,
    saoPauloGdpGrowthPct: 0.9,
    saoPauloJobsLakhs: 3.1,
    gautengGdpGrowthPct: 1.0,
    gautengJobsLakhs: 2.0,
    totalCumulativeJobsLakhs: 17.3,
    averageGdpBoostPct: 1.15,
    aggregatePublicValueBillionsUSD: 165.2,
  },
  {
    year: 2028,
    guangdongGdpGrowthPct: 1.7,
    guangdongJobsLakhs: 8.2,
    maharashtraGdpGrowthPct: 2.1,
    maharashtraJobsLakhs: 10.2,
    saoPauloGdpGrowthPct: 1.3,
    saoPauloJobsLakhs: 4.5,
    gautengGdpGrowthPct: 1.5,
    gautengJobsLakhs: 2.9,
    totalCumulativeJobsLakhs: 25.8,
    averageGdpBoostPct: 1.65,
    aggregatePublicValueBillionsUSD: 258.0,
  },
  {
    year: 2029,
    guangdongGdpGrowthPct: 2.1,
    guangdongJobsLakhs: 10.5,
    maharashtraGdpGrowthPct: 2.7,
    maharashtraJobsLakhs: 13.0,
    saoPauloGdpGrowthPct: 1.6,
    saoPauloJobsLakhs: 5.6,
    gautengGdpGrowthPct: 1.8,
    gautengJobsLakhs: 3.6,
    totalCumulativeJobsLakhs: 32.7,
    averageGdpBoostPct: 2.05,
    aggregatePublicValueBillionsUSD: 360.5,
  },
  {
    year: 2030,
    guangdongGdpGrowthPct: 2.4,
    guangdongJobsLakhs: 12.0,
    maharashtraGdpGrowthPct: 3.1,
    maharashtraJobsLakhs: 15.0,
    saoPauloGdpGrowthPct: 1.8,
    saoPauloJobsLakhs: 6.5,
    gautengGdpGrowthPct: 2.1,
    gautengJobsLakhs: 4.2,
    totalCumulativeJobsLakhs: 37.7, // 3.77 Million Jobs Total!
    averageGdpBoostPct: 2.35,
    aggregatePublicValueBillionsUSD: 462.8,
  },
];

// Citizen Sentiment Analysis Data
const CITIZEN_SENTIMENT_DATA: CitizenSentimentInsight = {
  totalAnalyzed: 41900,
  positiveConstructivePct: 58.4,
  urgentGrievancePct: 31.2,
  policySuggestionPct: 10.4,
  regionalSentimentIndex: [
    {
      region: "Guangdong (CN)",
      positiveScore: 68,
      topConcern: "Grid stability during industrial peak hours",
      topPraise: "Fast response of automated smart microgrid meters",
    },
    {
      region: "Maharashtra (IN)",
      positiveScore: 64,
      topConcern: "Last-mile broadband in remote tribal hamlets",
      topPraise: "Agri-IoT soil telemetry boosting harvest yields",
    },
    {
      region: "São Paulo (BR)",
      positiveScore: 54,
      topConcern: "Flood warning advance notice in flash storm season",
      topPraise: "Real-time bus tracking app integration",
    },
    {
      region: "Gauteng (ZA)",
      positiveScore: 48,
      topConcern: "Water pipe bursts and low reservoir pressure",
      topPraise: "Free community TVWS WiFi in township schools",
    },
  ],
  topIdentifiedThemes: [
    { theme: "Clean Water & Desalination", count: 12400, urgencyWeight: 92, sentiment: "negative" },
    { theme: "Smart Grid & Microgrid Load Balance", count: 15900, urgencyWeight: 84, sentiment: "positive" },
    { theme: "Rural TVWS Telecom & Education Mesh", count: 7800, urgencyWeight: 76, sentiment: "positive" },
    { theme: "Urban Rapid Transit & Bus Priority", count: 5800, urgencyWeight: 68, sentiment: "neutral" },
  ],
};

type ViewSection = "all" | "geospatial" | "maintenance" | "blockchain" | "fiveyear" | "sentiment";

export const GeoSpatialAndAdvancedAnalytics: React.FC = () => {
  const [activeSection, setActiveSection] = useState<ViewSection>("all");
  const [selectedNode, setSelectedNode] = useState<GeoSpatialNode>(GEO_SPATIAL_NODES[0]);
  const [alerts, setAlerts] = useState<PredictiveMaintenanceAlert[]>(INITIAL_ALERTS);
  const [isTelugu, setIsTelugu] = useState<boolean>(true); // Default to Telugu as user requested in Telugu!
  const [copiedTxId, setCopiedTxId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedSectorFilter, setSelectedSectorFilter] = useState<string>("All");

  const handleMitigateAlert = (alertId: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, status: "Auto-Mitigated" } : a))
    );
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.7 },
    });
  };

  const handleCopyHash = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedTxId(id);
    setTimeout(() => setCopiedTxId(null), 2000);
  };

  const filteredNodes = GEO_SPATIAL_NODES.filter((n) => {
    if (selectedSectorFilter !== "All" && n.sector !== selectedSectorFilter) return false;
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      return (
        n.name.toLowerCase().includes(q) ||
        n.region.toLowerCase().includes(q) ||
        n.country.toLowerCase().includes(q) ||
        (n.teluguName && n.teluguName.includes(q))
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Top Hero Banner with Language Toggle */}
      <div className="bg-slate-900 text-white p-6 border-l-4 border-amber-500 shadow-sm relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2 py-0.5 bg-amber-500 text-slate-950 text-[10px] font-black uppercase tracking-wider">
                BRICS Advanced Strategic Suite
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                {isTelugu ? "5 అధునాతన ఇన్నోవేషన్ ఫీచర్లు" : "5 Advanced Next-Gen Modules"}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
              {isTelugu
                ? "రియల్-టైమ్ జియో-మ్యాపింగ్ & 5 ఏళ్ల ఆర్థిక వృద్ధి అంచనాలు (2026–2030)"
                : "Real-Time Geo-Spatial Mapping, AI Maintenance & 5-Year Macro Growth"}
            </h1>

            <p className="text-xs text-slate-300 mt-1 max-w-4xl leading-relaxed">
              {isTelugu
                ? "ప్రస్తుత $1.1 ట్రిలియన్ల ఇన్ఫ్రాస్ట్రక్చర్ గ్యాప్ బడ్జెట్ మరియు 41,900 సిటిజన్ రిక్వెస్ట్‌లను ఆధారంగా చేసుకుని లైవ్ జియో-లొకేషన్లు, AI ఫెయిల్యూర్ అలర్ట్లు, బ్లాక్చెయిన్ ఎస్క్రో ట్రాకింగ్, 37.7 లక్షల కొత్త ఉద్యోగాలు మరియు సెంటిమెంట్ విశ్లేషణ."
                : "Live geospatial tracking, AI predictive failure mitigation, transparent cryptographic blockchain fund escrow, 3.77 Million 5-year job creation forecasts, and NLP citizen sentiment triage across all BRICS+ hubs."}
            </p>
          </div>

          {/* Quick Controls & Language Switcher */}
          <div className="flex items-center gap-2.5 flex-wrap">
            {/* Telugu / English Toggle */}
            <button
              onClick={() => setIsTelugu(!isTelugu)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider border border-amber-400 transition-all cursor-pointer shadow-sm"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{isTelugu ? "English View" : "తెలుగు వీక్షణ"}</span>
            </button>

            {/* Quick Summary Pill */}
            <div className="px-3 py-1.5 bg-slate-800 border border-slate-700 text-xs font-mono text-amber-300">
              {isTelugu ? "మొత్తం ఉద్యోగాలు: ~37.7 లక్షలు" : "Total Jobs: 3.77M direct"}
            </div>
          </div>
        </div>

        {/* Navigation Filter Tabs */}
        <div className="flex items-center gap-2 mt-5 pt-4 border-t border-slate-800 overflow-x-auto">
          <button
            onClick={() => setActiveSection("all")}
            className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap cursor-pointer transition-colors ${
              activeSection === "all"
                ? "bg-amber-500 text-slate-950 font-black"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            {isTelugu ? "అన్ని ఫీచర్లు (All Modules)" : "All 5 Modules"}
          </button>

          <button
            onClick={() => setActiveSection("geospatial")}
            className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap cursor-pointer transition-colors flex items-center gap-1 ${
              activeSection === "geospatial"
                ? "bg-amber-500 text-slate-950 font-black"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>1. {isTelugu ? "జియో-మ్యాపింగ్" : "Geo-Spatial Map"}</span>
          </button>

          <button
            onClick={() => setActiveSection("maintenance")}
            className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap cursor-pointer transition-colors flex items-center gap-1 ${
              activeSection === "maintenance"
                ? "bg-amber-500 text-slate-950 font-black"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>2. {isTelugu ? "AI ప్రిడిక్టివ్ మెయింటెనెన్స్" : "AI Predictive Alerts"}</span>
          </button>

          <button
            onClick={() => setActiveSection("blockchain")}
            className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap cursor-pointer transition-colors flex items-center gap-1 ${
              activeSection === "blockchain"
                ? "bg-amber-500 text-slate-950 font-black"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>3. {isTelugu ? "బ్లాక్చెయిన్ లెడ్జర్" : "Blockchain Escrow"}</span>
          </button>

          <button
            onClick={() => setActiveSection("fiveyear")}
            className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap cursor-pointer transition-colors flex items-center gap-1 ${
              activeSection === "fiveyear"
                ? "bg-amber-500 text-slate-950 font-black"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>4. {isTelugu ? "5 ఏళ్ల వృద్ధి & ఉద్యోగాలు" : "5-Yr Growth & Jobs"}</span>
          </button>

          <button
            onClick={() => setActiveSection("sentiment")}
            className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap cursor-pointer transition-colors flex items-center gap-1 ${
              activeSection === "sentiment"
                ? "bg-amber-500 text-slate-950 font-black"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>5. {isTelugu ? "సిటిజన్ సెంటిమెంట్" : "Citizen Sentiment NLP"}</span>
          </button>
        </div>
      </div>

      {/* FEATURE 1: REAL-TIME GEO-SPATIAL MAPPING */}
      {(activeSection === "all" || activeSection === "geospatial") && (
        <div className="bg-white border border-slate-200 shadow-sm p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 bg-emerald-700 text-white text-[10px] font-bold uppercase tracking-wider">
                  Feature 1
                </span>
                <h2 className="text-base font-bold uppercase tracking-tight text-slate-900">
                  {isTelugu
                    ? "🌍 రియల్-టైమ్ జియో-స్పేషియల్ మ్యాపింగ్ (Geo-Spatial Tracking)"
                    : "Real-Time Geo-Spatial Telemetry & Node Map"}
                </h2>
              </div>
              <p className="text-xs text-slate-500">
                {isTelugu
                  ? "ఏ ప్రాజెక్ట్ ఏ ప్రాంతంలో, ఏ లైవ్ స్టేజ్ మరియు సెన్సార్ హెల్త్‌తో ఉందో ఇంటరాక్టివ్ విజువల్స్ ద్వారా ప్రత్యక్షంగా పరిశీలించండి."
                  : "Live geographical tracking of all high-priority citizen telemetry nodes, sensor health telemetry, and citizen reach."}
              </p>
            </div>

            {/* Sector Filter & Search */}
            <div className="flex items-center gap-2">
              <select
                value={selectedSectorFilter}
                onChange={(e) => setSelectedSectorFilter(e.target.value)}
                className="bg-slate-50 border border-slate-300 text-xs font-bold px-3 py-1.5 focus:outline-none focus:border-amber-500 rounded-none cursor-pointer"
              >
                <option value="All">{isTelugu ? "అన్ని రంగాలు (All Sectors)" : "All Sectors"}</option>
                <option value="Clean Energy & Microgrids">Clean Energy & Microgrids</option>
                <option value="Digital Connectivity & Telecom">Digital Telecom</option>
                <option value="Clean Water & Sanitation">Clean Water</option>
                <option value="Transport & Urban Mobility">Transport & Mobility</option>
                <option value="Flood & Climate Resilience">Flood Resilience</option>
              </select>
            </div>
          </div>

          {/* Interactive Visual World Map Canvas */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left 8 Cols: Map Canvas with Interactive Pointers */}
            <div className="lg:col-span-8 bg-slate-950 border border-slate-800 p-4 relative min-h-[380px] flex flex-col justify-between overflow-hidden shadow-inner">
              {/* Map Background Grid Lines & World Outline */}
              <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]"></div>

              {/* Top Map Header Telemetry Bar */}
              <div className="flex items-center justify-between text-[11px] text-slate-400 z-10 border-b border-slate-800/80 pb-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="font-mono text-emerald-400 font-bold">
                    BRICS+ SATELLITE TELEMETRY FEED ACTIVE
                  </span>
                </div>
                <div className="font-mono text-[10px] text-slate-500">
                  LAT/LNG WGS-84 PROTOCOL | 7 NODES ONLINE
                </div>
              </div>

              {/* Interactive World Map SVG & Node Pins */}
              <div className="relative w-full h-72 my-auto flex items-center justify-center">
                {/* Schematic Continents Outlines */}
                <svg
                  className="w-full h-full text-slate-800/80 fill-current opacity-40 select-none"
                  viewBox="0 0 1000 500"
                  preserveAspectRatio="xMidYMid meet"
                >
                  {/* North & South America approximate vectors */}
                  <path d="M 150 100 Q 220 80 260 140 Q 280 200 240 240 Q 210 270 240 310 Q 270 360 320 400 Q 350 440 300 480 Q 260 450 250 380 Q 200 300 150 220 Z" />
                  {/* Eurasia & Africa */}
                  <path d="M 460 140 Q 560 100 700 110 Q 820 120 880 180 Q 860 260 800 300 Q 720 280 660 300 Q 600 340 580 420 Q 520 460 480 380 Q 450 300 480 240 Z" />
                  {/* India subcontinent */}
                  <path d="M 640 250 Q 690 280 700 340 Q 660 380 640 320 Z" />
                  {/* Australia */}
                  <path d="M 800 360 Q 890 350 920 400 Q 880 460 820 440 Z" />
                </svg>

                {/* Plot Real Nodes */}
                {filteredNodes.map((node) => {
                  const isSelected = selectedNode.id === node.id;
                  return (
                    <div
                      key={node.id}
                      onClick={() => setSelectedNode(node)}
                      style={{
                        left: `${node.mapX}%`,
                        top: `${node.mapY}%`,
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
                    >
                      {/* Pulse Ring */}
                      <div
                        className={`absolute -inset-2 rounded-full transition-all duration-300 ${
                          isSelected
                            ? "bg-amber-500/40 animate-ping"
                            : "bg-emerald-500/20 group-hover:bg-amber-500/30"
                        }`}
                      ></div>

                      {/* Pin Circle */}
                      <div
                        className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-transform transform group-hover:scale-110 shadow-lg ${
                          isSelected
                            ? "bg-amber-500 border-white text-slate-950 scale-110"
                            : "bg-slate-900 border-amber-400 text-amber-400"
                        }`}
                      >
                        <MapPin className="w-3.5 h-3.5" />
                      </div>

                      {/* Label Tag */}
                      <div
                        className={`absolute left-1/2 -translate-x-1/2 top-8 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider whitespace-nowrap shadow-md pointer-events-none transition-all ${
                          isSelected
                            ? "bg-amber-500 text-slate-950 font-black border border-white"
                            : "bg-slate-900/90 text-slate-300 border border-slate-700 opacity-90 group-hover:opacity-100"
                        }`}
                      >
                        {node.region.split("(")[0]}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Node Ticker Strip */}
              <div className="flex items-center justify-between text-[10px] text-slate-400 z-10 border-t border-slate-800/80 pt-2 font-mono">
                <span>ACTIVE PIN: {selectedNode.name}</span>
                <span className="text-amber-400">
                  COORDS: [{selectedNode.coordinates[0]}°N, {selectedNode.coordinates[1]}°E]
                </span>
              </div>
            </div>

            {/* Right 4 Cols: Selected Node Live Deep Dive Card */}
            <div className="lg:col-span-4 bg-slate-50 border border-slate-200 p-5 flex flex-col justify-between shadow-sm">
              <div className="space-y-4">
                <div className="border-b border-slate-200 pb-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-amber-100 text-amber-800 border border-amber-300">
                      <BricsFlagIcon country={selectedNode.country} showName={true} />
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-emerald-100 text-emerald-800">
                      {selectedNode.activeStatus}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-tight text-slate-900 mt-2">
                    {isTelugu && selectedNode.teluguName ? selectedNode.teluguName : selectedNode.name}
                  </h3>
                  <span className="text-xs text-slate-500 block">{selectedNode.region}</span>
                </div>

                {/* KPI Metrics */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-white p-2.5 border border-slate-200">
                    <span className="text-[10px] text-slate-500 uppercase font-bold block">
                      {isTelugu ? "బడ్జెట్ కేటాయింపు" : "Budget Allocation"}
                    </span>
                    <strong className="text-sm font-black text-slate-900 font-mono">
                      ${selectedNode.allocatedBudgetBillionUSD}B
                    </strong>
                  </div>

                  <div className="bg-white p-2.5 border border-slate-200">
                    <span className="text-[10px] text-slate-500 uppercase font-bold block">
                      {isTelugu ? "సెన్సార్ హెల్త్" : "Sensor Health"}
                    </span>
                    <strong className="text-sm font-black text-emerald-700 font-mono">
                      {selectedNode.sensorHealthScore}% Normal
                    </strong>
                  </div>

                  <div className="bg-white p-2.5 border border-slate-200">
                    <span className="text-[10px] text-slate-500 uppercase font-bold block">
                      {isTelugu ? "లబ్ధిదారులు" : "Beneficiaries"}
                    </span>
                    <strong className="text-sm font-black text-slate-900 font-mono">
                      {selectedNode.directCitizenBeneficiariesM}M Citizens
                    </strong>
                  </div>

                  <div className="bg-white p-2.5 border border-slate-200">
                    <span className="text-[10px] text-slate-500 uppercase font-bold block">
                      {isTelugu ? "5 ఏళ్ల ఉద్యోగాలు" : "5-Yr Jobs"}
                    </span>
                    <strong className="text-sm font-black text-amber-700 font-mono">
                      ~{selectedNode.fiveYearJobEstimateLakhs} Lakhs
                    </strong>
                  </div>
                </div>

                {/* Status Message */}
                <div className="bg-white p-3 border-l-4 border-amber-500 text-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    {isTelugu ? "లైవ్ టెలిమెట్రీ స్టేటస్" : "Live Telemetry Telecast"}
                  </span>
                  <p className="text-slate-700 leading-relaxed text-[11px]">
                    {selectedNode.liveStatusMessage}
                  </p>
                </div>
              </div>

              {/* Escrow Link CTA */}
              <div className="pt-4 border-t border-slate-200 text-xs">
                <div className="flex justify-between items-center text-[11px] text-slate-600">
                  <span>{isTelugu ? "బ్లాక్చెయిన్ లాక్ TX:" : "Blockchain Tx ID:"}</span>
                  <span className="font-mono font-bold text-amber-800">{selectedNode.escrowTxId}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FEATURE 2: AI PREDICTIVE MAINTENANCE & FAILURE ALERT */}
      {(activeSection === "all" || activeSection === "maintenance") && (
        <div className="bg-white border border-slate-200 shadow-sm p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 bg-rose-600 text-white text-[10px] font-bold uppercase tracking-wider">
                  Feature 2
                </span>
                <h2 className="text-base font-bold uppercase tracking-tight text-slate-900">
                  {isTelugu
                    ? "🤖 AI ప్రిడిక్టివ్ మెయింటెనెన్స్ & ఫెయిల్యూర్ అలర్ట్స్ (Predictive Failure Alert Engine)"
                    : "AI Predictive Maintenance & Early Failure Warning Radar"}
                </h2>
              </div>
              <p className="text-xs text-slate-500">
                {isTelugu
                  ? "కేప్ టౌన్ వాటర్ AI గ్రిడ్, గ్వాంగ్‌డాంగ్ సబ్‌స్టేషన్ మరియు మహారాష్ట్ర IoT నెట్‌వర్క్‌లలో లీకేజీలు, సాంకేతిక లోపాలు రాకముందే AI హెచ్చరిస్తుంది."
                  : "Early anomaly detection across water conduits, high-voltage substations, and rural LoRaWAN networks to preemptively safeguard capital."}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-1 font-bold">
                {alerts.filter((a) => a.status === "Active Alert").length} {isTelugu ? "యాక్టివ్ అలర్ట్లు" : "Active Alerts"}
              </span>
            </div>
          </div>

          {/* Alert Stream Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {alerts.map((alert) => {
              const isResolved = alert.status === "Auto-Mitigated";
              return (
                <div
                  key={alert.id}
                  className={`p-4 border transition-all shadow-sm ${
                    isResolved
                      ? "bg-slate-50 border-emerald-300 border-l-4 border-l-emerald-600 opacity-90"
                      : alert.riskSeverity === "Critical"
                      ? "bg-white border-rose-300 border-l-4 border-l-rose-600"
                      : "bg-white border-amber-300 border-l-4 border-l-amber-500"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1.5">
                      {isResolved ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <AlertTriangle
                          className={`w-4 h-4 ${
                            alert.riskSeverity === "Critical" ? "text-rose-600" : "text-amber-600"
                          }`}
                        />
                      )}
                      <span className="text-xs font-bold uppercase text-slate-900">
                        {alert.projectName}
                      </span>
                    </div>

                    <span
                      className={`text-[10px] font-black uppercase px-2 py-0.5 ${
                        isResolved
                          ? "bg-emerald-100 text-emerald-800"
                          : alert.riskSeverity === "Critical"
                          ? "bg-rose-100 text-rose-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {isResolved ? "Auto-Mitigated" : `${alert.failureProbabilityPct}% Risk (${alert.predictedFailureWindowDays}d)`}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-slate-800 mb-1">{alert.component}</h4>
                  <span className="text-[11px] text-slate-500 block mb-2 font-mono">{alert.location}</span>

                  <p className="text-[11px] text-slate-700 bg-slate-50 p-2.5 border border-slate-200 mb-3 leading-relaxed">
                    {isTelugu && alert.teluguRationale ? alert.teluguRationale : alert.aiDiagnosticRationale}
                  </p>

                  <div className="flex justify-between items-center text-[11px] mb-3 text-slate-600 border-t border-slate-100 pt-2">
                    <span>
                      {isTelugu ? "నిర్లక్ష్యం చేస్తే నష్టం:" : "Cost of Neglect:"}{" "}
                      <strong className="text-rose-700">{alert.estimatedCostOfNeglectUSD.split("(")[0]}</strong>
                    </span>
                    <span>
                      {isTelugu ? "నివారణ ఖర్చు:" : "Fix Cost:"}{" "}
                      <strong className="text-emerald-700">{alert.preventativeActionCostUSD.split("(")[0]}</strong>
                    </span>
                  </div>

                  {!isResolved ? (
                    <button
                      onClick={() => handleMitigateAlert(alert.id)}
                      className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-amber-400 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer border border-amber-500/40 transition-colors"
                    >
                      <Wrench className="w-3.5 h-3.5" />
                      <span>
                        {isTelugu
                          ? "AI నివారణ బడ్జెట్ విడుదల చేయండి (Auto-Mitigate)"
                          : "Dispatch Preventative Contingency Fix"}
                      </span>
                    </button>
                  ) : (
                    <div className="w-full py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold text-center uppercase tracking-wider">
                      ✓ {isTelugu ? "నివారణ బడ్జెట్ విజయవంతంగా కేటాయించబడింది" : "Mitigation Protocol Executed & Telemetry Cleared"}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* FEATURE 3: BLOCKCHAIN ESCROW LEDGER TRANSPARENCY */}
      {(activeSection === "all" || activeSection === "blockchain") && (
        <div className="bg-white border border-slate-200 shadow-sm p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 bg-indigo-700 text-white text-[10px] font-bold uppercase tracking-wider">
                  Feature 3
                </span>
                <h2 className="text-base font-bold uppercase tracking-tight text-slate-900">
                  {isTelugu
                    ? "🪙 బ్లాక్చెయిన్ నిధుల ట్రాకింగ్ & క్రిప్టోగ్రాఫిక్ ఎస్క్రో (Blockchain Ledger Transparency)"
                    : "Cryptographic Blockchain Fund Tracking & Multi-Sig Escrows"}
                </h2>
              </div>
              <p className="text-xs text-slate-500">
                {isTelugu
                  ? "ఆ $1.1 ట్రిలియన్ల గ్యాప్ బడ్జెట్ నుండి ఏ దేశానికి, ఏ ప్రాజెక్టుకు ఎంత నిధులు వెళ్లాయో అవినీతికి తావులేకుండా Merkle-Root లెడ్జర్ ద్వారా ధృవీకరించండి."
                  : "Immutable smart contract escrows guaranteeing zero fund misallocation across all 4 regional hubs."}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono bg-indigo-50 text-indigo-800 border border-indigo-200 px-3 py-1 font-bold">
                MERKLE ROOT: 0x9f41...2b8a (VALIDATED)
              </span>
            </div>
          </div>

          {/* Blockchain Escrow Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BLOCKCHAIN_ESCROWS.map((tx) => (
              <div key={tx.txId} className="bg-slate-50 p-4 border border-slate-300 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <div className="flex items-center gap-2">
                    <BricsFlagIcon country={tx.country} showName={false} />
                    <span className="font-mono font-black text-slate-900 text-xs">{tx.txId}</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-800 border border-emerald-200 uppercase">
                    🔒 {tx.escrowStatus}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">{isTelugu ? "కేటాయించిన నిధులు:" : "Locked Capital:"}</span>
                    <strong className="text-slate-900 font-mono text-sm">{tx.allocatedUSD}</strong>
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-600">
                    <span>{isTelugu ? "గ్రహీత సంస్థ:" : "Escrow Trustee:"}</span>
                    <span className="font-semibold text-slate-800">{tx.recipientEntity}</span>
                  </div>
                </div>

                {/* Hash Box */}
                <div className="bg-white p-2 border border-slate-200 flex items-center justify-between text-[10px] font-mono text-slate-600">
                  <span className="truncate max-w-[280px]">{tx.cryptographicHash}</span>
                  <button
                    onClick={() => handleCopyHash(tx.cryptographicHash, tx.txId)}
                    className="text-slate-700 hover:text-amber-600 p-1 cursor-pointer"
                    title="Copy Hash"
                  >
                    {copiedTxId === tx.txId ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Consensus Signers */}
                <div className="text-[10px] text-slate-500 pt-1 flex items-center justify-between">
                  <span>Consensus Signers:</span>
                  <span className="font-mono font-semibold text-indigo-700">
                    {tx.consensusSignatures.join(", ")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FEATURE 4: 5-YEAR MACROECONOMIC GROWTH & JOB CREATION (2026-2030) */}
      {(activeSection === "all" || activeSection === "fiveyear") && (
        <div className="bg-white border border-slate-200 shadow-sm p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 bg-amber-500 text-slate-950 text-[10px] font-bold uppercase tracking-wider">
                  Feature 4
                </span>
                <h2 className="text-base font-bold uppercase tracking-tight text-slate-900">
                  {isTelugu
                    ? "📈 రాబోయే 5 ఏళ్ల ఆర్ధిక వృద్ధి & ఉద్యోగాల కల్పన అంచనాలు (2026–2030)"
                    : "5-Year Macroeconomic Growth & Employment Creation Projections (2026–2030)"}
                </h2>
              </div>
              <p className="text-xs text-slate-500">
                {isTelugu
                  ? "ప్రస్తుత $1.1 ట్రిలియన్ నిధుల కేటాయింపు ద్వారా రాబోయే 5 ఏళ్లలో GDP వృద్ధి మరియు ~37.7 లక్షల (3.77M) కొత్త ఉద్యోగాల కల్పన."
                  : "Compounding economic multiplier effects forecasting +2.35% average GDP expansion and 3.77 Million direct high-productivity jobs."}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono bg-amber-100 text-amber-900 border border-amber-300 px-3 py-1 font-bold">
                {isTelugu ? "మొత్తం ఉద్యోగాలు: 37.7 లక్షలు" : "Total Direct Jobs: 3.77 Million"}
              </span>
            </div>
          </div>

          {/* 4 Regional Spotlight Cards (Matching user specifications precisely) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Guangdong */}
            <div className="bg-slate-50 p-4 border border-slate-200 border-t-4 border-t-red-600">
              <div className="flex items-center justify-between mb-1">
                <BricsFlagIcon country="China" showName={true} />
                <span className="text-[10px] font-bold text-red-700 bg-red-50 px-1.5 py-0.5 border border-red-200">
                  $417.4B
                </span>
              </div>
              <h4 className="text-xs font-bold text-slate-900 uppercase mt-1">Guangdong, CN</h4>
              <div className="mt-2 space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">{isTelugu ? "కొత్త ఉద్యోగాలు:" : "New Jobs:"}</span>
                  <strong className="text-slate-900 font-mono">~12.0 లక్షలు (1.2M)</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{isTelugu ? "GDP వృద్ధి:" : "GDP Boost:"}</span>
                  <strong className="text-emerald-700 font-mono">+2.4% అదనపు</strong>
                </div>
              </div>
              <p className="text-[10px] text-slate-500 mt-2 border-t border-slate-200 pt-1.5 leading-tight">
                {isTelugu ? "డిజిటల్ & గ్రీన్ ఎనర్జీ స్మార్ట్ గ్రిడ్ ఉద్యోగాలు" : "Clean Energy & Smart Grid Jobs"}
              </p>
            </div>

            {/* Maharashtra */}
            <div className="bg-slate-50 p-4 border border-slate-200 border-t-4 border-t-amber-500">
              <div className="flex items-center justify-between mb-1">
                <BricsFlagIcon country="India" showName={true} />
                <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-1.5 py-0.5 border border-amber-200">
                  $325.5B
                </span>
              </div>
              <h4 className="text-xs font-bold text-slate-900 uppercase mt-1">Maharashtra, IN</h4>
              <div className="mt-2 space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">{isTelugu ? "కొత్త ఉద్యోగాలు:" : "New Jobs:"}</span>
                  <strong className="text-slate-900 font-mono">~15.0 లక్షలు (1.5M)</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{isTelugu ? "GDP వృద్ధి:" : "GDP Boost:"}</span>
                  <strong className="text-emerald-700 font-mono">+3.1% అదనపు</strong>
                </div>
              </div>
              <p className="text-[10px] text-slate-500 mt-2 border-t border-slate-200 pt-1.5 leading-tight">
                {isTelugu ? "గ్రామీణ టెక్నాలజీ & ఇన్ఫ్రా అగ్రి-IoT ఉద్యోగాలు" : "Rural Tech, Telecom & Agri-IoT Jobs"}
              </p>
            </div>

            {/* São Paulo */}
            <div className="bg-slate-50 p-4 border border-slate-200 border-t-4 border-t-emerald-600">
              <div className="flex items-center justify-between mb-1">
                <BricsFlagIcon country="Brazil" showName={true} />
                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-1.5 py-0.5 border border-emerald-200">
                  $212.6B
                </span>
              </div>
              <h4 className="text-xs font-bold text-slate-900 uppercase mt-1">São Paulo, BR</h4>
              <div className="mt-2 space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">{isTelugu ? "కొత్త ఉద్యోగాలు:" : "New Jobs:"}</span>
                  <strong className="text-slate-900 font-mono">~6.5 లక్షలు (650k)</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{isTelugu ? "GDP వృద్ధి:" : "GDP Boost:"}</span>
                  <strong className="text-emerald-700 font-mono">+1.8% అదనపు</strong>
                </div>
              </div>
              <p className="text-[10px] text-slate-500 mt-2 border-t border-slate-200 pt-1.5 leading-tight">
                {isTelugu ? "రవాణా, లాజిస్టిక్స్ & స్మార్ట్ సిటీ ఉపాధి" : "Urban Transit, Logistics & AI Fleet Jobs"}
              </p>
            </div>

            {/* Gauteng */}
            <div className="bg-slate-50 p-4 border border-slate-200 border-t-4 border-t-cyan-600">
              <div className="flex items-center justify-between mb-1">
                <BricsFlagIcon country="South Africa" showName={true} />
                <span className="text-[10px] font-bold text-cyan-800 bg-cyan-50 px-1.5 py-0.5 border border-cyan-200">
                  $144.4B
                </span>
              </div>
              <h4 className="text-xs font-bold text-slate-900 uppercase mt-1">Gauteng, ZA</h4>
              <div className="mt-2 space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">{isTelugu ? "కొత్త ఉద్యోగాలు:" : "New Jobs:"}</span>
                  <strong className="text-slate-900 font-mono">~4.2 లక్షలు (420k)</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{isTelugu ? "GDP వృద్ధి:" : "GDP Boost:"}</span>
                  <strong className="text-emerald-700 font-mono">+2.1% అదనపు</strong>
                </div>
              </div>
              <p className="text-[10px] text-slate-500 mt-2 border-t border-slate-200 pt-1.5 leading-tight">
                {isTelugu ? "పర్యావరణ, డీశాలినేషన్ & పరిశోధన ఉద్యోగాలు" : "Water Treatment, TVWS & Sanitation Jobs"}
              </p>
            </div>
          </div>

          {/* 5-Year Progression Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
            {/* Chart 1: Cumulative Job Creation (Lakhs) */}
            <div className="lg:col-span-7 bg-white p-4 border border-slate-200">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
                {isTelugu ? "సంవత్సరాల వారీగా ఉద్యోగాల కల్పన (లక్షలలో 2026-2030)" : "Cumulative Job Creation Progression (Lakhs)"}
              </h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={FIVE_YEAR_PROJECTIONS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="jobCreationGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} unit="L" />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: "11px" }} />
                    <Area
                      type="monotone"
                      dataKey="totalCumulativeJobsLakhs"
                      name={isTelugu ? "మొత్తం ఉద్యోగాలు (లక్షలలో)" : "Total Cumulative Jobs (Lakhs)"}
                      stroke="#d97706"
                      strokeWidth={3}
                      fill="url(#jobCreationGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Regional GDP Growth Comparison */}
            <div className="lg:col-span-5 bg-white p-4 border border-slate-200">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
                {isTelugu ? "ప్రాంతీయ GDP వృద్ధి రేటు (%)" : "Regional GDP Expansion Peak"}
              </h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[
                      { region: "Maharashtra (IN)", gdp: 3.1, fill: "#f59e0b" },
                      { region: "Guangdong (CN)", gdp: 2.4, fill: "#dc2626" },
                      { region: "Gauteng (ZA)", gdp: 2.1, fill: "#0284c7" },
                      { region: "São Paulo (BR)", gdp: 1.8, fill: "#16a34a" },
                    ]}
                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <XAxis dataKey="region" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 11 }} unit="%" domain={[0, 4]} />
                    <Tooltip />
                    <Bar dataKey="gdp" name={isTelugu ? "GDP వృద్ధి %" : "GDP Growth %"}>
                      <Cell fill="#f59e0b" />
                      <Cell fill="#dc2626" />
                      <Cell fill="#0284c7" />
                      <Cell fill="#16a34a" />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FEATURE 5: CITIZEN SENTIMENT & FEEDBACK NLP */}
      {(activeSection === "all" || activeSection === "sentiment") && (
        <div className="bg-white border border-slate-200 shadow-sm p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 bg-purple-700 text-white text-[10px] font-bold uppercase tracking-wider">
                  Feature 5
                </span>
                <h2 className="text-base font-bold uppercase tracking-tight text-slate-900">
                  {isTelugu
                    ? "💬 సిటిజన్ సెంటిమెంట్ అనాలిసిస్ (Sentiment & Feedback NLP Triage)"
                    : "Citizen Sentiment & Natural Language Feedback Intelligence"}
                </h2>
              </div>
              <p className="text-xs text-slate-500">
                {isTelugu
                  ? "15.9k, 12.4k వంటి మొత్తం 41,900 రిక్వెస్ట్‌లలో ప్రజల సమస్యలు, ప్రశంసలు మరియు పాలసీ సలహాలను AI ద్వారా విశ్లేషిస్తుంది."
                  : "Multi-lingual natural language processing parsing 41.9k citizen inputs into actionable sentiment polarity and emergency triage."}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono bg-purple-50 text-purple-900 border border-purple-200 px-3 py-1 font-bold">
                41,900 {isTelugu ? "పరిశీలించిన రికార్డులు" : "Verified Inputs Parsed"}
              </span>
            </div>
          </div>

          {/* Sentiment Summary Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-emerald-50 p-4 border border-emerald-200 border-l-4 border-l-emerald-600">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-emerald-900 uppercase">
                  {isTelugu ? "సానుకూల / ప్రశంసలు" : "Positive / Constructive"}
                </span>
                <strong className="text-xl font-black text-emerald-800">
                  {CITIZEN_SENTIMENT_DATA.positiveConstructivePct}%
                </strong>
              </div>
              <p className="text-[11px] text-emerald-700 mt-1">
                {isTelugu
                  ? "ఓపెన్ DPI పారదర్శకత మరియు సౌర మైక్రోగ్రిడ్ల అమలుపై అత్యధిక సంతృప్తి."
                  : "High public satisfaction with solar microgrid telemetry and open governance."}
              </p>
            </div>

            <div className="bg-rose-50 p-4 border border-rose-200 border-l-4 border-l-rose-600">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-rose-900 uppercase">
                  {isTelugu ? "అత్యవసర ఫిర్యాదులు" : "Urgent Grievances"}
                </span>
                <strong className="text-xl font-black text-rose-800">
                  {CITIZEN_SENTIMENT_DATA.urgentGrievancePct}%
                </strong>
              </div>
              <p className="text-[11px] text-rose-700 mt-1">
                {isTelugu
                  ? "గౌటెంగ్/కేప్ టౌన్ తాగునీటి సరఫరా మరియు బస్సుల ఆలస్యంపై అత్యవసర రిక్వెస్ట్లు."
                  : "Critical water pipeline leaks in Gauteng and bus schedule delays in São Paulo."}
              </p>
            </div>

            <div className="bg-amber-50 p-4 border border-amber-200 border-l-4 border-l-amber-600">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-amber-900 uppercase">
                  {isTelugu ? "పాలసీ సలహాలు" : "Policy Suggestions"}
                </span>
                <strong className="text-xl font-black text-amber-800">
                  {CITIZEN_SENTIMENT_DATA.policySuggestionPct}%
                </strong>
              </div>
              <p className="text-[11px] text-amber-700 mt-1">
                {isTelugu
                  ? "క్రాస్-బోర్డర్ డేటా గోప్యత మరియు గ్రీన్ ఎనర్జీ నిబంధనలపై సిటిజన్ సూచనలు."
                  : "Proposals on cross-border data sovereignty and RE100 green standards."}
              </p>
            </div>
          </div>

          {/* Regional Sentiment Table */}
          <div className="overflow-x-auto border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 text-white uppercase text-[10px] font-bold">
                <tr>
                  <th className="p-3">{isTelugu ? "ప్రాంతం" : "Regional Hub"}</th>
                  <th className="p-3">{isTelugu ? "పాజిటివ్ స్కోర్" : "Positive Score"}</th>
                  <th className="p-3">{isTelugu ? "ప్రధాన సమస్య (Top Concern)" : "Primary Concern"}</th>
                  <th className="p-3">{isTelugu ? "ప్రధాన ప్రశంస (Top Praise)" : "Key Commendation"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {CITIZEN_SENTIMENT_DATA.regionalSentimentIndex.map((r, i) => (
                  <tr key={i} className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">{r.region}</td>
                    <td className="p-3 font-mono font-bold text-emerald-700">{r.positiveScore}%</td>
                    <td className="p-3 text-rose-700">{r.topConcern}</td>
                    <td className="p-3 text-slate-600">{r.topPraise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
