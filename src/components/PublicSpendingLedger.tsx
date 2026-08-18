import React, { useState } from "react";
import { InfrastructureProject, BricsCountry, InfrastructureSector } from "../types";
import { BricsFlagIcon } from "./BricsFlagIcon";
import {
  CheckCircle2,
  Clock,
  FileCheck2,
  AlertTriangle,
  Building2,
  ExternalLink,
  ShieldCheck,
  TrendingUp,
  Activity,
  Layers,
} from "lucide-react";
import confetti from "canvas-confetti";

interface PublicSpendingLedgerProps {
  projects: InfrastructureProject[];
  selectedCountry: BricsCountry;
  selectedSector: InfrastructureSector;
  onToggleMilestone: (projectId: string, milestoneIndex: number) => void;
}

export const PublicSpendingLedger: React.FC<PublicSpendingLedgerProps> = ({
  projects,
  selectedCountry,
  selectedSector,
  onToggleMilestone,
}) => {
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredProjects = projects.filter((p) => {
    if (selectedCountry !== "All BRICS+" && p.country !== selectedCountry) {
      return false;
    }
    if (selectedSector !== "All Sectors" && p.sector !== selectedSector) {
      return false;
    }
    if (statusFilter !== "all" && p.status !== statusFilter) {
      return false;
    }
    return true;
  });

  const handleMilestoneClick = (projId: string, idx: number, isCurrentlyDone: boolean) => {
    onToggleMilestone(projId, idx);
    if (!isCurrentlyDone) {
      confetti({
        particleCount: 35,
        spread: 50,
        origin: { y: 0.6 },
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner with Geometric Balance Styling */}
      <div className="bg-white p-5 border border-slate-200 border-l-4 border-l-amber-500 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-none">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 border border-amber-300 uppercase tracking-wider">
              Transparency & Verification
            </span>
            <span className="text-xs text-slate-500">
              Scope: <BricsFlagIcon country={selectedCountry} showName={true} />
            </span>
          </div>
          <h2 className="text-lg font-bold text-slate-900 mt-1 uppercase tracking-tight">
            Public Spending Lifecycle & DPI Impact Ledger
          </h2>
          <p className="text-xs text-slate-500 max-w-2xl">
            Track every infrastructure dollar from citizen complaint to tender award, physical sensor deployment, and verified public impact.
          </p>
        </div>

        {/* Status Filter */}
        <div className="flex items-center space-x-2">
          <select
            id="filter-project-status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-50 text-slate-700 text-xs font-bold uppercase tracking-wider px-3 py-2 border border-slate-300 focus:outline-none focus:border-amber-500 rounded-none cursor-pointer"
            aria-label="Filter by project status"
          >
            <option value="all">All Lifecycle Stages</option>
            <option value="Active Execution">Active Execution</option>
            <option value="Procurement">Procurement</option>
            <option value="Budget Approved">Budget Approved</option>
            <option value="Delivered">Delivered</option>
          </select>
        </div>
      </div>

      {/* Projects List */}
      <div className="space-y-4">
        {filteredProjects.length === 0 ? (
          <div className="bg-white border border-slate-200 p-12 text-center text-slate-500 shadow-sm rounded-none">
            <FileCheck2 className="w-8 h-8 mx-auto text-slate-400 mb-2" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-800">No infrastructure projects found</h3>
            <p className="text-xs text-slate-500 mt-1">
              Try adjusting your country or sector filters.
            </p>
          </div>
        ) : (
          filteredProjects.map((p) => {
            const isMisaligned = p.citizenAlignmentScore < 60;
            const completedCount = p.verifiedMilestones.filter((m) => m.completed).length;
            const totalMilestones = p.verifiedMilestones.length;
            const progressPercent = Math.round((completedCount / (totalMilestones || 1)) * 100);

            const borderAccent = isMisaligned
              ? "border-l-4 border-l-rose-500"
              : p.citizenAlignmentScore >= 85
              ? "border-l-4 border-l-emerald-500"
              : "border-l-4 border-l-amber-500";

            return (
              <div
                key={p.id}
                id={`project-card-${p.id}`}
                className={`bg-white p-5 border border-slate-200 shadow-sm transition-all rounded-none hover:border-slate-400 ${borderAccent}`}
              >
                {/* Header row */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
                  <div className="flex items-center space-x-2">
                    <BricsFlagIcon country={p.country} showName={true} />
                    <span className="text-slate-400">•</span>
                    <span className="text-xs font-semibold text-slate-800">{p.region}</span>
                    <span className="text-slate-400 hidden sm:inline">•</span>
                    <span className="text-[10px] text-slate-700 font-bold uppercase bg-slate-100 px-2 py-0.5 border border-slate-200 hidden sm:inline">
                      {p.sector}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border rounded-none ${
                        isMisaligned
                          ? "bg-rose-50 text-rose-800 border-rose-300"
                          : p.citizenAlignmentScore >= 85
                          ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                          : "bg-amber-50 text-amber-800 border-amber-300"
                      }`}
                    >
                      {p.citizenAlignmentScore}% Alignment
                    </span>

                    <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 font-bold uppercase tracking-wider border border-slate-300 rounded-none">
                      {p.status}
                    </span>
                  </div>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 my-4">
                  <div className="lg:col-span-2 space-y-2">
                    <h3 className="text-sm font-bold text-slate-900">{p.title}</h3>
                    <p className="text-xs text-slate-500">
                      Lead Agency: <span className="text-slate-800 font-semibold">{p.leadMinistry}</span>
                    </p>

                    {p.dpiStackUsed && (
                      <div className="bg-slate-50 p-2.5 border border-slate-200 flex items-center space-x-2 text-xs rounded-none">
                        <span className="text-[9px] text-amber-800 font-bold uppercase tracking-wider">
                          DPI Stack:
                        </span>
                        <span className="text-slate-800 font-mono text-[11px] font-semibold">
                          {p.dpiStackUsed}
                        </span>
                      </div>
                    )}

                    {p.crossBricsPartner && (
                      <p className="text-[11px] text-slate-600 font-medium">
                        🌐 Multilateral Partner: <span className="font-semibold text-slate-900">{p.crossBricsPartner}</span>
                      </p>
                    )}

                    {isMisaligned && (
                      <div className="bg-rose-50 p-2.5 border border-rose-200 text-xs text-rose-800 flex items-start space-x-2 rounded-none">
                        <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <strong>AI Misalignment Alert:</strong> Low citizen demand match (23%) and high CapEx ($180M). Recommended for scope restructuring into modular open DPI.
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Financial & Beneficiary Box */}
                  <div className="bg-slate-50 p-4 border border-slate-200 space-y-2.5 text-xs flex flex-col justify-between rounded-none">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Allocated CapEx:</span>
                      <span className="text-base font-bold text-slate-900">
                        ${p.allocatedBudgetUSD}M USD
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Spending Type:</span>
                      <span
                        className={`text-[10px] font-bold uppercase px-1.5 py-0.5 border ${
                          p.spendingType === "Digital Public Infrastructure (DPI)"
                            ? "text-emerald-900 bg-emerald-100 border-emerald-300"
                            : p.spendingType === "Hybrid Civil-Digital"
                            ? "text-slate-900 bg-slate-200 border-slate-300"
                            : "text-rose-900 bg-rose-100 border-rose-300"
                        }`}
                      >
                        {p.spendingType}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Beneficiary Target:</span>
                      <span className="text-slate-900 font-bold">
                        {(p.beneficiaryTarget / 1000000).toFixed(1)}M Citizens
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Est. Completion:</span>
                      <span className="text-slate-700 font-semibold">{p.completionDate}</span>
                    </div>
                  </div>
                </div>

                {/* Milestone Verification Progress */}
                <div className="pt-3 border-t border-slate-200 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                      Citizen & Auditor Milestone Verification ({completedCount}/{totalMilestones})
                    </span>
                    <span className="text-slate-900 font-bold uppercase text-[10px]">{progressPercent}% Verified</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {p.verifiedMilestones.map((milestone, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleMilestoneClick(p.id, idx, milestone.completed)}
                        className={`p-2.5 border text-left transition-all text-xs flex items-start space-x-2 rounded-none cursor-pointer ${
                          milestone.completed
                            ? "bg-emerald-50 border-emerald-300 text-emerald-950"
                            : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                            milestone.completed ? "text-emerald-600" : "text-slate-400"
                          }`}
                        />
                        <div className="space-y-0.5">
                          <p className="text-[11px] font-bold leading-tight text-slate-900">
                            {milestone.title}
                          </p>
                          <span className="text-[10px] text-slate-500 block">{milestone.date}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
