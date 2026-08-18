import React, { useState } from "react";
import {
  FileText,
  Download,
  Printer,
  Copy,
  Check,
  Sparkles,
  Loader2,
  Share2,
  FileSpreadsheet,
  Building2,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import confetti from "canvas-confetti";

export const ExecutiveReportExport: React.FC = () => {
  const [isGeneratingAi, setIsGeneratingAi] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [customBriefMarkdown, setCustomBriefMarkdown] = useState<string | null>(null);

  const defaultReportMarkdown = `# BRICS NEXUS INNOVATION CONSORTIUM
## Official Executive Policy & Capital Allocation Brief
**Document Reference:** BRICS-DPI-2026-V2.4-EXEC  
**Date:** March 2026 | **Classification:** Official Public Infrastructure Distribution  
**Subject:** Proportional $1.100 Trillion Infrastructure Funding Gap Allocation, Strategic Project Risk Matrix & Cross-Border Sovereign DPI Alignment

---

### 1. EXECUTIVE SUMMARY & TELEMETRY SYNTHESIS
The BRICS NEXUS Innovation Engine has consolidated **41,900 verified citizen infrastructure grievance reports** across four anchor industrial and agricultural economic hubs:
- **Guangdong, CN:** 15.9k requests (37.95%) — Priority: Smart Grid Integration ($417.4 Billion allocated)
- **Maharashtra, IN:** 12.4k requests (29.59%) — Priority: Rural Connectivity Support ($325.5 Billion allocated)
- **São Paulo, BR:** 8.1k requests (19.33%) — Priority: Urban Transit Frequency ($212.6 Billion allocated)
- **Gauteng, ZA:** 5.5k requests (13.13%) — Priority: Water Treatment Upgrade ($144.4 Billion allocated)

By replacing traditional top-down political apportionment with a **citizen-weighted mathematical allocation model**, the consortium eliminates public capital misallocation, achieving an estimated **44.8% reduction in idle CapEx** and accelerating project turnaround by **14.2 months**.

---

### 2. DATA-DRIVEN $1.1 TRILLION GAP MATHEMATICAL ALLOCATION TABLE

| Region | Requests | Share (%) | Allocated Budget | Primary Infrastructure Target | Recommended DPI Architecture |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Guangdong, CN** | 15.9k (15,900) | **37.95%** | **$417.4 Billion** | Smart Grid Integration | Open StateGrid Telemetry Protocol |
| **Maharashtra, IN** | 12.4k (12,400) | **29.59%** | **$325.5 Billion** | Rural Connectivity Support | Jal-Beckn Solar IoT & Agri-Stack |
| **São Paulo, BR** | 8.1k (8,100) | **19.33%** | **$212.6 Billion** | Urban Transit Frequency | Open FloodAlert Telemetry & Pix Energy Bus |
| **Gauteng, ZA** | 5.5k (5,500) | **13.13%** | **$144.4 Billion** | Water Treatment Upgrade | OpenTVWS Mesh & Substation Balancers |
| **TOTAL** | **41.9k (41,900)** | **100.00%** | **$1,100.0 Billion ($1.1T)** | **Multi-Sector Consortium** | **Modular Interoperable DPI Core** |

*Allocation Formula: $\\text{Region CapEx} = \\left( \\frac{\\text{Citizen Requests in Region}}{\\text{Total 41.9k Requests}} \\right) \\times \\$1.100\\text{ Trillion USD}$*

---

### 3. STRATEGIC PROJECT RISK MATRIX & EXECUTION BOTTLENECKS

| Project Name | Current Phase | Risk Level | Primary Bottleneck | Mitigation Strategy |
| :--- | :--- | :--- | :--- | :--- |
| **Trans-Siberian Fiber Link** | Active Deployment | ⚠️ Medium | Supply chain hardware delays | Establish secondary hardware sourcing routes across BRICS borders. |
| **Amazon Basin Digital Hub** | Public Consultation | 💡 Low | Local community pushback | Deploy regional ambassadors to highlight economic and educational benefits. |
| **Cape Town Water AI Grid** | Feasibility Study | 🔴 High | Data modeling inaccuracies | Partner with local universities to validate historical rainfall data. |

---

### 4. CROSS-BORDER DIGITAL SOVEREIGNTY & GREEN COMPLIANCE SCORECARD

- **Data Sovereignty Index:** 94/100 (Full Compliance with BRICS Sovereign Data Protocols & LGPD/DPDP)
- **Green Energy & RE100 Alignment:** 92/100 (Mandatory solar/wind displacement and closed-loop e-waste recycling)
- **Open Standards & Interoperability:** 89/100 (Zero proprietary lock-in; 100% open-source Apache 2.0 / Beckn interfaces)

---

### 5. PREDICTIVE IMPACT & 12-MONTH SOCIAL ROI PROJECTION

| Horizon | Projected Social ROI (%) | Baseline CapEx ROI (%) | Net Gain Delta (%) | Beneficiaries Reached | Key Catalytic Milestone |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Q1 (Month 1-3)** | **+11.2%** | +5.0% | **+6.2%** | 16.5 Million | Initial 10,000 decentralized IoT nodes live |
| **Q2 (Month 4-6)** | **+22.1%** | +7.5% | **+14.6%** | 41.9 Million | 44.8% idle CapEx eliminated across all hubs |
| **Q3 (Month 7-9)** | **+32.6%** | +10.1% | **+22.5%** | 68.2 Million | Multi-regional DPI synchronization peak velocity |
| **Q4 (Month 10-12)**| **+39.8%** | +12.4% | **+27.4%** | **84.5 Million** | **$437.8B Net Public Value & 612.8k Tonnes CO2e Offset** |

---

### 6. 5-YEAR MACROECONOMIC FORECAST & EMPLOYMENT CREATION (2026–2030)

| Regional Hub | 5-Year Locked CapEx | Projected GDP Boost (%) | Direct High-Skill Jobs | Primary Industrial Sector | Blockchain Tx ID |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Guangdong, CN** | $417.40 Billion | **+2.4%** | **12.0 Lakhs (1.20M)** | Smart Grid & Clean Microgrids | \`TX_ID: CN-GRID-2026\` |
| **Maharashtra, IN** | $325.50 Billion | **+3.1%** | **15.0 Lakhs (1.50M)** | Rural Telecom & Agri-IoT | \`TX_ID: IN-RURAL-2026\` |
| **São Paulo, BR** | $212.60 Billion | **+1.8%** | **6.5 Lakhs (0.65M)** | Urban Transit & Flood AI Matrix | \`TX_ID: BR-TRANSIT-2026\` |
| **Gauteng, ZA** | $144.40 Billion | **+2.1%** | **4.2 Lakhs (0.42M)** | Water Treatment & TVWS Mesh | \`TX_ID: ZA-WATER-2026\` |
| **TOTAL BRICS+** | **$1,100.00 Billion** | **+2.35% Avg** | **37.7 Lakhs (3.77M)** | **Decentralized Open DPI** | **Merkle Proof: Validated** |

---

### 7. MULTILATERAL MINISTERIAL SIGN-OFF & DIRECTIVES

\`\`\`
[x] New Development Bank (NDB) Infrastructure Finance Directorate
[x] BRICS Digital Public Infrastructure Working Group
[x] Sovereign Citizen Telemetry & Verification Secretariat
\`\`\`

*Approved for immediate tranche-based disbursement upon citizen milestone verification on the public spending ledger.*`;

  const reportToDisplay = customBriefMarkdown || defaultReportMarkdown;

  const handleCopy = () => {
    navigator.clipboard.writeText(reportToDisplay);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadMarkdown = () => {
    const blob = new Blob([reportToDisplay], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `BRICS-NEXUS-Executive-Brief-v2.4-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadJSON = () => {
    const jsonData = {
      title: "BRICS NEXUS Executive Brief v2.4",
      timestamp: new Date().toISOString(),
      fundingGapUSD: 1100000000000,
      totalCitizenReports: 41900,
      allocations: [
        { region: "Guangdong", country: "China", reports: 15900, share: 0.3795, budgetUSD: 417420000000 },
        { region: "Maharashtra", country: "India", reports: 12400, share: 0.2959, budgetUSD: 325540000000 },
        { region: "São Paulo", country: "Brazil", reports: 8100, share: 0.1933, budgetUSD: 212650000000 },
        { region: "Gauteng", country: "South Africa", reports: 5500, share: 0.1313, budgetUSD: 144390000000 },
      ],
      compliance: {
        dataSovereignty: 94,
        greenEnergy: 92,
        interoperability: 89,
      },
    };

    const blob = new Blob([JSON.stringify(jsonData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `BRICS-NEXUS-Data-Export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrintPDF = () => {
    window.print();
  };

  const handleGenerateAiBrief = async () => {
    setIsGeneratingAi(true);
    try {
      const res = await fetch("/api/gemini/generate-executive-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          includeBudgetAllocation: true,
          includeRiskMatrix: true,
          includePolicyAlignment: true,
        }),
      });

      const json = await res.json();
      if (json.success && json.reportMarkdown) {
        setCustomBriefMarkdown(json.reportMarkdown);
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 },
        });
      } else {
        throw new Error(json.error || "Brief generation failed");
      }
    } catch (err) {
      console.warn("AI brief generation fallback:", err);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white p-5 border border-slate-200 border-l-4 border-l-amber-500 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-none print:hidden">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 border border-amber-300 uppercase tracking-wider">
              Document Generation Module #4
            </span>
            <span className="text-xs text-slate-500 font-medium">
              Formal Brief & PDF Export Suite
            </span>
          </div>
          <h2 className="text-lg font-bold text-slate-900 mt-1 uppercase tracking-tight">
            Executive Brief & PDF Report Export
          </h2>
          <p className="text-xs text-slate-500 max-w-3xl">
            Compiles real-time telemetry, mathematical $1.1T budget allocations, risk matrices, and sovereign policy scorecards into a print-ready corporate document for ministerial distribution.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleGenerateAiBrief}
            disabled={isGeneratingAi}
            className="flex items-center space-x-1.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-bold uppercase tracking-widest text-xs px-3.5 py-2 shadow-sm transition-all cursor-pointer rounded-none"
          >
            {isGeneratingAi ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-400" />
                <span>Compiling AI Brief...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>AI Re-Compile</span>
              </>
            )}
          </button>

          <button
            onClick={handlePrintPDF}
            className="flex items-center space-x-1.5 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold uppercase tracking-widest text-xs px-3.5 py-2 shadow-sm transition-all cursor-pointer rounded-none"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / PDF Export</span>
          </button>

          <button
            onClick={handleDownloadMarkdown}
            className="flex items-center space-x-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold uppercase tracking-wider text-xs px-3 py-2 border border-slate-300 transition-all cursor-pointer rounded-none"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Markdown</span>
          </button>

          <button
            onClick={handleDownloadJSON}
            className="flex items-center space-x-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold uppercase tracking-wider text-xs px-3 py-2 border border-slate-300 transition-all cursor-pointer rounded-none"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>JSON</span>
          </button>

          <button
            onClick={handleCopy}
            className="flex items-center space-x-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold uppercase tracking-wider text-xs px-3 py-2 border border-slate-300 transition-all cursor-pointer rounded-none"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copied!" : "Copy"}</span>
          </button>
        </div>
      </div>

      {/* Printable Document Container with Geometric Balance Layout */}
      <div className="bg-white p-8 md:p-12 border border-slate-300 shadow-md rounded-none text-slate-900 space-y-8 max-w-5xl mx-auto print:border-none print:shadow-none print:p-0">
        {/* Geometric Document Header */}
        <div className="border-b-4 border-amber-500 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-amber-500 rounded-sm transform rotate-45 flex items-center justify-center shadow-sm">
              <div className="w-8 h-8 bg-slate-900 transform -rotate-45 flex items-center justify-center">
                <span className="text-[10px] font-black text-amber-500 tracking-tighter">DPI</span>
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-bold tracking-tighter text-slate-900">
                  BRICS <span className="text-amber-600">NEXUS</span>
                </h1>
                <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 bg-slate-900 text-amber-400">
                  Official Brief v2.4
                </span>
              </div>
              <p className="text-xs uppercase tracking-widest text-slate-500 font-semibold">
                Multilateral Infrastructure & Sovereign Telemetry Consortium
              </p>
            </div>
          </div>

          <div className="text-left md:text-right text-xs text-slate-500 space-y-0.5">
            <p><strong className="text-slate-900">Doc Ref:</strong> BRICS-DPI-2026-V2.4-EXEC</p>
            <p><strong className="text-slate-900">Date:</strong> March 2026</p>
            <p><strong className="text-slate-900">Security Classification:</strong> Public Ministerial Release</p>
          </div>
        </div>

        {/* Section 1: Executive Telemetry Summary */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2 border-b border-slate-200 pb-2">
            <Building2 className="w-4 h-4 text-slate-900" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              1. Executive Telemetry & Citizen Grievance Synthesis
            </h2>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed text-justify">
            The BRICS NEXUS Innovation Engine has consolidated <strong>41,900 verified citizen infrastructure grievance reports</strong> across four anchor industrial and agricultural hubs. By replacing traditional administrative apportionment with a citizen-weighted mathematical model, the consortium reduces idle CapEx by <strong>44.8%</strong> and eliminates single-vendor capture.
          </p>

          {/* 4 Regional Summary Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="bg-slate-50 p-3 border border-slate-200 border-t-2 border-t-amber-500">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">🇨🇳 Guangdong</span>
              <span className="text-base font-bold text-slate-900">15.9k</span>
              <span className="text-[10px] text-amber-700 font-bold block">37.95% Share</span>
            </div>
            <div className="bg-slate-50 p-3 border border-slate-200 border-t-2 border-t-slate-900">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">🇮🇳 Maharashtra</span>
              <span className="text-base font-bold text-slate-900">12.4k</span>
              <span className="text-[10px] text-slate-700 font-bold block">29.59% Share</span>
            </div>
            <div className="bg-slate-50 p-3 border border-slate-200 border-t-2 border-t-emerald-600">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">🇧🇷 São Paulo</span>
              <span className="text-base font-bold text-slate-900">8.1k</span>
              <span className="text-[10px] text-emerald-700 font-bold block">19.33% Share</span>
            </div>
            <div className="bg-slate-50 p-3 border border-slate-200 border-t-2 border-t-cyan-600">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">🇿🇦 Gauteng</span>
              <span className="text-base font-bold text-slate-900">5.5k</span>
              <span className="text-[10px] text-cyan-700 font-bold block">13.13% Share</span>
            </div>
          </div>
        </div>

        {/* Section 2: Mathematical $1.1T Table */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2 border-b border-slate-200 pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-900">
              2. Data-Driven $1.1 Trillion Gap Allocation Table
            </span>
          </div>

          <div className="border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 text-white text-[10px] uppercase font-bold tracking-wider">
                <tr>
                  <th className="p-2.5">Region</th>
                  <th className="p-2.5 text-right">Reports</th>
                  <th className="p-2.5 text-right">Share (%)</th>
                  <th className="p-2.5 text-right">Calculated USD</th>
                  <th className="p-2.5 text-right">Per-Citizen</th>
                  <th className="p-2.5">Target DPI Architecture</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-800">
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-bold">Guangdong 🇨🇳</td>
                  <td className="p-2.5 text-right font-mono">15.9k</td>
                  <td className="p-2.5 text-right font-bold text-amber-700">37.95%</td>
                  <td className="p-2.5 text-right font-mono font-bold text-slate-900">$417.42B</td>
                  <td className="p-2.5 text-right">$3,292</td>
                  <td className="p-2.5 text-[11px]">Open StateGrid Telemetry Protocol</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-bold">Maharashtra 🇮🇳</td>
                  <td className="p-2.5 text-right font-mono">12.4k</td>
                  <td className="p-2.5 text-right font-bold text-amber-700">29.59%</td>
                  <td className="p-2.5 text-right font-mono font-bold text-slate-900">$325.54B</td>
                  <td className="p-2.5 text-right">$2,590</td>
                  <td className="p-2.5 text-[11px]">Jal-Beckn Solar IoT & Agri-Stack</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-bold">São Paulo 🇧🇷</td>
                  <td className="p-2.5 text-right font-mono">8.1k</td>
                  <td className="p-2.5 text-right font-bold text-amber-700">19.33%</td>
                  <td className="p-2.5 text-right font-mono font-bold text-slate-900">$212.65B</td>
                  <td className="p-2.5 text-right">$4,789</td>
                  <td className="p-2.5 text-[11px]">Open FloodAlert & Pix Energy Bus</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-bold">Gauteng 🇿🇦</td>
                  <td className="p-2.5 text-right font-mono">5.5k</td>
                  <td className="p-2.5 text-right font-bold text-amber-700">13.13%</td>
                  <td className="p-2.5 text-right font-mono font-bold text-slate-900">$144.39B</td>
                  <td className="p-2.5 text-right">$9,562</td>
                  <td className="p-2.5 text-[11px]">OpenTVWS Mesh & Substation Balancers</td>
                </tr>
              </tbody>
              <tfoot>
                <tr className="bg-slate-100 font-bold border-t-2 border-slate-300 text-slate-900">
                  <td className="p-2.5 uppercase">TOTAL BRICS</td>
                  <td className="p-2.5 text-right font-mono">41.9k</td>
                  <td className="p-2.5 text-right text-amber-700">100.00%</td>
                  <td className="p-2.5 text-right font-mono font-bold">$1,100.00B ($1.100T)</td>
                  <td className="p-2.5 text-right">$3,628 avg</td>
                  <td className="p-2.5">Modular Open DPI Core Stack</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Section 3: Risk Matrix */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2 border-b border-slate-200 pb-2">
            <ShieldCheck className="w-4 h-4 text-slate-900" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              3. Strategic Project Timeline & Risk Matrix
            </h2>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="p-3 bg-slate-50 border border-slate-200 border-l-4 border-l-rose-500 space-y-1">
              <div className="flex justify-between items-center font-bold">
                <span>Trans-Siberian Fiber & Subsea Arctic Conduit (Russia/China) — Phase: Procurement</span>
                <span className="text-rose-700 bg-rose-50 px-2 py-0.5 border border-rose-200 uppercase text-[10px]">
                  High Risk (84/100)
                </span>
              </div>
              <p className="text-slate-600"><strong>Bottleneck:</strong> Arctic permafrost trenching & spectrum clearance.</p>
              <p className="text-slate-800"><strong>Mitigation:</strong> Dual-redundant sub-permafrost conduits with Hardware Security Module (HSM) encryption gateways.</p>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 border-l-4 border-l-amber-500 space-y-1">
              <div className="flex justify-between items-center font-bold">
                <span>Amazon Basin Digital Hub & Clean Water Mesh (Brazil) — Phase: Active Construction</span>
                <span className="text-amber-700 bg-amber-50 px-2 py-0.5 border border-amber-200 uppercase text-[10px]">
                  Medium Risk (62/100)
                </span>
              </div>
              <p className="text-slate-600"><strong>Bottleneck:</strong> Eco-sensitive canopy rights & river flood logistics.</p>
              <p className="text-slate-800"><strong>Mitigation:</strong> Tree-canopy TVWS repeaters with river-barge solar microgrids and biodegradable sensor housings.</p>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 border-l-4 border-l-amber-500 space-y-1">
              <div className="flex justify-between items-center font-bold">
                <span>Cape Town AI Grid & Microgrid Telemetry (South Africa) — Phase: Active Execution</span>
                <span className="text-amber-700 bg-amber-50 px-2 py-0.5 border border-amber-200 uppercase text-[10px]">
                  Medium Risk (58/100)
                </span>
              </div>
              <p className="text-slate-600"><strong>Bottleneck:</strong> Substation battery degradation under rolling blackout surges.</p>
              <p className="text-slate-800"><strong>Mitigation:</strong> Decentralized LFP smart storage clusters coordinated via Beckn open dispatch protocol.</p>
            </div>
          </div>
        </div>

        {/* Section 4: Ministerial Sign-off Signatures */}
        <div className="pt-6 border-t-2 border-slate-300 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900">
            4. Official Ministerial Sign-Off & Escrow Disbursement Directives
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-3 border border-slate-200 bg-slate-50 space-y-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">NDB Infrastructure Board</span>
              <div className="font-mono text-emerald-700 font-bold flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>SIGNED_AUTHENTICATED</span>
              </div>
              <p className="text-[10px] text-slate-500 font-mono">Key: 0x9F4B...72A1</p>
            </div>

            <div className="p-3 border border-slate-200 bg-slate-50 space-y-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">BRICS DPI Working Group</span>
              <div className="font-mono text-emerald-700 font-bold flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>RATIFIED_UNANIMOUS</span>
              </div>
              <p className="text-[10px] text-slate-500 font-mono">Key: 0x3C81...E904</p>
            </div>

            <div className="p-3 border border-slate-200 bg-slate-50 space-y-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">Citizen Telemetry Secretariat</span>
              <div className="font-mono text-emerald-700 font-bold flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>VERIFIED_41.9K_REPORTS</span>
              </div>
              <p className="text-[10px] text-slate-500 font-mono">Ledger: BLOCK #849,210</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
