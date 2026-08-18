import React from "react";
import { CitizenFeedback, InfrastructureProject, BricsCountry } from "../types";
import { BricsFlagIcon } from "./BricsFlagIcon";
import {
  TrendingUp,
  AlertTriangle,
  Users,
  ShieldCheck,
  Zap,
  Sparkles,
  RefreshCw,
  Coins,
} from "lucide-react";

interface HeroStatsBarProps {
  feedbacks: CitizenFeedback[];
  projects: InfrastructureProject[];
  selectedCountry: BricsCountry;
  onOpenGapSynthesis: () => void;
  onOpenSimulator: () => void;
}

export const HeroStatsBar: React.FC<HeroStatsBarProps> = ({
  feedbacks,
  projects,
  selectedCountry,
  onOpenGapSynthesis,
  onOpenSimulator,
}) => {
  // Calculate dynamic metrics
  const totalBeneficiaries = feedbacks.reduce(
    (acc, curr) => acc + (curr.estimatedBeneficiaries || 0),
    0
  );

  const criticalIssues = feedbacks.filter(
    (f) => f.urgencyLevel === "Critical" || f.urgencyScore >= 85
  ).length;

  const totalAllocatedBudget = projects.reduce(
    (acc, curr) => acc + curr.allocatedBudgetUSD,
    0
  );

  // Misaligned budget: projects with alignment score < 60
  const misalignedBudget = projects
    .filter((p) => p.citizenAlignmentScore < 60)
    .reduce((acc, curr) => acc + curr.allocatedBudgetUSD, 0);

  // Weighted Average Alignment Score
  const avgAlignment = Math.round(
    projects.reduce((acc, p) => acc + p.citizenAlignmentScore, 0) / (projects.length || 1)
  );

  // DPI Projects percentage
  const dpiProjectsCount = projects.filter(
    (p) => p.spendingType === "Digital Public Infrastructure (DPI)"
  ).length;

  return (
    <div className="bg-white border-b border-slate-200 py-6 px-4 sm:px-6 lg:px-8 text-slate-900">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Banner with Geometric Balance Split: Info Left + Actions Right */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-900 text-white p-5 border-l-4 border-amber-500 shadow-sm rounded-none">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 bg-slate-800 px-2 py-0.5 border border-slate-700">
                BRICS DPI Telemetry
              </span>
              <span className="text-xs text-slate-400">
                Scope: <BricsFlagIcon country={selectedCountry} showName={true} />
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              National Infrastructure & Citizen Demand Pulse
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Consolidating multilingual citizen feedback across BRICS+ territories to identify infrastructure bottlenecks, prevent misaligned public spending, and accelerate modular DPI deployment.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start lg:self-center">
            <button
              id="ai-gap-synthesis-quick-btn"
              onClick={onOpenGapSynthesis}
              className="flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold uppercase tracking-widest px-3.5 py-2.5 border border-slate-700 transition-all active:scale-95 cursor-pointer rounded-none"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>AI Gap Triage</span>
            </button>

            <button
              id="ai-rebalance-quick-btn"
              onClick={onOpenSimulator}
              className="flex items-center space-x-1.5 bg-amber-500 hover:bg-amber-400 text-slate-900 text-xs font-bold uppercase tracking-widest px-3.5 py-2.5 transition-all active:scale-95 cursor-pointer rounded-none"
            >
              <Coins className="w-3.5 h-3.5 text-slate-900" />
              <span>Budget Rebalancer</span>
            </button>
          </div>
        </div>

        {/* 4 Metric Cards with Geometric Balance Solid Top Borders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Citizen Alignment Index */}
          <div className="bg-white p-5 border border-slate-200 border-t-4 border-slate-900 shadow-sm rounded-none">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span className="font-bold uppercase tracking-widest text-[10px]">Alignment Score</span>
              <ShieldCheck className="w-4 h-4 text-slate-900" />
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-light text-slate-900">
                {avgAlignment}<span className="text-lg opacity-60">%</span>
              </span>
              <span
                className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-none ${
                  avgAlignment >= 80
                    ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                    : avgAlignment >= 60
                    ? "bg-amber-100 text-amber-800 border border-amber-300"
                    : "bg-rose-100 text-rose-800 border border-rose-300"
                }`}
              >
                {avgAlignment >= 80 ? "Optimal" : "Drift"}
              </span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 mt-3">
              <div
                className="h-full bg-slate-900"
                style={{ width: `${Math.min(100, avgAlignment)}%` }}
              ></div>
            </div>
            <p className="text-[11px] text-slate-500 mt-2">
              Demand correlation with national capital pipelines
            </p>
          </div>

          {/* Card 2: Triaged Feedback & Citizenry Impacted */}
          <div className="bg-white p-5 border border-slate-200 border-t-4 border-amber-500 shadow-sm rounded-none">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span className="font-bold uppercase tracking-widest text-[10px]">Citizen Voice Stream</span>
              <Users className="w-4 h-4 text-amber-500" />
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-light text-slate-900">
                {feedbacks.length} <span className="text-sm font-normal text-slate-500">Reports</span>
              </span>
              <span className="text-[10px] text-rose-700 font-bold uppercase tracking-wider bg-rose-50 px-1.5 py-0.5 border border-rose-200">
                {criticalIssues} Urgent
              </span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 mt-3">
              <div className="h-full bg-amber-500 w-[72%]"></div>
            </div>
            <p className="text-[11px] text-slate-500 mt-2">
              Affecting {(totalBeneficiaries / 1000000).toFixed(1)}M citizens across 7 languages
            </p>
          </div>

          {/* Card 3: Capital Misalignment Flagged */}
          <div className="bg-white p-5 border border-slate-200 border-t-4 border-rose-500 shadow-sm rounded-none">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span className="font-bold uppercase tracking-widest text-[10px]">Identified Spend Gap</span>
              <AlertTriangle className="w-4 h-4 text-rose-500" />
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-light text-slate-900">
                ${misalignedBudget}M
              </span>
              <span className="text-xs text-slate-500 font-medium">
                of ${totalAllocatedBudget}M
              </span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 mt-3">
              <div className="h-full bg-rose-500 w-[45%]"></div>
            </div>
            <p className="text-[11px] text-slate-500 mt-2">
              Low-impact legacy contracts flagged for DPI transition
            </p>
          </div>

          {/* Card 4: DPI Multiplier & Open Blueprints */}
          <div className="bg-white p-5 border border-slate-200 border-t-4 border-emerald-500 shadow-sm rounded-none">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span className="font-bold uppercase tracking-widest text-[10px]">Social & Economic ROI</span>
              <Zap className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-light text-slate-900">
                3.4x <span className="text-sm font-normal text-slate-500">ROI</span>
              </span>
              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-1.5 py-0.5 border border-emerald-200">
                -58% Cost
              </span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 mt-3">
              <div className="h-full bg-emerald-500 w-[88%]"></div>
            </div>
            <p className="text-[11px] text-slate-500 mt-2">
              {dpiProjectsCount} open modular DPI stacks in active rollout
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
