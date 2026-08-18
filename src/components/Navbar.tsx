import React, { useRef } from "react";
import { BricsCountry, InfrastructureSector } from "../types";
import { BricsFlagIcon } from "./BricsFlagIcon";
import {
  Globe,
  SlidersHorizontal,
  BarChart3,
  Lightbulb,
  FileCheck2,
  PlusCircle,
  Sparkles,
  Layers,
  Activity,
  Layers2,
  Calculator,
  ShieldAlert,
  Scale,
  FileText,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  Menu,
  CheckCircle2,
} from "lucide-react";

export type NavTabType =
  | "overview"
  | "geospatial"
  | "feedbacks"
  | "gaps"
  | "allocation"
  | "risks"
  | "policy"
  | "report"
  | "predictive"
  | "rebalance"
  | "blueprints"
  | "ledger";

interface NavbarProps {
  activeTab: NavTabType;
  setActiveTab: (tab: NavTabType) => void;
  selectedCountry: BricsCountry;
  setSelectedCountry: (country: BricsCountry) => void;
  selectedSector: InfrastructureSector;
  setSelectedSector: (sector: InfrastructureSector) => void;
  onOpenSubmitModal: () => void;
  userRole: "planner" | "citizen";
  setUserRole: (role: "planner" | "citizen") => void;
}

const BRICS_COUNTRIES: BricsCountry[] = [
  "All BRICS+",
  "Brazil",
  "Russia",
  "India",
  "China",
  "South Africa",
  "UAE",
  "Egypt",
  "Ethiopia",
  "Iran",
];

const SECTORS: InfrastructureSector[] = [
  "All Sectors",
  "Clean Water & Sanitation",
  "Clean Energy & Microgrids",
  "Digital Connectivity & Telecom",
  "Transport & Urban Mobility",
  "Healthcare DPI & Cold-chain",
  "Flood & Climate Resilience",
];

interface TabItem {
  id: NavTabType;
  label: string;
  shortLabel?: string;
  badge?: string;
  icon: React.ComponentType<{ className?: string }>;
  group: "Strategic" | "Core";
}

const ALL_TABS: TabItem[] = [
  { id: "overview", label: "Dashboard Overview", shortLabel: "Overview", icon: Layers, group: "Core" },
  { id: "allocation", label: "1. $1.1T Budget Allocation", shortLabel: "1. Budget ($1.1T)", badge: "Module 1", icon: Calculator, group: "Strategic" },
  { id: "risks", label: "2. Project Risk Matrix", shortLabel: "2. Risks & Bottlenecks", badge: "Module 2", icon: ShieldAlert, group: "Strategic" },
  { id: "policy", label: "3. Policy Alignment", shortLabel: "3. Policy & ESG", badge: "Module 3", icon: Scale, group: "Strategic" },
  { id: "report", label: "4. Executive Brief", shortLabel: "4. Executive Report", badge: "Module 4", icon: FileText, group: "Strategic" },
  { id: "predictive", label: "5. Predictive Impact", shortLabel: "5. 12-Mo ROI (+39.8%)", badge: "Module 5", icon: TrendingUp, group: "Strategic" },
  { id: "geospatial", label: "6. Geo-Spatial & Macro Growth", shortLabel: "6. Geo-Spatial & Jobs", badge: "Module 6", icon: Globe, group: "Strategic" },
  { id: "feedbacks", label: "Citizen Voice Feed", shortLabel: "Citizen Feed", icon: Activity, group: "Core" },
  { id: "gaps", label: "Projects & Gaps Map", shortLabel: "Projects Map", icon: BarChart3, group: "Core" },
  { id: "rebalance", label: "AI Budget Simulator", shortLabel: "AI Rebalancer", icon: SlidersHorizontal, group: "Core" },
  { id: "blueprints", label: "DPI Blueprints", shortLabel: "Blueprints", icon: Lightbulb, group: "Core" },
  { id: "ledger", label: "Spending Ledger", shortLabel: "Ledger", icon: FileCheck2, group: "Core" },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  selectedCountry,
  setSelectedCountry,
  selectedSector,
  setSelectedSector,
  onOpenSubmitModal,
  userRole,
  setUserRole,
}) => {
  const navScrollRef = useRef<HTMLDivElement>(null);

  const handleSelectTab = (tab: NavTabType) => {
    setActiveTab(tab);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const scrollNav = (direction: "left" | "right") => {
    if (navScrollRef.current) {
      const scrollAmount = direction === "left" ? -240 : 240;
      navScrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const activeTabMeta = ALL_TABS.find((t) => t.id === activeTab) || ALL_TABS[0];

  return (
    <header className="sticky top-0 z-50 bg-slate-900 text-white border-b-4 border-amber-500 shadow-xl">
      {/* Top Header Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2">
          {/* Geometric Diamond Logo & Title */}
          <div 
            onClick={() => handleSelectTab("overview")} 
            className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-amber-500 rounded-sm transform rotate-45 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <div className="w-5.5 h-5.5 sm:w-6 sm:h-6 bg-slate-900 transform -rotate-45 flex items-center justify-center">
                <span className="text-[9px] font-black text-amber-500 tracking-tighter">DPI</span>
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5 sm:space-x-2">
                <span className="text-lg sm:text-xl font-bold tracking-tighter text-white">
                  BRICS <span className="text-amber-500">NEXUS</span>
                </span>
                <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest px-1.5 sm:px-2 py-0.5 bg-slate-800 text-amber-400 border border-slate-700 rounded-none">
                  v2.4
                </span>
              </div>
              <p className="text-[9px] sm:text-[10px] uppercase tracking-widest text-slate-400 font-semibold hidden md:block">
                Infrastructure Alignment & Citizen Telemetry
              </p>
            </div>
          </div>

          {/* Mobile & Tablet Tab Dropdown Selector */}
          <div className="flex-1 max-w-[200px] sm:max-w-[260px] lg:hidden mx-1">
            <div className="relative">
              <select
                id="mobile-tab-selector"
                value={activeTab}
                onChange={(e) => handleSelectTab(e.target.value as NavTabType)}
                aria-label="Select active dashboard tab"
                className="w-full bg-amber-500 text-slate-950 text-[11px] font-black uppercase tracking-wider px-2.5 py-2 border-2 border-amber-400 rounded-none cursor-pointer appearance-none truncate font-mono shadow-sm"
              >
                <optgroup label="── 6 Strategic Modules ──" className="bg-slate-900 text-amber-400 font-bold">
                  {ALL_TABS.filter((t) => t.group === "Strategic").map((tab) => (
                    <option key={tab.id} value={tab.id} className="bg-slate-900 text-white font-normal py-1">
                      {tab.label}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="── Core Platform Tools ──" className="bg-slate-900 text-amber-400 font-bold">
                  {ALL_TABS.filter((t) => t.group === "Core").map((tab) => (
                    <option key={tab.id} value={tab.id} className="bg-slate-900 text-white font-normal py-1">
                      {tab.label}
                    </option>
                  ))}
                </optgroup>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-950">
                <Menu className="w-3.5 h-3.5 stroke-[2.5]" />
              </div>
            </div>
          </div>

          {/* Right Controls: Role Toggle, Country Selector & Report CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Role Switch (Desktop) */}
            <div className="bg-slate-800 p-1 border border-slate-700 hidden lg:flex items-center text-xs">
              <button
                type="button"
                id="role-planner-btn"
                onClick={() => setUserRole("planner")}
                className={`px-2.5 py-1 font-bold uppercase tracking-widest text-[10px] transition-all cursor-pointer ${
                  userRole === "planner"
                    ? "bg-amber-500 text-slate-900 shadow-sm"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Planner Mode
              </button>
              <button
                type="button"
                id="role-citizen-btn"
                onClick={() => setUserRole("citizen")}
                className={`px-2.5 py-1 font-bold uppercase tracking-widest text-[10px] transition-all cursor-pointer ${
                  userRole === "citizen"
                    ? "bg-amber-500 text-slate-900 shadow-sm"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Citizen Mode
              </button>
            </div>

            {/* Country Selector */}
            <div className="relative">
              <select
                id="country-selector"
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value as BricsCountry)}
                aria-label="Filter by BRICS country"
                className="bg-slate-800 text-slate-100 text-[11px] sm:text-xs font-bold uppercase tracking-wider px-2 sm:px-3 py-1.5 sm:py-2 border border-slate-700 focus:outline-none focus:border-amber-500 cursor-pointer rounded-none"
              >
                {BRICS_COUNTRIES.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>

            {/* Action CTA */}
            <button
              type="button"
              id="submit-feedback-btn"
              onClick={onOpenSubmitModal}
              className="flex items-center gap-1 sm:gap-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold uppercase tracking-widest px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs shadow-sm transition-all active:scale-95 cursor-pointer rounded-none whitespace-nowrap"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Report Gap</span>
              <span className="sm:hidden">Report</span>
            </button>
          </div>
        </div>

        {/* Desktop / Tablet Scrollable Tab Strip */}
        <div className="relative border-t border-slate-800 flex items-center">
          {/* Scroll Left Button */}
          <button
            type="button"
            onClick={() => scrollNav("left")}
            aria-label="Scroll tabs left"
            className="hidden sm:flex items-center justify-center w-7 h-10 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors z-10 cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Navigation Items Container */}
          <div
            ref={navScrollRef}
            className="flex-1 overflow-x-auto scroll-smooth no-scrollbar py-1.5"
          >
            <nav className="flex items-center gap-1.5 sm:gap-2 text-xs font-medium uppercase tracking-wider whitespace-nowrap px-1">
              {ALL_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                const IconComponent = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    id={`tab-${tab.id}`}
                    onClick={() => handleSelectTab(tab.id)}
                    className={`px-3 py-1.5 transition-all flex items-center gap-1.5 text-[11px] font-bold tracking-wider cursor-pointer border ${
                      isActive
                        ? "bg-amber-500 text-slate-950 border-amber-400 shadow-md font-black"
                        : "bg-slate-800/60 text-slate-300 border-slate-700/80 hover:bg-slate-700 hover:text-white hover:border-slate-500"
                    }`}
                  >
                    <IconComponent className={`w-3.5 h-3.5 ${isActive ? "text-slate-950" : "text-amber-400"}`} />
                    <span>{tab.shortLabel || tab.label}</span>
                    {isActive && <CheckCircle2 className="w-3 h-3 text-slate-950 ml-0.5" />}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Scroll Right Button */}
          <button
            type="button"
            onClick={() => scrollNav("right")}
            aria-label="Scroll tabs right"
            className="hidden sm:flex items-center justify-center w-7 h-10 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors z-10 cursor-pointer shrink-0"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Sector Quick Filter (Desktop XL) */}
          <div className="hidden xl:flex items-center space-x-2 pl-3 ml-2 border-l border-slate-800 text-xs shrink-0">
            <span className="text-slate-400 text-[10px] uppercase tracking-widest font-bold">
              Sector:
            </span>
            <select
              id="sector-selector"
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value as InfrastructureSector)}
              aria-label="Filter by infrastructure sector"
              className="bg-slate-800 text-slate-300 text-xs font-semibold px-2 py-1 border border-slate-700 focus:outline-none rounded-none cursor-pointer"
            >
              {SECTORS.map((sec) => (
                <option key={sec} value={sec}>
                  {sec}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  );
};
