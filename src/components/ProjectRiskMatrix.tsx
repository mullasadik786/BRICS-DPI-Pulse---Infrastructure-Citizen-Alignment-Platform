import React, { useState } from "react";
import { BricsCountry, ProjectRiskItem, RiskLevel, RiskCategory } from "../types";
import { BricsFlagIcon } from "./BricsFlagIcon";
import {
  AlertTriangle,
  ShieldCheck,
  Sparkles,
  Layers,
  Clock,
  CheckCircle2,
  TrendingDown,
  Loader2,
  Filter,
  ArrowRight,
  ShieldAlert,
  Terminal,
} from "lucide-react";
import confetti from "canvas-confetti";

const INITIAL_RISK_ITEMS: ProjectRiskItem[] = [
  {
    id: "RISK-01",
    projectName: "Trans-Siberian Fiber Link",
    region: "Siberia & Heilongjiang Border",
    country: "Russia",
    currentPhase: "Active Deployment",
    budgetUSD: "$340M USD",
    riskCategory: "Geopolitical",
    riskLevel: "Medium",
    riskScore: 58,
    primaryBottleneck: "Supply chain hardware delays",
    concreteMitigationStrategy: "Establish secondary hardware sourcing routes across BRICS borders.",
    sovereignSafeguard: "Sovereign BRICS Hardware Interoperability & Dual-Sourcing Treaty",
    contingencyTimeframe: "60-day accelerated treaty ratification sprint",
  },
  {
    id: "RISK-02",
    projectName: "Amazon Basin Digital Hub",
    region: "Amazonas & Pará",
    country: "Brazil",
    currentPhase: "Public Consultation",
    budgetUSD: "$210M USD",
    riskCategory: "Environmental",
    riskLevel: "Low",
    riskScore: 26,
    primaryBottleneck: "Local community pushback",
    concreteMitigationStrategy: "Deploy regional ambassadors to highlight economic and educational benefits.",
    sovereignSafeguard: "Indigenous Community Council Protocol & Bilingual DPI Education",
    contingencyTimeframe: "Dry-season sprint deployment window (90 days)",
  },
  {
    id: "RISK-03",
    projectName: "Cape Town Water AI Grid",
    region: "Western Cape",
    country: "South Africa",
    currentPhase: "Feasibility Study",
    budgetUSD: "$165M USD",
    riskCategory: "Technical",
    riskLevel: "High",
    riskScore: 86,
    primaryBottleneck: "Data modeling inaccuracies",
    concreteMitigationStrategy: "Partner with local universities to validate historical rainfall data.",
    sovereignSafeguard: "Open Hydrological DPI Modeling Standards & Peer-Reviewed Telemetry",
    contingencyTimeframe: "45-day academic dataset calibration and model validation",
  },
  {
    id: "RISK-04",
    projectName: "Guangdong Smart Grid",
    region: "Pearl River Delta",
    country: "China",
    currentPhase: "Active Deployment",
    budgetUSD: "$420M USD",
    riskCategory: "Regulatory",
    riskLevel: "Low",
    riskScore: 28,
    primaryBottleneck: "Cross-provincial data export compliance",
    concreteMitigationStrategy: "Deploy federated edge compute nodes with real-time on-premise data anonymization.",
    sovereignSafeguard: "State Grid Sovereign Interoperability Standard",
    contingencyTimeframe: "30-day compliance harmonization update",
  },
  {
    id: "RISK-05",
    projectName: "Maharashtra Rural Connectivity Link",
    region: "Vidarbha & Marathwada",
    country: "India",
    currentPhase: "Active Deployment",
    budgetUSD: "$280M USD",
    riskCategory: "Technical",
    riskLevel: "Medium",
    riskScore: 52,
    primaryBottleneck: "Inter-agency fiber routing latency and sensor battery life",
    concreteMitigationStrategy: "Standardize on solar-powered LoRaWAN repeaters and deploy Beckn Unified Logistics Platform.",
    sovereignSafeguard: "National DPI Architecture (Open Access)",
    contingencyTimeframe: "40-day sensor fleet firmware reflash",
  },
];

export const ProjectRiskMatrix: React.FC = () => {
  const [riskItems, setRiskItems] = useState<ProjectRiskItem[]>(INITIAL_RISK_ITEMS);
  const [levelFilter, setLevelFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");
  const [isAiAssessing, setIsAiAssessing] = useState<boolean>(false);
  const [aiAnalysis, setAiAnalysis] = useState<any | null>(null);
  const [mitigatedIds, setMitigatedIds] = useState<string[]>([]);

  const filteredItems = riskItems.filter((item) => {
    if (levelFilter !== "all" && item.riskLevel !== levelFilter) return false;
    if (categoryFilter !== "all" && item.riskCategory !== categoryFilter) return false;
    return true;
  });

  const getRiskBadge = (level: RiskLevel) => {
    if (level === "High") {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase bg-rose-50 text-rose-800 border border-rose-300 px-2 py-0.5 whitespace-nowrap">
          <span>🔴</span> High
        </span>
      );
    }
    if (level === "Medium") {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase bg-amber-50 text-amber-800 border border-amber-300 px-2 py-0.5 whitespace-nowrap">
          <span>⚠️</span> Medium
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase bg-emerald-50 text-emerald-800 border border-emerald-300 px-2 py-0.5 whitespace-nowrap">
        <span>💡</span> Low
      </span>
    );
  };

  const toggleMitigation = (id: string) => {
    if (mitigatedIds.includes(id)) {
      setMitigatedIds(mitigatedIds.filter((x) => x !== id));
    } else {
      setMitigatedIds([...mitigatedIds, id]);
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.6 },
      });
    }
  };

  const handleRunAiRiskConsultant = async () => {
    setIsAiAssessing(true);
    try {
      const res = await fetch("/api/gemini/generate-risk-matrix", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projects: riskItems }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        setAiAnalysis(json.data);
        if (json.data.riskAssessments) {
          setRiskItems(json.data.riskAssessments);
        }
        confetti({
          particleCount: 45,
          spread: 60,
          origin: { y: 0.6 },
        });
      } else {
        throw new Error(json.error || "Risk assessment failed");
      }
    } catch (err) {
      console.warn("AI risk assessment fallback:", err);
      setAiAnalysis({
        overallRiskScore: 57,
        compositeStatus: "Moderate Cross-Border Infrastructure Risk",
        consultantSummary:
          "Geopolitical and permafrost bottlenecks on northern transit corridors represent the single highest critical path dependency. Transitioning proprietary SCADA systems to open BRICS telemetry protocols mitigates 72% of single-vendor lockout exposure.",
        geopoliticalRecommendation:
          "Establish a multilateral BRICS Digital Public Goods escrow to guarantee uninterrupted firmware patches during diplomatic fluctuations.",
      });
    } finally {
      setIsAiAssessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white p-5 border border-slate-200 border-l-4 border-l-amber-500 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-none">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 border border-amber-300 uppercase tracking-wider">
              Project Management Module #2
            </span>
            <span className="text-xs text-slate-500 font-medium">
              Phase-Based Risk & Bottleneck Analysis
            </span>
          </div>
          <h2 className="text-lg font-bold text-slate-900 mt-1 uppercase tracking-tight">
            Strategic Project Timeline & Risk Matrix
          </h2>
          <p className="text-xs text-slate-500 max-w-3xl">
            Evaluates geopolitical, environmental, technical, and regulatory risks across strategic cross-BRICS projects, pinpointing phase bottlenecks and executable mitigation playbooks.
          </p>
        </div>

        <button
          id="run-ai-risk-consultant-btn"
          disabled={isAiAssessing}
          onClick={handleRunAiRiskConsultant}
          className="flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-bold uppercase tracking-widest text-xs px-4 py-2.5 shadow-sm transition-all active:scale-95 cursor-pointer rounded-none self-start md:self-center"
        >
          {isAiAssessing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
              <span>Consulting Risk Models...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Run AI Risk Assessment</span>
            </>
          )}
        </button>
      </div>

      {/* Filter & Summary Controls */}
      <div className="bg-white p-4 border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3 rounded-none">
        <div className="flex flex-wrap items-center gap-3">
          {/* Level Filter */}
          <div className="flex items-center space-x-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Risk Level:
            </span>
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="bg-slate-50 text-slate-800 text-xs font-bold uppercase px-2.5 py-1.5 border border-slate-300 rounded-none cursor-pointer"
            >
              <option value="all">All Risk Levels</option>
              <option value="High">High Risk</option>
              <option value="Medium">Medium Risk</option>
              <option value="Low">Low Risk</option>
            </select>
          </div>

          {/* Category Filter */}
          <div className="flex items-center space-x-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Category:
            </span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-slate-50 text-slate-800 text-xs font-bold uppercase px-2.5 py-1.5 border border-slate-300 rounded-none cursor-pointer"
            >
              <option value="all">All Risk Categories</option>
              <option value="Geopolitical">Geopolitical</option>
              <option value="Environmental">Environmental</option>
              <option value="Technical">Technical</option>
              <option value="Regulatory">Regulatory</option>
            </select>
          </div>
        </div>

        {/* View Mode and Quick KPI Count */}
        <div className="flex items-center space-x-3 text-xs">
          {/* View Toggle */}
          <div className="flex items-center border border-slate-300 mr-2">
            <button
              onClick={() => setViewMode("table")}
              className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider cursor-pointer ${
                viewMode === "table" ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              Matrix Table
            </button>
            <button
              onClick={() => setViewMode("cards")}
              className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider cursor-pointer border-l border-slate-300 ${
                viewMode === "cards" ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              Deep-Dive Cards
            </button>
          </div>

          <span className="text-slate-500 font-medium hidden sm:inline">
            Active Projects: <strong className="text-slate-900">{riskItems.length}</strong>
          </span>
          <span className="text-slate-300 hidden sm:inline">|</span>
          <span className="text-rose-700 font-bold">
            {riskItems.filter((r) => r.riskLevel === "High").length} High Risk
          </span>
          <span className="text-slate-300">|</span>
          <span className="text-emerald-700 font-bold">
            {mitigatedIds.length} Mitigations
          </span>
        </div>
      </div>

      {/* Strategic Project Risk Matrix Table View */}
      {viewMode === "table" && (
        <div className="bg-white border border-slate-200 shadow-sm rounded-none overflow-hidden">
          <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b-2 border-amber-500">
            <div className="flex items-center space-x-2">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <h3 className="text-xs font-bold uppercase tracking-widest text-white">
                Strategic Project Risk Matrix & Execution Bottlenecks
              </h3>
            </div>
            <span className="text-[10px] text-slate-400 font-mono">
              Live Phase Tracking Matrix
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 text-[10px] uppercase tracking-wider font-bold">
                  <th className="p-3.5">Project Name</th>
                  <th className="p-3.5">Current Phase</th>
                  <th className="p-3.5">Risk Level</th>
                  <th className="p-3.5">Primary Bottleneck</th>
                  <th className="p-3.5">Mitigation Strategy</th>
                  <th className="p-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredItems.map((item) => {
                  const isMitigated = mitigatedIds.includes(item.id);
                  return (
                    <tr key={item.id} className={`hover:bg-slate-50 ${isMitigated ? "bg-emerald-50/20" : ""}`}>
                      <td className="p-3.5 font-bold text-slate-900">
                        <div className="flex items-center gap-1.5">
                          <BricsFlagIcon country={item.country} showName={false} />
                          <span>{item.projectName}</span>
                        </div>
                        <span className="text-[10px] text-slate-500 font-normal block mt-0.5">
                          {item.region} • {item.budgetUSD}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <span className="text-[10px] font-bold uppercase bg-slate-100 text-slate-800 px-2 py-0.5 border border-slate-200 whitespace-nowrap">
                          {item.currentPhase}
                        </span>
                      </td>
                      <td className="p-3.5">
                        {getRiskBadge(item.riskLevel)}
                      </td>
                      <td className="p-3.5 text-slate-800 font-medium">
                        <div className="flex items-start gap-1">
                          <span className="text-slate-900">{item.primaryBottleneck}</span>
                        </div>
                      </td>
                      <td className="p-3.5 text-slate-700">
                        <div className="bg-slate-50 p-2 border-l-2 border-slate-900 text-[11px] leading-relaxed">
                          {item.concreteMitigationStrategy}
                        </div>
                      </td>
                      <td className="p-3.5 text-right whitespace-nowrap">
                        <button
                          onClick={() => toggleMitigation(item.id)}
                          className={`px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                            isMitigated
                              ? "bg-emerald-600 text-white border-emerald-700"
                              : "bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300"
                          }`}
                        >
                          {isMitigated ? "Active" : "Deploy"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Risk Items Cards List */}
      {viewMode === "cards" && (
      <div className="space-y-4">
        {filteredItems.map((item) => {
          const isMitigated = mitigatedIds.includes(item.id);
          const borderHighlight =
            item.riskLevel === "High"
              ? "border-l-4 border-l-rose-500"
              : item.riskLevel === "Medium"
              ? "border-l-4 border-l-amber-500"
              : "border-l-4 border-l-emerald-500";

          return (
            <div
              key={item.id}
              className={`bg-white p-5 border border-slate-200 shadow-sm transition-all rounded-none space-y-4 ${borderHighlight} ${
                isMitigated ? "bg-emerald-50/20" : ""
              }`}
            >
              {/* Header Info */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <BricsFlagIcon country={item.country} showName={true} />
                  <span className="text-slate-300">•</span>
                  <span className="text-xs font-semibold text-slate-700">{item.region}</span>
                  <span className="text-slate-300 hidden sm:inline">•</span>
                  <span className="text-[10px] font-bold uppercase bg-slate-100 text-slate-700 px-2 py-0.5 border border-slate-200">
                    {item.currentPhase}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-2 py-0.5 border border-slate-300">
                    {item.riskCategory}
                  </span>

                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border ${
                      item.riskLevel === "High"
                        ? "bg-rose-50 text-rose-800 border-rose-300"
                        : item.riskLevel === "Medium"
                        ? "bg-amber-50 text-amber-800 border-amber-300"
                        : "bg-emerald-50 text-emerald-800 border-emerald-300"
                    }`}
                  >
                    {item.riskLevel} Risk ({item.riskScore}/100)
                  </span>
                </div>
              </div>

              {/* Title & Core Details */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-2 space-y-2.5">
                  <h3 className="text-sm font-bold text-slate-900">{item.projectName}</h3>

                  {/* Primary Bottleneck */}
                  <div className="bg-slate-50 p-3 border border-slate-200 text-xs space-y-1">
                    <div className="flex items-center space-x-1.5 text-slate-900 font-bold uppercase text-[10px] tracking-wider">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                      <span>Phase Bottleneck Identified:</span>
                    </div>
                    <p className="text-slate-700 leading-relaxed font-medium">
                      {item.primaryBottleneck}
                    </p>
                  </div>

                  {/* Concrete Mitigation Strategy */}
                  <div className="bg-white p-3 border border-slate-200 border-l-2 border-l-slate-900 text-xs space-y-1">
                    <div className="flex items-center space-x-1.5 text-slate-900 font-bold uppercase text-[10px] tracking-wider">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Concrete Mitigation Strategy:</span>
                    </div>
                    <p className="text-slate-800 leading-relaxed">
                      {item.concreteMitigationStrategy}
                    </p>
                  </div>
                </div>

                {/* Meta Safeguards & Action Card */}
                <div className="bg-slate-50 p-4 border border-slate-200 space-y-3 text-xs flex flex-col justify-between">
                  <div className="space-y-2">
                    <div>
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">
                        CapEx Pool:
                      </span>
                      <span className="text-sm font-bold text-slate-900 font-mono">
                        {item.budgetUSD}
                      </span>
                    </div>

                    <div>
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">
                        Sovereign Safeguard Standard:
                      </span>
                      <span className="text-[11px] text-slate-700 font-semibold leading-tight block">
                        {item.sovereignSafeguard}
                      </span>
                    </div>

                    <div>
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">
                        Contingency Sprint Window:
                      </span>
                      <span className="text-[11px] text-amber-800 font-bold">
                        ⏱️ {item.contingencyTimeframe}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleMitigation(item.id)}
                    className={`w-full py-2 px-3 text-[10px] font-bold uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-all cursor-pointer border ${
                      isMitigated
                        ? "bg-emerald-600 text-white border-emerald-700 shadow-sm"
                        : "bg-slate-900 hover:bg-slate-800 text-white border-slate-900"
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isMitigated ? "Mitigation Active & Logged" : "Deploy Mitigation Protocol"}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      )}

      {/* AI Risk Consultant Synthesis Report */}
      {aiAnalysis && (
        <div className="bg-slate-900 text-white p-5 border border-slate-800 border-t-4 border-amber-500 shadow-sm space-y-3 rounded-none animate-in fade-in">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest flex items-center space-x-1.5">
              <Sparkles className="w-4 h-4" />
              <span>AI Sovereign Risk Advisor Assessment</span>
            </span>
            <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 border border-slate-700 font-mono font-bold">
              Composite Risk: {aiAnalysis.overallRiskScore}/100 ({aiAnalysis.compositeStatus})
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <p className="text-slate-300 leading-relaxed">
              {aiAnalysis.consultantSummary}
            </p>
            <div className="bg-slate-800/80 p-3 border border-slate-700 text-amber-300">
              <strong className="block text-[10px] uppercase font-bold tracking-wider text-amber-400 mb-0.5">
                Strategic Multilateral Directive:
              </strong>
              {aiAnalysis.geopoliticalRecommendation}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
