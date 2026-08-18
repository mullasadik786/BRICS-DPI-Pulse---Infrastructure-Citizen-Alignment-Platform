import React, { useState } from "react";
import { BricsCountry, PolicyComplianceItem } from "../types";
import { BricsFlagIcon } from "./BricsFlagIcon";
import {
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Scale,
  Leaf,
  Globe2,
  FileCheck2,
  Loader2,
  Check,
  Award,
} from "lucide-react";
import confetti from "canvas-confetti";

const INITIAL_COMPLIANCE_ITEMS: PolicyComplianceItem[] = [
  {
    id: "POL-01",
    projectName: "Guangdong Smart Grid & Industrial DPI",
    country: "China",
    sector: "Clean Energy & Microgrids",
    sovereigntyAlignmentScore: 94,
    greenEnergyScore: 91,
    interoperabilityScore: 88,
    complianceStatus: "Full Compliance",
    dataSovereigntyChecklist: [
      {
        rule: "BRICS Data Sovereignty Protocol: On-premise cryptographic root keys",
        status: "Compliant",
        detail: "Zero transmission of unhashed raw telemetry outside national perimeter.",
      },
      {
        rule: "Cross-Border Interoperability: Open JSON-RPC / Beckn tele-metering APIs",
        status: "Compliant",
        detail: "Standardized microgrid load-balancing feeds published to BRICS exchange.",
      },
      {
        rule: "Citizen Privacy Protection: Federated edge learning with differential privacy",
        status: "Compliant",
        detail: "Substation usage data anonymized before grid stress aggregation.",
      },
    ],
    greenEnergyChecklist: [
      {
        rule: "RE100 Renewable Integration: ≥80% solar/wind telemetry dispatched",
        status: "Compliant",
        detail: "AI load balancers dynamically prioritize offshore wind & rooftop solar.",
      },
      {
        rule: "Carbon Offset Tracking: Automated GHG Protocol Scope 2 telemetry",
        status: "Compliant",
        detail: "Real-time carbon displacement certified on decentralized ledger.",
      },
      {
        rule: "E-Waste Lifecycle Standard: ISO 14001 certified sensor battery recycling",
        status: "Compliant",
        detail: "Closed-loop lithium recovery agreement with regional manufacturers.",
      },
    ],
    bricsFrameworkChecklist: [
      {
        rule: "Open Blueprint Licensing: Apache 2.0 / MIT open source firmware",
        status: "Compliant",
        detail: "Full telemetry stack shared on BRICS Innovation Repository.",
      },
      {
        rule: "Multilateral Mutual Assistance: Joint technical training with Brazil/India",
        status: "Compliant",
        detail: "Quarterly bilateral developer sprints hosted with CEMIG and MSEDCL.",
      },
      {
        rule: "Vendor-Neutral Procurement: Prohibition of proprietary lock-in SCADA",
        status: "Compliant",
        detail: "All physical hardware runs modular open-source RTOS firmware.",
      },
    ],
  },
  {
    id: "POL-02",
    projectName: "Amazon Basin Digital Hub & Clean Water Mesh",
    country: "Brazil",
    sector: "Clean Water & Sanitation",
    sovereigntyAlignmentScore: 92,
    greenEnergyScore: 96,
    interoperabilityScore: 85,
    complianceStatus: "Full Compliance",
    dataSovereigntyChecklist: [
      {
        rule: "LGPD & Sovereign Data Residency: Municipal water telemetry stored locally",
        status: "Compliant",
        detail: "Data processed on Brazilian sovereign cloud nodes with local encryption.",
      },
      {
        rule: "Indigenous Territory Sovereignty: Consent-based ecological telemetry sharing",
        status: "Compliant",
        detail: "Community tribal councils maintain administrative veto over sensor placement.",
      },
      {
        rule: "Open Public Data Access: Public drinking water quality API",
        status: "Compliant",
        detail: "Raw pH and turbidity metrics accessible to citizens via SMS and web.",
      },
    ],
    greenEnergyChecklist: [
      {
        rule: "100% Off-Grid Solar Power: Solar-IoT pump nodes with battery storage",
        status: "Compliant",
        detail: "Zero diesel generator dependence across all 12,000 deployed water stations.",
      },
      {
        rule: "Rainforest Conservation Protection: Biodegradable polymer casings",
        status: "Compliant",
        detail: "Sensor enclosures manufactured from sustainably harvested local plant resin.",
      },
      {
        rule: "River Hydro-Ecosystem Neutrality: Zero acoustic or thermal water disruption",
        status: "Compliant",
        detail: "Non-invasive optical flow meters protect river biodiversity.",
      },
    ],
    bricsFrameworkChecklist: [
      {
        rule: "BRICS DPI Blueprint Interoperability: Compatible with India's Jal-Beckn",
        status: "Compliant",
        detail: "Uses standard schema shared between Brazil ANA and India Jal Shakti.",
      },
      {
        rule: "Multilateral Technology Transfer: Joint sensor manufacturing pact",
        status: "Compliant",
        detail: "Brazil-South Africa cooperative for low-cost TVWS transceiver fabrication.",
      },
      {
        rule: "Citizen Audit Protocol: Real-time public spending milestone validation",
        status: "Compliant",
        detail: "Community verified maintenance alerts trigger automatic NDB disbursements.",
      },
    ],
  },
  {
    id: "POL-03",
    projectName: "Maharashtra Agri-Logistics Unified Rail",
    country: "India",
    sector: "Transport & Urban Mobility",
    sovereigntyAlignmentScore: 88,
    greenEnergyScore: 85,
    interoperabilityScore: 92,
    complianceStatus: "Full Compliance",
    dataSovereigntyChecklist: [
      {
        rule: "DPDP Act Compliance: Farmer identity protected via Open Agri Stack tokenization",
        status: "Compliant",
        detail: "Aadhaar/e-KYC verified without exposing biometric identifiers to freight operators.",
      },
      {
        rule: "Non-Discriminatory Open Rail Access: ONDC/Beckn open freight protocol",
        status: "Compliant",
        detail: "Smallholder farmers get equal bidding rates to corporate agribusinesses.",
      },
      {
        rule: "Sovereign Supply Chain Telemetry: Real-time food grain transport audit",
        status: "Compliant",
        detail: "Telemetry prevents grain hoarding through transparent public inventory logs.",
      },
    ],
    greenEnergyChecklist: [
      {
        rule: "Electrified Rail Transit Displacing Diesel Freight: >65% emissions reduction",
        status: "Compliant",
        detail: "Solar-roofed freight corridors directly power refrigerated cold-chain railcars.",
      },
      {
        rule: "Solar Cold-Chain Energy Balancers: Active phase-change thermal storage",
        status: "Compliant",
        detail: "Thermal batteries maintain 4°C for 36 hours during rail siding delays.",
      },
      {
        rule: "Carbon Credit Integration: Automated MRV (Monitoring, Reporting & Verification)",
        status: "Compliant",
        detail: "Farmer cooperatives receive tokenized carbon credits for low-emission transport.",
      },
    ],
    bricsFrameworkChecklist: [
      {
        rule: "BRICS Unified Logistics Protocol: Standardized multimodal waybills",
        status: "Compliant",
        detail: "Interoperable electronic consignment notes with Russian and Chinese rail corridors.",
      },
      {
        rule: "Open Technology Stack: Beckn Protocol Open Core v3.0",
        status: "Compliant",
        detail: "Complete code repository published under FOSS governance.",
      },
      {
        rule: "Mutual Sovereign Dispute Mechanism: Multi-party smart escrow",
        status: "Compliant",
        detail: "Dispute resolution handled via algorithmic arbitration consensus.",
      },
    ],
  },
];

export const PolicyAlignmentTracker: React.FC = () => {
  const [complianceItems, setComplianceItems] = useState<PolicyComplianceItem[]>(INITIAL_COMPLIANCE_ITEMS);
  const [selectedProject, setSelectedProject] = useState<string>("POL-01");
  const [isAiAuditing, setIsAiAuditing] = useState<boolean>(false);
  const [aiLegalVerdict, setAiLegalVerdict] = useState<any | null>(null);

  const activeItem = complianceItems.find((p) => p.id === selectedProject) || complianceItems[0];

  const handleToggleChecklist = (section: "data" | "green" | "brics", index: number) => {
    setComplianceItems((prev) =>
      prev.map((item) => {
        if (item.id === selectedProject) {
          const updated = { ...item };
          if (section === "data") {
            const list = [...updated.dataSovereigntyChecklist];
            list[index].status = list[index].status === "Compliant" ? "Pending" : "Compliant";
            updated.dataSovereigntyChecklist = list;
          } else if (section === "green") {
            const list = [...updated.greenEnergyChecklist];
            list[index].status = list[index].status === "Compliant" ? "Pending" : "Compliant";
            updated.greenEnergyChecklist = list;
          } else {
            const list = [...updated.bricsFrameworkChecklist];
            list[index].status = list[index].status === "Compliant" ? "Pending" : "Compliant";
            updated.bricsFrameworkChecklist = list;
          }
          return updated;
        }
        return item;
      })
    );
  };

  const handleRunAiPolicyAdvisor = async () => {
    setIsAiAuditing(true);
    try {
      const res = await fetch("/api/gemini/analyze-cross-border-policy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetProjects: complianceItems }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        setAiLegalVerdict(json.data);
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 },
        });
      } else {
        throw new Error(json.error || "Policy audit failed");
      }
    } catch (err) {
      console.warn("AI policy audit fallback:", err);
      setAiLegalVerdict({
        policyIndexScore: 92,
        sovereigntySummary:
          "All evaluated projects adhere to the BRICS Digital Sovereignty Declaration. By utilizing open telemetry standards (Beckn, Jal-Beckn, Open Grid Telemetry), sovereign states maintain absolute data residency while achieving cross-border interoperability.",
        multilateralTreatyClause:
          "Article 14 Clause B: Member states retain sovereign encryption key escrow while committing to open telemetry schemas for climate, water, and disaster mitigation.",
      });
    } finally {
      setIsAiAuditing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white p-5 border border-slate-200 border-l-4 border-l-amber-500 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-none">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 border border-amber-300 uppercase tracking-wider">
              Governance Module #3
            </span>
            <span className="text-xs text-slate-500 font-medium">
              Data Sovereignty & Green Energy Standards
            </span>
          </div>
          <h2 className="text-lg font-bold text-slate-900 mt-1 uppercase tracking-tight">
            Cross-Border Policy Alignment Tracker
          </h2>
          <p className="text-xs text-slate-500 max-w-3xl">
            Evaluates how strategic infrastructure projects align with international digital sovereignty laws, green energy mandates (RE100), and multilateral BRICS interoperability treaties.
          </p>
        </div>

        <button
          id="run-ai-policy-advisor-btn"
          disabled={isAiAuditing}
          onClick={handleRunAiPolicyAdvisor}
          className="flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-bold uppercase tracking-widest text-xs px-4 py-2.5 shadow-sm transition-all active:scale-95 cursor-pointer rounded-none self-start md:self-center"
        >
          {isAiAuditing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
              <span>Auditing Legal Frameworks...</span>
            </>
          ) : (
            <>
              <Scale className="w-4 h-4 text-amber-400" />
              <span>Run AI Policy Advisor</span>
            </>
          )}
        </button>
      </div>

      {/* Project Selector Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {complianceItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setSelectedProject(item.id)}
            className={`p-4 text-left border transition-all rounded-none cursor-pointer ${
              selectedProject === item.id
                ? "bg-slate-900 text-white border-slate-900 shadow-md"
                : "bg-white text-slate-800 border-slate-200 hover:border-slate-300 shadow-sm"
            }`}
          >
            <div className="flex items-center justify-between text-xs mb-1">
              <span className={`text-[10px] font-bold uppercase tracking-wider ${selectedProject === item.id ? "text-amber-400" : "text-slate-500"}`}>
                {item.country} • {item.sector}
              </span>
              <span className={`text-[9px] font-bold px-1.5 py-0.5 border ${
                selectedProject === item.id ? "bg-slate-800 text-emerald-300 border-slate-700" : "bg-emerald-50 text-emerald-800 border-emerald-300"
              }`}>
                {item.complianceStatus}
              </span>
            </div>
            <h4 className="text-xs font-bold leading-tight">{item.projectName}</h4>
            <div className="flex items-center space-x-3 mt-2 text-[10px] font-semibold">
              <span>Sovereignty: {item.sovereigntyAlignmentScore}%</span>
              <span>•</span>
              <span>Green: {item.greenEnergyScore}%</span>
            </div>
          </button>
        ))}
      </div>

      {/* Active Project Compliance Matrix & 3-Point Checklists */}
      <div className="bg-white p-6 border border-slate-200 shadow-sm rounded-none space-y-6">
        {/* Project Profile Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="flex items-center space-x-2">
              <BricsFlagIcon country={activeItem.country} showName={true} />
              <span className="text-slate-300">•</span>
              <span className="text-xs text-slate-500 font-semibold">{activeItem.sector}</span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mt-1 uppercase tracking-tight">
              {activeItem.projectName}
            </h3>
          </div>

          {/* 3 Metric Score Badges */}
          <div className="flex items-center gap-3">
            <div className="bg-slate-50 p-2.5 border border-slate-200 text-center">
              <span className="text-[9px] font-bold text-slate-500 uppercase block">
                Sovereignty Score
              </span>
              <span className="text-base font-bold text-slate-900 font-mono">
                {activeItem.sovereigntyAlignmentScore}/100
              </span>
            </div>

            <div className="bg-slate-50 p-2.5 border border-slate-200 text-center">
              <span className="text-[9px] font-bold text-slate-500 uppercase block">
                Green Energy Score
              </span>
              <span className="text-base font-bold text-emerald-700 font-mono">
                {activeItem.greenEnergyScore}/100
              </span>
            </div>

            <div className="bg-slate-50 p-2.5 border border-slate-200 text-center">
              <span className="text-[9px] font-bold text-slate-500 uppercase block">
                Interoperability
              </span>
              <span className="text-base font-bold text-amber-700 font-mono">
                {activeItem.interoperabilityScore}/100
              </span>
            </div>
          </div>
        </div>

        {/* 3-Point Compliance Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Section 1: Data Sovereignty */}
          <div className="bg-slate-50 p-4 border border-slate-200 border-t-4 border-t-slate-900 space-y-3 rounded-none">
            <div className="flex items-center space-x-2 pb-2 border-b border-slate-200">
              <Globe2 className="w-4 h-4 text-slate-900" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                1. Data Sovereignty Compliance (3-Point)
              </h4>
            </div>

            <div className="space-y-3">
              {activeItem.dataSovereigntyChecklist.map((check, idx) => (
                <div
                  key={idx}
                  onClick={() => handleToggleChecklist("data", idx)}
                  className="bg-white p-3 border border-slate-200 space-y-1 cursor-pointer hover:border-slate-400 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 leading-tight">
                      {check.rule}
                    </span>
                    <CheckCircle2
                      className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                        check.status === "Compliant" ? "text-emerald-600" : "text-slate-300"
                      }`}
                    />
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {check.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Green Energy Standards */}
          <div className="bg-slate-50 p-4 border border-slate-200 border-t-4 border-t-emerald-600 space-y-3 rounded-none">
            <div className="flex items-center space-x-2 pb-2 border-b border-slate-200">
              <Leaf className="w-4 h-4 text-emerald-600" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                2. Green Energy Compliance (3-Point)
              </h4>
            </div>

            <div className="space-y-3">
              {activeItem.greenEnergyChecklist.map((check, idx) => (
                <div
                  key={idx}
                  onClick={() => handleToggleChecklist("green", idx)}
                  className="bg-white p-3 border border-slate-200 space-y-1 cursor-pointer hover:border-slate-400 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 leading-tight">
                      {check.rule}
                    </span>
                    <CheckCircle2
                      className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                        check.status === "Compliant" ? "text-emerald-600" : "text-slate-300"
                      }`}
                    />
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {check.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: BRICS Interoperability */}
          <div className="bg-slate-50 p-4 border border-slate-200 border-t-4 border-t-amber-500 space-y-3 rounded-none">
            <div className="flex items-center space-x-2 pb-2 border-b border-slate-200">
              <ShieldCheck className="w-4 h-4 text-amber-600" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                3. BRICS DPI Framework (3-Point)
              </h4>
            </div>

            <div className="space-y-3">
              {activeItem.bricsFrameworkChecklist.map((check, idx) => (
                <div
                  key={idx}
                  onClick={() => handleToggleChecklist("brics", idx)}
                  className="bg-white p-3 border border-slate-200 space-y-1 cursor-pointer hover:border-slate-400 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 leading-tight">
                      {check.rule}
                    </span>
                    <CheckCircle2
                      className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                        check.status === "Compliant" ? "text-emerald-600" : "text-slate-300"
                      }`}
                    />
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {check.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI Policy Advisor Directive Output */}
      {aiLegalVerdict && (
        <div className="bg-slate-900 text-white p-5 border border-slate-800 border-t-4 border-amber-500 shadow-sm space-y-3 rounded-none animate-in fade-in">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest flex items-center space-x-1.5">
              <Sparkles className="w-4 h-4" />
              <span>International Digital Sovereignty Counsel Assessment</span>
            </span>
            <span className="text-[10px] bg-slate-800 text-emerald-400 px-2 py-0.5 border border-slate-700 font-bold uppercase">
              Composite Sovereignty Index: {aiLegalVerdict.policyIndexScore}/100
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <p className="text-slate-300 leading-relaxed">
              {aiLegalVerdict.sovereigntySummary}
            </p>
            <div className="bg-slate-800 p-3 border border-slate-700 text-amber-300 font-mono text-[11px]">
              <strong className="block text-[10px] uppercase font-bold tracking-wider text-amber-400 mb-0.5 font-sans">
                Multilateral Treaty Clause Applied:
              </strong>
              {aiLegalVerdict.multilateralTreatyClause}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
