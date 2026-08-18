import React, { useState } from "react";
import { DpiBlueprint, CitizenFeedback } from "../types";
import { BricsFlagIcon } from "./BricsFlagIcon";
import {
  Lightbulb,
  ExternalLink,
  Code2,
  CheckCircle2,
  Zap,
  TrendingDown,
  Layers,
  ArrowUpRight,
  Sparkles,
  Share2,
  ShieldCheck,
} from "lucide-react";
import confetti from "canvas-confetti";

interface DpiBlueprintExchangeProps {
  blueprints: DpiBlueprint[];
  feedbacks: CitizenFeedback[];
  onOpenReportWithBlueprint: (blueprint: DpiBlueprint) => void;
}

export const DpiBlueprintExchange: React.FC<DpiBlueprintExchangeProps> = ({
  blueprints,
  feedbacks,
  onOpenReportWithBlueprint,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [deployedSuccess, setDeployedSuccess] = useState<string | null>(null);

  const categories = [
    "all",
    "Clean Water & Sanitation",
    "Healthcare DPI & Cold-chain",
    "Digital Connectivity & Telecom",
    "Clean Energy & Microgrids",
    "Flood & Climate Resilience",
  ];

  const filteredBlueprints = blueprints.filter((bp) => {
    if (selectedCategory !== "all" && bp.category !== selectedCategory) {
      return false;
    }
    return true;
  });

  const handleSimulateDeploy = (bp: DpiBlueprint) => {
    setDeployedSuccess(bp.id);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
    });
    setTimeout(() => setDeployedSuccess(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner with Geometric Balance Styling */}
      <div className="bg-white p-5 border border-slate-200 border-l-4 border-l-amber-500 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-none">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 border border-amber-300 uppercase tracking-wider">
              BRICS Innovation Repository
            </span>
            <span className="text-xs text-slate-500">Open-Source Digital Public Goods</span>
          </div>
          <h2 className="text-lg font-bold text-slate-900 mt-1 uppercase tracking-tight">
            Multilateral DPI Blueprint Exchange
          </h2>
          <p className="text-xs text-slate-500 max-w-2xl">
            Interoperable, open-source technology blueprints shared across BRICS+ nations. Match local citizen grievances in one country to proven DPI solutions deployed in another.
          </p>
        </div>

        {/* Category filters */}
        <div className="flex items-center space-x-1.5 overflow-x-auto no-scrollbar">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-slate-50 text-slate-700 text-xs font-bold uppercase tracking-wider px-3 py-2 border border-slate-300 focus:outline-none focus:border-amber-500 rounded-none cursor-pointer"
            aria-label="Filter by blueprint category"
          >
            <option value="all">All DPI Categories</option>
            {categories.filter((c) => c !== "all").map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {deployedSuccess && (
        <div className="bg-emerald-50 border-2 border-emerald-600 p-4 text-emerald-950 text-xs flex items-center justify-between animate-in fade-in rounded-none">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>
              <strong>DPI Sandbox Initialized:</strong> Open-source telemetry containers and interoperable API gateways configured for cross-border testing.
            </span>
          </div>
        </div>
      )}

      {/* Blueprints Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBlueprints.map((bp) => {
          // Find matching citizen complaints in other countries
          const matchingFeedbacks = feedbacks.filter(
            (f) =>
              f.category === bp.category &&
              f.country !== bp.originCountry
          );

          return (
            <div
              key={bp.id}
              id={`blueprint-card-${bp.id}`}
              className="bg-white p-5 border border-slate-200 border-t-4 border-amber-500 shadow-sm hover:border-slate-900 transition-all flex flex-col justify-between space-y-4 rounded-none"
            >
              {/* Card Top */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-900 bg-slate-100 px-2 py-0.5 border border-slate-200 uppercase tracking-widest">
                    {bp.category}
                  </span>
                  <div className="flex items-center space-x-1.5 text-xs text-slate-500">
                    <span className="text-[10px] font-bold uppercase">Origin:</span>
                    <BricsFlagIcon country={bp.originCountry} showName={true} />
                  </div>
                </div>

                <h3 className="text-sm font-bold text-slate-900 leading-snug">{bp.title}</h3>

                <p className="text-xs text-slate-600 leading-relaxed">{bp.description}</p>

                {/* Key Features */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[9px] text-slate-500 uppercase font-bold tracking-widest block">
                    Core Specifications:
                  </span>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {bp.keyFeatures.map((feat, i) => (
                      <li key={i} className="flex items-start space-x-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span className="text-[11px] leading-tight">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Architecture Stack Badges */}
                <div className="space-y-1 pt-1">
                  <span className="text-[9px] text-slate-500 uppercase font-bold tracking-widest block">
                    Open Stack:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {bp.architectureStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-slate-50 text-slate-700 px-2 py-0.5 border border-slate-200 font-mono font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Cost Savings & Open Standard */}
                <div className="bg-slate-50 p-2.5 border border-slate-200 flex items-center justify-between text-xs rounded-none">
                  <div>
                    <span className="text-[9px] text-slate-500 block uppercase font-bold tracking-wider">
                      Standard
                    </span>
                    <span className="text-slate-800 font-semibold text-[11px]">
                      {bp.openStandard}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-slate-500 block uppercase font-bold tracking-wider">
                      CapEx Savings
                    </span>
                    <span className="text-emerald-700 font-bold text-xs">
                      -{bp.costSavingsPercentage}% vs Monolith
                    </span>
                  </div>
                </div>

                {/* Cross-border matches */}
                {matchingFeedbacks.length > 0 && (
                  <div className="bg-amber-50 p-2.5 border border-amber-200 text-xs space-y-1 rounded-none">
                    <span className="text-[10px] font-bold text-amber-900 uppercase tracking-wider flex items-center space-x-1">
                      <Sparkles className="w-3 h-3 text-amber-600" />
                      <span>{matchingFeedbacks.length} Cross-BRICS Demand Matches</span>
                    </span>
                    <p className="text-[11px] text-slate-700">
                      Can directly resolve active citizen complaints in{" "}
                      <strong>
                        {[...new Set(matchingFeedbacks.map((f) => f.country))].join(", ")}
                      </strong>.
                    </p>
                  </div>
                )}
              </div>

              {/* Card Footer: Action Button */}
              <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  ⚡ {bp.deployedInCount} Deployments
                </span>
                <button
                  id={`deploy-sandbox-btn-${bp.id}`}
                  onClick={() => handleSimulateDeploy(bp)}
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 flex items-center space-x-1.5 transition-colors cursor-pointer rounded-none"
                >
                  <Code2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Sandbox Test</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
