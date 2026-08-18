import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "15mb" }));

// Lazy initialize GenAI
function getGenAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is missing");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", bricsTheme: "Innovation", version: "2.4", timestamp: new Date().toISOString() });
});

// Endpoint 1: AI Citizen Feedback Analysis & Translation
app.post("/api/gemini/analyze-feedback", async (req, res) => {
  try {
    const { rawText, language, country, region, channel } = req.body;
    if (!rawText) {
      return res.status(400).json({ error: "rawText is required" });
    }

    const ai = getGenAI();
    const prompt = `You are the BRICS Digital Public Infrastructure (DPI) & Citizen Feedback Engine.
Analyze the following citizen report from ${country || "BRICS Member Nation"}, region: ${region || "General"}, received via ${channel || "Citizen App"}.

Feedback text (may be in native language like Hindi, Mandarin, Portuguese, Russian, Arabic, Amharic, etc.):
"""
${rawText}
"""

Provide a structured analysis in JSON format conforming to the requested schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            translatedEnglish: {
              type: Type.STRING,
              description: "Accurate English translation and concise summary of the citizen report",
            },
            detectedLanguage: {
              type: Type.STRING,
              description: "Detected source language (e.g. Portuguese, Russian, Hindi, Mandarin, Arabic, Amharic, English)",
            },
            primaryCategory: {
              type: Type.STRING,
              description: "One of: Clean Water & Sanitation, Clean Energy & Microgrids, Digital Connectivity & Telecom, Transport & Urban Mobility, Healthcare DPI & Cold-chain, Flood & Climate Resilience, Public Education & Skills",
            },
            urgencyLevel: {
              type: Type.STRING,
              description: "Critical, High, Medium, or Low",
            },
            urgencyScore: {
              type: Type.INTEGER,
              description: "Urgency score from 1 (lowest) to 100 (emergency/critical infrastructure failure)",
            },
            sentiment: {
              type: Type.STRING,
              description: "Frustrated, Urgent, Constructive, Inquiring, or Satisfied",
            },
            extractedKeywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 to 6 key entities, infrastructure assets, or location terms",
            },
            estimatedBeneficiaries: {
              type: Type.INTEGER,
              description: "Estimated number of citizens directly impacted by resolving this infrastructure issue (e.g. 500 to 500000)",
            },
            recommendedDpiBlueprint: {
              type: Type.STRING,
              description: "Recommended DPI or open-source infrastructure blueprint (e.g. 'Solar-IoT Smart Water Meter Grid', 'Open Digital Health Telemetry Stack', 'Decentralized Microgrid Mesh', 'Open Transit GTFS Network')",
            },
            actionableRecommendation: {
              type: Type.STRING,
              description: "1-2 sentence recommendation for local and national infrastructure planners",
            },
          },
          required: [
            "translatedEnglish",
            "detectedLanguage",
            "primaryCategory",
            "urgencyLevel",
            "urgencyScore",
            "sentiment",
            "extractedKeywords",
            "estimatedBeneficiaries",
            "recommendedDpiBlueprint",
            "actionableRecommendation",
          ],
        },
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({ success: true, data: parsed });
  } catch (error: any) {
    console.error("Error analyzing feedback:", error);
    res.status(500).json({ error: error.message || "Failed to analyze feedback" });
  }
});

// Endpoint 2: AI National Infrastructure Gap & Spending Alignment Synthesis
app.post("/api/gemini/synthesize-gaps", async (req, res) => {
  try {
    const { country, sector, feedbacksSummary, activeBudgets } = req.body;
    const ai = getGenAI();

    const prompt = `You are the Chief Infrastructure & DPI Strategist for the BRICS Innovation & Development Consortium.
Analyze the alignment between citizen infrastructure complaints/requests and currently allocated government budgets.

Country: ${country || "BRICS Member States"}
Target Sector: ${sector || "All Infrastructure Sectors"}
Citizen Feedback Context: ${JSON.stringify(feedbacksSummary || "High volume of requests for decentralized clean water in rural zones and 5G/broadband connectivity in education centers.")}
Current Government Budget Allocations: ${JSON.stringify(activeBudgets || "70% allocated to major metropolitan highway expansion, 15% to port expansion, 10% to water grids, 5% to digital public infrastructure.")}

Perform an in-depth alignment synthesis and return JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            alignmentScore: {
              type: Type.INTEGER,
              description: "Overall alignment score between citizen demand and national spending (0 to 100, where 100 is perfectly aligned)",
            },
            misalignmentSeverity: {
              type: Type.STRING,
              description: "Critical Misalignment, Moderate Drift, High Alignment, or Exemplary Alignment",
            },
            topInfrastructureGaps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  gapName: { type: Type.STRING },
                  severity: { type: Type.STRING },
                  citizenDemandVolume: { type: Type.STRING },
                  currentBudgetStatus: { type: Type.STRING },
                  impactRisk: { type: Type.STRING },
                },
                required: ["gapName", "severity", "citizenDemandVolume", "currentBudgetStatus", "impactRisk"],
              },
            },
            strategicRecommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3-5 high-leverage policy and procurement recommendations",
            },
            dpiOpportunityIndex: {
              type: Type.STRING,
              description: "Explanation of how Digital Public Infrastructure can reduce cost by 40-70% compared to traditional legacy spending",
            },
            crossBricsBlueprintSharing: {
              type: Type.STRING,
              description: "Which BRICS partner (e.g., India's UPI/Beckn, Brazil's PIX/Gov.br, China's Smart Grid, South Africa's Vodacom m-health) has a deployable open solution for this exact gap",
            },
          },
          required: [
            "alignmentScore",
            "misalignmentSeverity",
            "topInfrastructureGaps",
            "strategicRecommendations",
            "dpiOpportunityIndex",
            "crossBricsBlueprintSharing",
          ],
        },
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({ success: true, data: parsed });
  } catch (error: any) {
    console.error("Error synthesizing gaps:", error);
    res.status(500).json({ error: error.message || "Failed to synthesize gaps" });
  }
});

// Endpoint 3: AI Budget & DPI Impact Simulation
app.post("/api/gemini/simulate-budget-rebalance", async (req, res) => {
  try {
    const { country, totalBudgetMillions, rebalanceRatio, focusAreas } = req.body;
    const ai = getGenAI();

    const prompt = `Simulate an optimal budget rebalancing for ${country || "BRICS Member Nation"} infrastructure program.
Total Budget Pool: $${totalBudgetMillions || 500} Million USD.
Citizen Rebalance Shift Target: ${rebalanceRatio || "35% shifted from legacy road/bureaucracy to modular Digital Public Infrastructure & rural water/energy"}.
Focus areas: ${JSON.stringify(focusAreas || ["Clean Water Mesh", "5G & Community Fiber", "Renewable Microgrids", "Primary Health Telemetry"])}.

Provide a quantified simulation result in JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            projectedCitizensBenefited: { type: Type.STRING, description: "e.g. 4.8 Million Citizens" },
            projectedEconomicMultiplier: { type: Type.STRING, description: "e.g. 3.4x over 5 years" },
            costPerCitizenReductionPercent: { type: Type.INTEGER, description: "Percentage cost reduction, e.g. 54" },
            carbonOffsetMetricTonnes: { type: Type.STRING, description: "e.g. 185,000 MT CO2e" },
            allocationBreakdown: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  sector: { type: Type.STRING },
                  allocatedAmountMillions: { type: Type.NUMBER },
                  percentage: { type: Type.NUMBER },
                  keyDeliverable: { type: Type.STRING },
                  citizenDemandMatch: { type: Type.STRING },
                },
                required: ["sector", "allocatedAmountMillions", "percentage", "keyDeliverable", "citizenDemandMatch"],
              },
            },
            summaryRationale: { type: Type.STRING },
          },
          required: [
            "projectedCitizensBenefited",
            "projectedEconomicMultiplier",
            "costPerCitizenReductionPercent",
            "carbonOffsetMetricTonnes",
            "allocationBreakdown",
            "summaryRationale",
          ],
        },
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({ success: true, data: parsed });
  } catch (error: any) {
    console.error("Error simulating budget:", error);
    res.status(500).json({ error: error.message || "Failed to simulate budget" });
  }
});

// Endpoint 4: AI Financial Analyst - $1.1 Trillion Proportional Gap Calculation
app.post("/api/gemini/calculate-budget-breakdown", async (req, res) => {
  try {
    const { totalGapTrillions, regionalRequests } = req.body;
    const ai = getGenAI();

    const prompt = `Act as a senior financial analyst and macro-economist for the BRICS New Development Bank.
Based on the proportion of citizen requests for:
- Guangdong, China: 15.9k requests (15,900)
- Maharashtra, India: 12.4k requests (12,400)
- São Paulo, Brazil: 8.1k requests (8,100)
- Gauteng, South Africa: 5.5k requests (5,500)
Total Requests: 41.9k requests (41,900).

Calculate the exact mathematical breakdown of the $${totalGapTrillions || "1.1"} Trillion infrastructure funding gap budget.
Provide the exact dollar amounts (in Billions USD), exact percentages (summing to 100%), per-capita efficiency, key investment targets, and macroeconomic commentary explaining why data-driven citizen proportional funding reduces capital misallocation.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            totalBudgetUSD: { type: Type.STRING, description: "$1.100 Trillion USD" },
            totalCitizenRequests: { type: Type.INTEGER, description: 41900 },
            regionalBreakdowns: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  region: { type: Type.STRING },
                  country: { type: Type.STRING },
                  citizenRequests: { type: Type.NUMBER },
                  sharePercentage: { type: Type.NUMBER },
                  allocatedAmountBillions: { type: Type.NUMBER },
                  allocatedFormatted: { type: Type.STRING },
                  perCitizenInvestment: { type: Type.STRING },
                  coreDeliverable: { type: Type.STRING },
                  projectedROI: { type: Type.STRING },
                },
                required: [
                  "region",
                  "country",
                  "citizenRequests",
                  "sharePercentage",
                  "allocatedAmountBillions",
                  "allocatedFormatted",
                  "perCitizenInvestment",
                  "coreDeliverable",
                  "projectedROI",
                ],
              },
            },
            fiscalAnalystVerdict: { type: Type.STRING },
            capitalEfficiencyGain: { type: Type.STRING },
            recommendedDisbursementMechanism: { type: Type.STRING },
          },
          required: [
            "totalBudgetUSD",
            "totalCitizenRequests",
            "regionalBreakdowns",
            "fiscalAnalystVerdict",
            "capitalEfficiencyGain",
            "recommendedDisbursementMechanism",
          ],
        },
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({ success: true, data: parsed });
  } catch (error: any) {
    console.error("Error calculating budget breakdown:", error);
    res.status(500).json({ error: error.message || "Failed to calculate budget breakdown" });
  }
});

// Endpoint 5: AI Infrastructure Risk Consultant & Matrix
app.post("/api/gemini/generate-risk-matrix", async (req, res) => {
  try {
    const { projects } = req.body;
    const ai = getGenAI();

    const prompt = `Act as a global infrastructure risk consultant and sovereign risk advisor.
Create a detailed risk assessment matrix for the strategic cross-BRICS projects:
1. Trans-Siberian Fiber & Subsea Arctic Conduit (Russia/China) - Phase: Ground Survey & Procurement
2. Amazon Basin Digital Hub & Clean Water Mesh (Brazil) - Phase: Active Construction
3. Cape Town AI Grid & Microgrid Load Balancer (South Africa) - Phase: Active Execution
4. Guangdong Smart Grid & Industrial DPI Telemetry (China) - Phase: Commissioning / Delivered
5. Maharashtra Agri-Freight & Telemetry Rails (India) - Phase: Active Execution

For each project:
- Identify one primary bottleneck based on its specific current phase
- Assign a risk category (Geopolitical, Environmental, Technical, Regulatory)
- Assign a risk level (Low, Medium, High) with risk score (1-100)
- Provide a concrete, actionable mitigation strategy using open DPI standards and sovereign safeguards
- Provide a contingency timeframe.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallRiskScore: { type: Type.INTEGER, description: "Composite risk score (1-100)" },
            compositeStatus: { type: Type.STRING, description: "e.g. Moderate Cross-Border Risk" },
            riskAssessments: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  projectName: { type: Type.STRING },
                  region: { type: Type.STRING },
                  country: { type: Type.STRING },
                  currentPhase: { type: Type.STRING },
                  budgetUSD: { type: Type.STRING },
                  riskCategory: { type: Type.STRING },
                  riskLevel: { type: Type.STRING },
                  riskScore: { type: Type.INTEGER },
                  primaryBottleneck: { type: Type.STRING },
                  concreteMitigationStrategy: { type: Type.STRING },
                  sovereignSafeguard: { type: Type.STRING },
                  contingencyTimeframe: { type: Type.STRING },
                },
                required: [
                  "id",
                  "projectName",
                  "region",
                  "country",
                  "currentPhase",
                  "budgetUSD",
                  "riskCategory",
                  "riskLevel",
                  "riskScore",
                  "primaryBottleneck",
                  "concreteMitigationStrategy",
                  "sovereignSafeguard",
                  "contingencyTimeframe",
                ],
              },
            },
            consultantSummary: { type: Type.STRING },
            geopoliticalRecommendation: { type: Type.STRING },
          },
          required: ["overallRiskScore", "compositeStatus", "riskAssessments", "consultantSummary", "geopoliticalRecommendation"],
        },
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({ success: true, data: parsed });
  } catch (error: any) {
    console.error("Error generating risk matrix:", error);
    res.status(500).json({ error: error.message || "Failed to generate risk matrix" });
  }
});

// Endpoint 6: AI International Policy Advisor - Cross-Border Policy Alignment Tracker
app.post("/api/gemini/analyze-cross-border-policy", async (req, res) => {
  try {
    const { targetProjects } = req.body;
    const ai = getGenAI();

    const prompt = `Act as an international policy advisor and digital sovereignty legal counsel for the BRICS Multilateral Council.
Analyze how strategic projects (including "Guangdong Smart Grid", "Amazon Basin Digital Hub", "Maharashtra Agri-Freight Open Rail", and "Cape Town AI Grid") align with current international data sovereignty laws (such as BRICS Framework on Digital Goods, GDPR/LGPD, Cross-Border Encryption Pacts) and green energy compliance standards (RE100, Net-Zero Telemetry, Carbon Offset Protocols).

Provide a rigorous 3-point compliance checklist for each:
1. Data Sovereignty Compliance Checklist (3 points)
2. Green Energy & Carbon Compliance Checklist (3 points)
3. BRICS Interoperability & Open Standards Checklist (3 points)
Assign compliance scores (0-100) and certification status.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            policyIndexScore: { type: Type.INTEGER },
            sovereigntySummary: { type: Type.STRING },
            projectEvaluations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  projectName: { type: Type.STRING },
                  country: { type: Type.STRING },
                  sector: { type: Type.STRING },
                  sovereigntyAlignmentScore: { type: Type.INTEGER },
                  greenEnergyScore: { type: Type.INTEGER },
                  interoperabilityScore: { type: Type.INTEGER },
                  complianceStatus: { type: Type.STRING },
                  dataSovereigntyChecklist: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        rule: { type: Type.STRING },
                        status: { type: Type.STRING },
                        detail: { type: Type.STRING },
                      },
                      required: ["rule", "status", "detail"],
                    },
                  },
                  greenEnergyChecklist: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        rule: { type: Type.STRING },
                        status: { type: Type.STRING },
                        detail: { type: Type.STRING },
                      },
                      required: ["rule", "status", "detail"],
                    },
                  },
                  bricsFrameworkChecklist: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        rule: { type: Type.STRING },
                        status: { type: Type.STRING },
                        detail: { type: Type.STRING },
                      },
                      required: ["rule", "status", "detail"],
                    },
                  },
                },
                required: [
                  "id",
                  "projectName",
                  "country",
                  "sector",
                  "sovereigntyAlignmentScore",
                  "greenEnergyScore",
                  "interoperabilityScore",
                  "complianceStatus",
                  "dataSovereigntyChecklist",
                  "greenEnergyChecklist",
                  "bricsFrameworkChecklist",
                ],
              },
            },
            multilateralTreatyClause: { type: Type.STRING },
          },
          required: ["policyIndexScore", "sovereigntySummary", "projectEvaluations", "multilateralTreatyClause"],
        },
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({ success: true, data: parsed });
  } catch (error: any) {
    console.error("Error analyzing cross-border policy:", error);
    res.status(500).json({ error: error.message || "Failed to analyze cross-border policy" });
  }
});

// Endpoint 7: AI Data Engineer - Executive Report Export Compilation
app.post("/api/gemini/generate-executive-report", async (req, res) => {
  try {
    const { includeBudgetAllocation, includeRiskMatrix, includePolicyAlignment, customNotes } = req.body;
    const ai = getGenAI();

    const prompt = `Act as a senior data engineer and executive policy drafter.
Generate a downloadable professional Markdown/PDF-ready corporate brief combining:
1. BRICS NEXUS Innovation Dashboard telemetry and citizen grievance feedback (Guangdong: 15.9k, Maharashtra: 12.4k, São Paulo: 8.1k, Gauteng: 5.5k - total 41.9k requests)
2. Proportional Data-Driven $1.1 Trillion Budget Allocation breakdown (exact dollar amounts and percentages)
3. Project Timeline & Risk Matrix for strategic projects (Trans-Siberian Fiber, Amazon Hub, Cape Town AI Grid, Guangdong Smart Grid) with phase-specific bottlenecks and mitigation strategies
4. Cross-Border Policy Alignment Tracker evaluating international data sovereignty and green energy compliance standards
5. Official Ministerial Sign-off and Multi-Lateral DPI Blueprint adoption directives.

Format cleanly in GitHub-flavored Markdown with tables, executive summaries, quantitative metrics, and policy sign-off clauses.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
    });

    res.json({ success: true, reportMarkdown: response.text });
  } catch (error: any) {
    console.error("Error generating executive report:", error);
    res.status(500).json({ error: error.message || "Failed to generate executive report" });
  }
});

// Endpoint 8: AI Formal Policy Memo & Tender Draft
app.post("/api/gemini/generate-brief", async (req, res) => {
  try {
    const { country, sector, gapData, budgetData } = req.body;
    const ai = getGenAI();

    const prompt = `Draft an official BRICS Infrastructure & DPI Alignment Policy Brief and Procurement Tender Framework for:
Country: ${country}
Sector: ${sector}
Identified Citizen Gap: ${JSON.stringify(gapData)}
Budget Scope: ${JSON.stringify(budgetData)}

Write a professional, authoritative executive policy brief formatted in clean markdown with executive summary, citizen feedback telemetry, DPI intervention blueprint, public spending audit metrics, and cross-BRICS multilateral technology transfer provisions.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
    });

    res.json({ success: true, memoMarkdown: response.text });
  } catch (error: any) {
    console.error("Error generating policy brief:", error);
    res.status(500).json({ error: error.message || "Failed to generate policy brief" });
  }
});

// Endpoint 9: AI Predictive Impact & 12-Month Social ROI Forecasting
app.post("/api/gemini/predict-social-roi", async (req, res) => {
  try {
    const { totalBudgetBillions, scenario, customInterventions } = req.body;
    const ai = getGenAI();

    const prompt = `Act as Chief Quantitative Macro-Economist and Social Impact Analyst for the BRICS Infrastructure Consortium.
Using the data-driven infrastructure gap allocation of $${totalBudgetBillions || 1100} Billion USD across:
- Guangdong, China ($417.4B, Smart Grid Integration)
- Maharashtra, India ($325.5B, Rural Connectivity & Agri-IoT)
- São Paulo, Brazil ($212.6B, Urban Transit & Flood Resilience)
- Gauteng, South Africa ($144.4B, Water Treatment & TVWS Mesh)
Total Citizen Requests: 41,900 verified inputs.
Scenario: ${scenario || "DPI-Accelerated Citizen-Weighted Allocation"}
Interventions: ${JSON.stringify(customInterventions || "Modular open-source Digital Public Infrastructure with cross-BRICS blueprint interoperability")}.

Project the monthly Social Return on Investment (Social ROI %) progression over 12 months (Month 1 through Month 12).
Provide realistic compounding curve metrics, delta gains over traditional baseline CapEx, cumulative beneficiaries, capital efficiency improvements, and actionable commentary for each quarterly phase.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overall12MonthGainPercent: { type: Type.NUMBER, description: "e.g. 36.8" },
            peakVelocityMonth: { type: Type.STRING, description: "e.g. Month 7" },
            totalPublicValueCreatedUSD: { type: Type.STRING, description: "e.g. $412.5 Billion" },
            economistExecutiveSummary: { type: Type.STRING },
            monthlyProjections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  month: { type: Type.INTEGER },
                  monthName: { type: Type.STRING },
                  quarter: { type: Type.STRING },
                  baselineRoiPercent: { type: Type.NUMBER },
                  projectedSocialRoiPercent: { type: Type.NUMBER },
                  deltaGainPercent: { type: Type.NUMBER },
                  guangdongRoiPercent: { type: Type.NUMBER },
                  maharashtraRoiPercent: { type: Type.NUMBER },
                  saoPauloRoiPercent: { type: Type.NUMBER },
                  gautengRoiPercent: { type: Type.NUMBER },
                  cumulativeBeneficiariesM: { type: Type.NUMBER },
                  capitalEfficiencyPct: { type: Type.NUMBER },
                  co2OffsetKiloTonnes: { type: Type.NUMBER },
                  milestoneKey: { type: Type.STRING },
                  milestoneDesc: { type: Type.STRING },
                },
                required: [
                  "month",
                  "monthName",
                  "quarter",
                  "baselineRoiPercent",
                  "projectedSocialRoiPercent",
                  "deltaGainPercent",
                  "guangdongRoiPercent",
                  "maharashtraRoiPercent",
                  "saoPauloRoiPercent",
                  "gautengRoiPercent",
                  "cumulativeBeneficiariesM",
                  "capitalEfficiencyPct",
                  "co2OffsetKiloTonnes",
                ],
              },
            },
            keyInflectionPoints: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  month: { type: Type.STRING },
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  catalyst: { type: Type.STRING },
                },
                required: ["month", "title", "description", "catalyst"],
              },
            },
            strategicRecommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: [
            "overall12MonthGainPercent",
            "peakVelocityMonth",
            "totalPublicValueCreatedUSD",
            "economistExecutiveSummary",
            "monthlyProjections",
            "keyInflectionPoints",
            "strategicRecommendations",
          ],
        },
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({ success: true, data: parsed });
  } catch (error: any) {
    console.error("Error calculating predictive social ROI:", error);
    res.status(500).json({ error: error.message || "Failed to calculate predictive social ROI" });
  }
});

// Vite middleware and static serving
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`BRICS DPI Pulse Server running on http://0.0.0.0:${PORT}`);
  });
}

start();
