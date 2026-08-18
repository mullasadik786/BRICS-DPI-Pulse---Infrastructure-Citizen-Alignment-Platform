import React, { useState } from "react";
import {
  CitizenFeedback,
  InfrastructureProject,
  BricsCountry,
  InfrastructureSector,
  DpiBlueprint,
} from "./types";
import { INITIAL_FEEDBACKS, INITIAL_PROJECTS, DPI_BLUEPRINTS } from "./data/mockData";
import { Navbar, NavTabType } from "./components/Navbar";
import { HeroStatsBar } from "./components/HeroStatsBar";
import { CitizenFeedbackFeed } from "./components/CitizenFeedbackFeed";
import { SubmitFeedbackModal } from "./components/SubmitFeedbackModal";
import { InfrastructureMatrix } from "./components/InfrastructureMatrix";
import { AiBudgetRebalancer } from "./components/AiBudgetRebalancer";
import { DpiBlueprintExchange } from "./components/DpiBlueprintExchange";
import { PublicSpendingLedger } from "./components/PublicSpendingLedger";
import { PolicyMemoModal } from "./components/PolicyMemoModal";
import { DataDrivenBudgetAllocation } from "./components/DataDrivenBudgetAllocation";
import { ProjectRiskMatrix } from "./components/ProjectRiskMatrix";
import { PolicyAlignmentTracker } from "./components/PolicyAlignmentTracker";
import { ExecutiveReportExport } from "./components/ExecutiveReportExport";
import { PredictiveImpactWidget } from "./components/PredictiveImpactWidget";
import { GeoSpatialAndAdvancedAnalytics } from "./components/GeoSpatialAndAdvancedAnalytics";
import { BricsFlagIcon } from "./components/BricsFlagIcon";
import {
  Globe,
  BarChart3,
  SlidersHorizontal,
  Lightbulb,
  FileCheck2,
  Sparkles,
  AlertTriangle,
  Users,
  ShieldCheck,
  ArrowRight,
  TrendingUp,
  Layers,
  Zap,
  Radio,
  MapPin,
  CheckCircle2,
  Calculator,
  ShieldAlert,
  Scale,
  FileText,
} from "lucide-react";

export default function App() {
  const [feedbacks, setFeedbacks] = useState<CitizenFeedback[]>(INITIAL_FEEDBACKS);
  const [projects, setProjects] = useState<InfrastructureProject[]>(INITIAL_PROJECTS);
  const [blueprints] = useState<DpiBlueprint[]>(DPI_BLUEPRINTS);

  const [activeTab, setActiveTab] = useState<NavTabType>("overview");

  const [selectedCountry, setSelectedCountry] = useState<BricsCountry>("All BRICS+");
  const [selectedSector, setSelectedSector] = useState<InfrastructureSector>("All Sectors");
  const [userRole, setUserRole] = useState<"planner" | "citizen">("planner");

  // Modals state
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [isPolicyMemoModalOpen, setIsPolicyMemoModalOpen] = useState(false);
  const [memoData, setMemoData] = useState<any>(null);

  // Upvote feedback handler
  const handleUpvoteFeedback = (id: string) => {
    setFeedbacks((prev) =>
      prev.map((fb) =>
        fb.id === id
          ? {
              ...fb,
              upvotes: fb.upvotes + 1,
              verifiedCitizenCount: fb.verifiedCitizenCount + 1,
            }
          : fb
      )
    );
  };

  // Add new feedback handler
  const handleAddFeedback = (newFeedback: CitizenFeedback) => {
    setFeedbacks((prev) => [newFeedback, ...prev]);
  };

  // Toggle milestone verification
  const handleToggleMilestone = (projectId: string, milestoneIndex: number) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id === projectId) {
          const updatedMilestones = proj.verifiedMilestones.map((m, idx) =>
            idx === milestoneIndex ? { ...m, completed: !m.completed } : m
          );
          return { ...proj, verifiedMilestones: updatedMilestones };
        }
        return proj;
      })
    );
  };

  // Open policy memo from gaps or simulator
  const handleOpenPolicyMemo = (data: any) => {
    setMemoData(data);
    setIsPolicyMemoModalOpen(true);
  };

  // Navigate to blueprints from feedback
  const handleSelectBlueprint = (blueprintTitle: string) => {
    setActiveTab("blueprints");
  };

  // Filtered feedbacks based on country
  const displayedFeedbacks = feedbacks.filter((f) =>
    selectedCountry === "All BRICS+" ? true : f.country === selectedCountry
  );

  const displayedProjects = projects.filter((p) =>
    selectedCountry === "All BRICS+" ? true : p.country === selectedCountry
  );

  // Calculate alignment average
  const alignmentAvg = Math.round(
    displayedProjects.reduce((acc, p) => acc + p.citizenAlignmentScore, 0) /
      (displayedProjects.length || 1)
  );

  const totalCapEx = displayedProjects.reduce((acc, p) => acc + p.allocatedBudgetUSD, 0);
  const totalGaps = displayedProjects
    .filter((p) => p.citizenAlignmentScore < 60)
    .reduce((acc, p) => acc + p.allocatedBudgetUSD, 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Top Navigation Bar with 45-deg Geometric Branding */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedCountry={selectedCountry}
        setSelectedCountry={setSelectedCountry}
        selectedSector={selectedSector}
        setSelectedSector={setSelectedSector}
        onOpenSubmitModal={() => setIsSubmitModalOpen(true)}
        userRole={userRole}
        setUserRole={setUserRole}
      />

      {/* Global Hero Metrics Banner with Top Border Stripes */}
      <HeroStatsBar
        feedbacks={feedbacks}
        projects={projects}
        selectedCountry={selectedCountry}
        onOpenGapSynthesis={() => setActiveTab("gaps")}
        onOpenSimulator={() => setActiveTab("rebalance")}
      />

      {/* Main Workspace Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Persistent Sub-Navigation & Quick Tab Bar for non-overview tabs */}
        {activeTab !== "overview" && (
          <div className="mb-6 bg-slate-900 border-l-4 border-amber-500 p-3 sm:p-4 text-white shadow-md flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("overview");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="px-3 py-1.5 bg-amber-500 text-slate-950 text-xs font-black uppercase tracking-wider hover:bg-amber-400 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <span>← Overview</span>
              </button>
              <div className="h-4 w-[1px] bg-slate-700 hidden sm:block" />
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider hidden md:inline">
                Quick Jump:
              </span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {[
                  { id: "allocation", label: "1. Budget ($1.1T)" },
                  { id: "risks", label: "2. Risks" },
                  { id: "policy", label: "3. Policy" },
                  { id: "report", label: "4. Brief (PDF)" },
                  { id: "predictive", label: "5. 12-Mo ROI" },
                  { id: "geospatial", label: "6. Geo-Spatial" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id as any);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                      activeTab === item.id
                        ? "bg-amber-500 text-slate-950 border-amber-400 font-black shadow-sm"
                        : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 1: Geometric Balance Innovation Dashboard Overview */}
        {activeTab === "overview" && (
          <div className="space-y-8 animate-in fade-in">
            {/* 6 Core Functional Modules Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
              {/* Feature 1: Budget Allocation */}
              <div
                onClick={() => setActiveTab("allocation")}
                className="bg-white p-3.5 border border-slate-200 border-t-4 border-t-amber-500 hover:border-slate-400 transition-all cursor-pointer shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    <span className="flex items-center gap-1 text-amber-800 bg-amber-50 px-1.5 py-0.5 border border-amber-300">
                      <Calculator className="w-3 h-3 text-amber-600" /> Module 1
                    </span>
                    <span className="text-amber-700 font-bold">$1.1T</span>
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 uppercase">Data-Driven Budget Allocation</h3>
                  <p className="text-[10px] text-slate-500 mt-1 line-clamp-2">
                    Proportional allocation of $1.1T gap across Guangdong, Maharashtra, etc.
                  </p>
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[10px] font-bold text-amber-800 uppercase tracking-wider">
                  <span>Breakdown</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>

              {/* Feature 2: Risk Matrix */}
              <div
                onClick={() => setActiveTab("risks")}
                className="bg-white p-3.5 border border-slate-200 border-t-4 border-t-slate-900 hover:border-slate-400 transition-all cursor-pointer shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    <span className="flex items-center gap-1 text-slate-800 bg-slate-100 px-1.5 py-0.5 border border-slate-300">
                      <ShieldAlert className="w-3 h-3 text-slate-900" /> Module 2
                    </span>
                    <span className="text-rose-700 font-bold">5 Projects</span>
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 uppercase">Project Risk Matrix</h3>
                  <p className="text-[10px] text-slate-500 mt-1 line-clamp-2">
                    Phase-specific bottleneck assessment for Fiber Link, Amazon Hub, and Cape Town Grid.
                  </p>
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[10px] font-bold text-slate-900 uppercase tracking-wider">
                  <span>Risk Matrix</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>

              {/* Feature 3: Policy Tracker */}
              <div
                onClick={() => setActiveTab("policy")}
                className="bg-white p-3.5 border border-slate-200 border-t-4 border-t-emerald-600 hover:border-slate-400 transition-all cursor-pointer shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    <span className="flex items-center gap-1 text-emerald-800 bg-emerald-50 px-1.5 py-0.5 border border-emerald-300">
                      <Scale className="w-3 h-3 text-emerald-600" /> Module 3
                    </span>
                    <span className="text-emerald-700 font-bold">94% Compliant</span>
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 uppercase">Policy Alignment</h3>
                  <p className="text-[10px] text-slate-500 mt-1 line-clamp-2">
                    3-point compliance checklists for data sovereignty and RE100 green standards.
                  </p>
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[10px] font-bold text-emerald-700 uppercase tracking-wider">
                  <span>Checklists</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>

              {/* Feature 4: Executive Report */}
              <div
                onClick={() => setActiveTab("report")}
                className="bg-white p-3.5 border border-slate-200 border-t-4 border-t-cyan-600 hover:border-slate-400 transition-all cursor-pointer shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    <span className="flex items-center gap-1 text-cyan-800 bg-cyan-50 px-1.5 py-0.5 border border-cyan-300">
                      <FileText className="w-3 h-3 text-cyan-600" /> Module 4
                    </span>
                    <span className="text-cyan-700 font-bold">PDF Ready</span>
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 uppercase">Executive Brief</h3>
                  <p className="text-[10px] text-slate-500 mt-1 line-clamp-2">
                    Formal briefing compilation with downloadable Markdown, JSON data, and PDF.
                  </p>
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[10px] font-bold text-cyan-700 uppercase tracking-wider">
                  <span>Export</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>

              {/* Feature 5: Predictive Impact */}
              <div
                onClick={() => setActiveTab("predictive")}
                className="bg-white p-3.5 border border-slate-200 border-t-4 border-t-amber-600 hover:border-slate-400 transition-all cursor-pointer shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    <span className="flex items-center gap-1 text-amber-800 bg-amber-50 px-1.5 py-0.5 border border-amber-300">
                      <TrendingUp className="w-3 h-3 text-amber-600" /> Module 5
                    </span>
                    <span className="text-emerald-700 font-bold">+39.8% ROI</span>
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 uppercase">Predictive Impact</h3>
                  <p className="text-[10px] text-slate-500 mt-1 line-clamp-2">
                    12-Month social ROI forecasting using current $1.1T budget allocations.
                  </p>
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[10px] font-bold text-amber-800 uppercase tracking-wider">
                  <span>View 12-Mo ROI</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>

              {/* Feature 6: Geo-Spatial & Macro Growth */}
              <div
                onClick={() => setActiveTab("geospatial")}
                className="bg-slate-900 text-white p-3.5 border border-slate-800 border-t-4 border-t-amber-400 hover:border-slate-600 transition-all cursor-pointer shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    <span className="flex items-center gap-1 text-slate-950 bg-amber-400 px-1.5 py-0.5 font-black">
                      <Globe className="w-3 h-3 text-slate-950" /> Module 6
                    </span>
                    <span className="text-amber-400 font-bold">~37.7L Jobs</span>
                  </div>
                  <h3 className="text-xs font-bold text-white uppercase">Geo-Spatial & Growth</h3>
                  <p className="text-[10px] text-slate-400 mt-1 line-clamp-2">
                    Live telemetry map, AI maintenance alerts, blockchain escrows & 5-yr growth.
                  </p>
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                  <span>Live Map & Jobs</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </div>

            {/* 3-Column Geometric Dashboard Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column (3 cols): Citizen Feedback Stream + Alignment Card */}
              <section className="lg:col-span-3 flex flex-col gap-6">
                {/* Citizen Feedback Stream Card */}
                <div className="bg-white border border-slate-200 p-5 shadow-sm rounded-none">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                      Citizen Feedback Stream
                    </h2>
                    <span className="text-[10px] text-amber-600 font-bold uppercase">Live</span>
                  </div>

                  <div className="space-y-3">
                    {displayedFeedbacks.slice(0, 4).map((fb, idx) => {
                      const borderColor =
                        fb.urgencyLevel === "Critical"
                          ? "border-rose-500"
                          : fb.urgencyLevel === "High"
                          ? "border-amber-500"
                          : "border-emerald-500";

                      return (
                        <div
                          key={fb.id}
                          onClick={() => setActiveTab("feedbacks")}
                          className={`border-l-4 ${borderColor} pl-3 py-1.5 bg-slate-50/70 hover:bg-slate-100 transition-all cursor-pointer`}
                        >
                          <p className="text-xs font-bold text-slate-900 leading-tight">
                            {fb.category}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate mt-0.5">
                            {fb.region} • ~{(fb.estimatedBeneficiaries / 1000).toFixed(1)}k affected
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => setActiveTab("feedbacks")}
                    className="mt-5 w-full py-2 bg-slate-100 text-slate-700 text-[10px] font-bold uppercase tracking-widest hover:bg-slate-200 border border-slate-200 transition-colors cursor-pointer"
                  >
                    View All Feedback Stream
                  </button>
                </div>

                {/* Dark Contrast Module: Alignment Score */}
                <div className="bg-slate-900 text-white p-5 flex flex-col justify-between shadow-sm border border-slate-800 rounded-none flex-1">
                  <div>
                    <h2 className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-2">
                      Alignment Index
                    </h2>
                    <div className="text-4xl font-light tracking-tight text-white">
                      {alignmentAvg}
                      <span className="text-xl opacity-50">%</span>
                    </div>
                  </div>

                  <div className="h-2 w-full bg-slate-800 mt-4">
                    <div
                      className="h-full bg-amber-500"
                      style={{ width: `${Math.min(100, alignmentAvg)}%` }}
                    ></div>
                  </div>

                  <p className="text-[11px] text-slate-400 mt-4 leading-relaxed">
                    Citizen demand matching has increased by 18% following the rollout of modular BRICS open-source Digital Public Infrastructure.
                  </p>
                </div>
              </section>

              {/* Middle Column (6 cols): Infrastructure Priority Heatmap */}
              <section className="lg:col-span-6 flex flex-col gap-6">
                <div className="bg-white border border-slate-200 p-6 shadow-sm rounded-none flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                        National Infrastructure Priority Heatmap
                      </h2>
                      <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">
                        <BricsFlagIcon country={selectedCountry} showName={true} />
                      </span>
                    </div>

                    {/* Geometric Heatmap Grid Container */}
                    <div className="w-full h-72 bg-slate-100 flex items-center justify-center relative border border-slate-200 overflow-hidden">
                      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_center,_#0f172a_1px,_transparent_1px)] [background-size:16px_16px]"></div>

                      {/* 2x3 Geometric Grid Representation */}
                      <div className="grid grid-cols-3 gap-3 w-4/5 z-10">
                        {displayedProjects.slice(0, 6).map((proj, i) => {
                          const isHigh = proj.citizenAlignmentScore >= 80;
                          const isGap = proj.citizenAlignmentScore < 60;
                          return (
                            <div
                              key={proj.id}
                              onClick={() => setActiveTab("gaps")}
                              className={`p-3 aspect-video flex flex-col justify-between cursor-pointer transition-all border ${
                                isHigh
                                  ? "bg-emerald-500/20 border-emerald-600 text-emerald-950 hover:bg-emerald-500/30"
                                  : isGap
                                  ? "bg-amber-500/20 border-amber-600 text-amber-950 hover:bg-amber-500/30"
                                  : "bg-slate-300/40 border-slate-400 text-slate-800 hover:bg-slate-300/60"
                              }`}
                            >
                              <span className="text-[9px] font-bold uppercase tracking-wider block truncate">
                                {proj.sector.split(" & ")[0]}
                              </span>
                              <span className="text-xs font-extrabold">
                                {proj.citizenAlignmentScore}%
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Legend */}
                      <div className="absolute bottom-3 left-4 flex gap-4 text-[10px] font-medium text-slate-600 z-10 bg-white/90 px-2 py-1 border border-slate-200">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 bg-emerald-500"></span> High Alignment
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 bg-amber-500"></span> Gap Identified
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 bg-slate-400"></span> Moderate
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 3 Metric Stripes at Bottom */}
                  <div className="mt-6 grid grid-cols-3 gap-4">
                    <div className="p-3 bg-slate-50 border-t-2 border-slate-900">
                      <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                        Current CapEx
                      </p>
                      <p className="text-lg font-bold text-slate-900">${totalCapEx}M</p>
                    </div>

                    <div className="p-3 bg-slate-50 border-t-2 border-amber-500">
                      <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                        Identified Gap
                      </p>
                      <p className="text-lg font-bold text-slate-900">${totalGaps}M</p>
                    </div>

                    <div className="p-3 bg-slate-50 border-t-2 border-emerald-500">
                      <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                        Social ROI
                      </p>
                      <p className="text-lg font-bold text-emerald-700">+18.4%</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Right Column (3 cols): Strategic Innovation Projects + Amber Impact Module */}
              <section className="lg:col-span-3 flex flex-col gap-6">
                {/* Strategic Innovation Projects */}
                <div className="bg-white border border-slate-200 p-5 shadow-sm rounded-none">
                  <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">
                    Strategic Innovation Projects
                  </h2>

                  <div className="space-y-3">
                    {blueprints.slice(0, 3).map((bp, idx) => (
                      <div
                        key={bp.id}
                        onClick={() => setActiveTab("blueprints")}
                        className="flex gap-3 items-center hover:bg-slate-50 p-1.5 transition-all cursor-pointer border border-transparent hover:border-slate-200"
                      >
                        <div className="w-8 h-8 flex-shrink-0 bg-slate-100 border border-slate-300 flex items-center justify-center font-bold text-xs text-slate-700">
                          0{idx + 1}
                        </div>
                        <div className="overflow-hidden">
                          <p className="text-xs font-bold text-slate-900 leading-tight truncate">
                            {bp.title}
                          </p>
                          <p className="text-[10px] text-slate-500 mt-0.5">
                            {bp.originCountry} • -{bp.costSavingsPercentage}% CapEx
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => setActiveTab("blueprints")}
                    className="mt-4 w-full py-2 bg-slate-100 text-slate-700 text-[10px] font-bold uppercase tracking-widest hover:bg-slate-200 border border-slate-200 transition-colors cursor-pointer"
                  >
                    Open Blueprint Repo
                  </button>
                </div>

                {/* Live Predictive Impact Widget (Compact Overview Mode) */}
                <PredictiveImpactWidget
                  compact={true}
                  onNavigateToFullView={() => setActiveTab("predictive")}
                />
              </section>
            </div>
          </div>
        )}

        {/* Tab 2: Feature Module 1 - Data-Driven Budget Allocation */}
        {activeTab === "allocation" && <DataDrivenBudgetAllocation />}

        {/* Tab 3: Feature Module 2 - Project Timeline & Risk Matrix */}
        {activeTab === "risks" && <ProjectRiskMatrix />}

        {/* Tab 4: Feature Module 3 - Cross-Border Policy Alignment Tracker */}
        {activeTab === "policy" && <PolicyAlignmentTracker />}

        {/* Tab 5: Feature Module 4 - Executive PDF & Report Export */}
        {activeTab === "report" && <ExecutiveReportExport />}

        {/* Tab 6: Feature Module 5 - Predictive Impact & 12-Month Social ROI Engine */}
        {activeTab === "predictive" && <PredictiveImpactWidget />}

        {/* Tab 7: Feature Module 6 - Real-Time Geo-Spatial Mapping, AI Maintenance & 5-Year Macro Growth */}
        {activeTab === "geospatial" && <GeoSpatialAndAdvancedAnalytics />}

        {/* Tab 7: Multilingual Citizen Voice Feed */}
        {activeTab === "feedbacks" && (
          <CitizenFeedbackFeed
            feedbacks={feedbacks}
            onUpvoteFeedback={handleUpvoteFeedback}
            onSelectBlueprint={handleSelectBlueprint}
            selectedCountry={selectedCountry}
            selectedSector={selectedSector}
            onOpenSubmitModal={() => setIsSubmitModalOpen(true)}
          />
        )}

        {/* Tab 7: Infrastructure Priority & Gap Heatmap */}
        {activeTab === "gaps" && (
          <InfrastructureMatrix
            feedbacks={feedbacks}
            projects={projects}
            selectedCountry={selectedCountry}
            selectedSector={selectedSector}
            onOpenPolicyMemo={handleOpenPolicyMemo}
            onSelectBlueprint={handleSelectBlueprint}
          />
        )}

        {/* Tab 8: AI Budget & DPI Impact Simulator */}
        {activeTab === "rebalance" && (
          <AiBudgetRebalancer
            selectedCountry={selectedCountry}
            onOpenPolicyMemoWithData={handleOpenPolicyMemo}
          />
        )}

        {/* Tab 9: BRICS DPI Open Blueprints */}
        {activeTab === "blueprints" && (
          <DpiBlueprintExchange
            blueprints={blueprints}
            feedbacks={feedbacks}
            onOpenReportWithBlueprint={() => setIsSubmitModalOpen(true)}
          />
        )}

        {/* Tab 10: Public Spending & Impact Verification Ledger */}
        {activeTab === "ledger" && (
          <PublicSpendingLedger
            projects={projects}
            selectedCountry={selectedCountry}
            selectedSector={selectedSector}
            onToggleMilestone={handleToggleMilestone}
          />
        )}
      </main>

      {/* Geometric Footer */}
      <footer className="px-8 py-4 bg-white border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-2 text-[10px] font-medium text-slate-500 uppercase tracking-widest mt-auto print:hidden">
        <span className="font-bold text-slate-700">© 2026 BRICS INFRASTRUCTURE COUNCIL • THEME: INNOVATION</span>
        <span className="text-amber-600 font-bold">SYSTEM STATUS: OPERATIONAL</span>
        <span>DPI PROTOCOL SECURED v4.0.1</span>
      </footer>

      {/* Modals */}
      <SubmitFeedbackModal
        isOpen={isSubmitModalOpen}
        onClose={() => setIsSubmitModalOpen(false)}
        onSubmit={handleAddFeedback}
        defaultCountry={selectedCountry}
      />

      <PolicyMemoModal
        isOpen={isPolicyMemoModalOpen}
        onClose={() => setIsPolicyMemoModalOpen(false)}
        selectedCountry={selectedCountry}
        memoData={memoData}
      />
    </div>
  );
}
