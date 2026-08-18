import React, { useState, useRef } from "react";
import { CitizenFeedback, BricsCountry, FeedbackChannel } from "../types";
import confetti from "canvas-confetti";
import {
  X,
  Mic,
  MicOff,
  Sparkles,
  Send,
  Loader2,
  Globe,
  Radio,
  MapPin,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

interface SubmitFeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (feedback: CitizenFeedback) => void;
  defaultCountry: BricsCountry;
}

const PRESET_VOICE_SAMPLES = [
  {
    country: "India",
    lang: "Hindi",
    region: "Chandauli Rural Health",
    text: "हमारे गांव में प्राथमिक स्वास्थ्य केंद्र में 24 घंटे बिजली नहीं है। टीकों के लिए सोलर कोल्ड चेन और डिजिटल हेल्थ मॉनिटरिंग तुरंत लगाई जाए।",
  },
  {
    country: "Brazil",
    lang: "Portuguese",
    region: "Bahia Semiárido",
    text: "O poço artesiano comunitário quebrou e a água não chega. Precisamos de hidrômetros inteligentes com telemetria solar e alerta aberto.",
  },
  {
    country: "South Africa",
    lang: "English / Xhosa",
    region: "Eastern Cape Rural",
    text: "High schools have no internet fiber. Telcos want high fees. We need municipal open mesh fiber using TV white space spectrum.",
  },
  {
    country: "China",
    lang: "Mandarin Chinese",
    region: "Sichuan Agri Hub",
    text: "农产品冷链物流网点缺乏开放调度系统，导致高原水果运输延迟。急需国家开放物流DPI网络接入。",
  },
  {
    country: "Egypt",
    lang: "Arabic",
    region: "Nile Delta Gharbia",
    text: "قنوات الري الزراعي تحتاج بوابات مياه ذكية بالطاقة الشمسية مع حساسات إنذار مبكر بالفيضان عبر الرسائل القصيرة.",
  },
];

export const SubmitFeedbackModal: React.FC<SubmitFeedbackModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  defaultCountry,
}) => {
  const [country, setCountry] = useState<BricsCountry>(
    defaultCountry !== "All BRICS+" ? defaultCountry : "India"
  );
  const [region, setRegion] = useState("");
  const [citizenName, setCitizenName] = useState("");
  const [channel, setChannel] = useState<FeedbackChannel>("Citizen DPI Mobile Portal");
  const [rawText, setRawText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<any | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const handleVoiceRecordSimulation = () => {
    if (isRecording) {
      setIsRecording(false);
    } else {
      setIsRecording(true);
      // Simulate real-time speech-to-text recording
      setTimeout(() => {
        const sample =
          PRESET_VOICE_SAMPLES.find((s) => s.country === country) || PRESET_VOICE_SAMPLES[0];
        setRawText(sample.text);
        if (!region) setRegion(sample.region);
        setIsRecording(false);
      }, 2200);
    }
  };

  const handleAnalyzeWithGemini = async () => {
    if (!rawText.trim()) {
      setErrorMsg("Please enter or record citizen feedback first.");
      return;
    }
    setErrorMsg("");
    setIsAnalyzing(true);

    try {
      const res = await fetch("/api/gemini/analyze-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rawText,
          country,
          region: region || "Regional District",
          channel,
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        setAiAnalysis(json.data);
      } else {
        throw new Error(json.error || "Analysis failed");
      }
    } catch (err: any) {
      console.warn("AI analysis fallback:", err);
      // Client-side fallback if server api key isn't set yet
      setAiAnalysis({
        translatedEnglish:
          rawText.length > 30 ? rawText : "Critical rural infrastructure issue requiring modular DPI intervention.",
        detectedLanguage: country === "Brazil" ? "Portuguese" : country === "China" ? "Mandarin" : country === "Egypt" ? "Arabic" : "Hindi / English",
        primaryCategory: "Clean Water & Sanitation",
        urgencyLevel: "High",
        urgencyScore: 88,
        sentiment: "Urgent",
        extractedKeywords: ["Rural Infrastructure", "Solar Telemetry", "Community Network"],
        estimatedBeneficiaries: 24000,
        recommendedDpiBlueprint: "Solar-IoT Smart Water Meter & Microgrid Telemetry",
        actionableRecommendation: "Deploy decentralized solar IoT telemetry and connect to national open data dashboard.",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFinalSubmit = () => {
    const analysis = aiAnalysis || {
      translatedEnglish: rawText,
      detectedLanguage: "Native Regional",
      primaryCategory: "Clean Water & Sanitation",
      urgencyLevel: "High",
      urgencyScore: 85,
      sentiment: "Urgent",
      extractedKeywords: ["Citizen Report", region || "Local District"],
      estimatedBeneficiaries: 15000,
      recommendedDpiBlueprint: "Open Modular DPI Stack",
      actionableRecommendation: "Triage with regional civil engineering taskforce.",
    };

    const newFeedback: CitizenFeedback = {
      id: `FB-${country.substring(0, 2).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
      citizenName: citizenName.trim() || "Anonymous Citizen",
      country,
      region: region.trim() || `${country} Regional Zone`,
      coordinates: [0, 0],
      rawText,
      originalLanguage: analysis.detectedLanguage || "Native",
      translatedEnglish: analysis.translatedEnglish || rawText,
      channel,
      timestamp: "Just now (Live)",
      category: analysis.primaryCategory || "Clean Water & Sanitation",
      urgencyScore: analysis.urgencyScore || 85,
      urgencyLevel: analysis.urgencyLevel || "High",
      sentiment: analysis.sentiment || "Urgent",
      status: "Under AI Triage",
      upvotes: 1,
      verifiedCitizenCount: 1,
      estimatedBeneficiaries: analysis.estimatedBeneficiaries || 10000,
      recommendedDpiBlueprint: analysis.recommendedDpiBlueprint || "Open Modular DPI Stack",
      actionableRecommendation: analysis.actionableRecommendation,
      extractedKeywords: analysis.extractedKeywords || ["Local Infrastructure", "DPI Demand"],
    };

    onSubmit(newFeedback);
    confetti({
      particleCount: 75,
      spread: 70,
      origin: { y: 0.6 },
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white border-2 border-slate-900 w-full max-w-2xl shadow-2xl overflow-hidden my-8 text-slate-900 rounded-none">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white border-b-4 border-amber-500">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-amber-500 text-slate-900 flex items-center justify-center font-bold">
              <Radio className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold uppercase tracking-widest text-white">Report Local Infrastructure Gap</h2>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider">
                Multi-lingual Ingestion & DPI Blueprint Triaging
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Country & Region Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                BRICS+ Country
              </label>
              <select
                id="submit-country-select"
                value={country}
                onChange={(e) => setCountry(e.target.value as BricsCountry)}
                className="w-full bg-slate-50 text-slate-900 text-xs px-3 py-2 border border-slate-300 focus:outline-none focus:border-amber-500 rounded-none font-semibold"
              >
                <option value="India">India (IND)</option>
                <option value="Brazil">Brazil (BRA)</option>
                <option value="China">China (CHN)</option>
                <option value="South Africa">South Africa (ZAF)</option>
                <option value="Russia">Russia (RUS)</option>
                <option value="Egypt">Egypt (EGY)</option>
                <option value="Ethiopia">Ethiopia (ETH)</option>
                <option value="UAE">UAE (UAE)</option>
                <option value="Iran">Iran (IRN)</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                State / Province / District
              </label>
              <input
                type="text"
                id="submit-region-input"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                placeholder="e.g. Bahia Semiárido, Chandauli, Eastern Cape"
                className="w-full bg-slate-50 text-slate-900 text-xs px-3 py-2 border border-slate-300 focus:outline-none focus:border-amber-500 rounded-none font-medium"
              />
            </div>
          </div>

          {/* Channel & Citizen Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                Intake Channel
              </label>
              <select
                id="submit-channel-select"
                value={channel}
                onChange={(e) => setChannel(e.target.value as FeedbackChannel)}
                className="w-full bg-slate-50 text-slate-900 text-xs px-3 py-2 border border-slate-300 focus:outline-none focus:border-amber-500 rounded-none font-semibold"
              >
                <option value="Citizen DPI Mobile Portal">Citizen DPI Mobile Portal</option>
                <option value="Voice / Multilingual IVR">Voice / Multilingual IVR</option>
                <option value="SMS / USSD Rural Relay">SMS / USSD Rural Relay</option>
                <option value="Messaging Bot (WhatsApp/Telegram)">Messaging Bot (WhatsApp)</option>
                <option value="Community Town Hall Sync">Community Town Hall</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                Citizen Name / Organization (Optional)
              </label>
              <input
                type="text"
                id="submit-citizen-name"
                value={citizenName}
                onChange={(e) => setCitizenName(e.target.value)}
                placeholder="e.g. Priya Sharma, Local Farmer Co-op"
                className="w-full bg-slate-50 text-slate-900 text-xs px-3 py-2 border border-slate-300 focus:outline-none focus:border-amber-500 rounded-none font-medium"
              />
            </div>
          </div>

          {/* Citizen Feedback Input with Voice Recording Simulation & Presets */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                Citizen Feedback Description (Native Language Supported)
              </label>
              <button
                type="button"
                onClick={handleVoiceRecordSimulation}
                className={`flex items-center space-x-1 text-xs px-3 py-1 font-bold uppercase tracking-wider transition-all cursor-pointer rounded-none border ${
                  isRecording
                    ? "bg-rose-600 text-white border-rose-700 animate-pulse"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-900 border-slate-300"
                }`}
              >
                {isRecording ? (
                  <>
                    <MicOff className="w-3.5 h-3.5" />
                    <span>Listening in {country}...</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-3.5 h-3.5 text-amber-600" />
                    <span>Simulate Voice Ingestion</span>
                  </>
                )}
              </button>
            </div>

            <textarea
              id="submit-raw-text"
              rows={4}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="Describe the infrastructure issue in Hindi, Portuguese, Mandarin, Russian, Arabic, Amharic, or English..."
              className="w-full bg-slate-50 text-slate-900 placeholder-slate-400 text-xs p-3 border border-slate-300 focus:outline-none focus:border-amber-500 rounded-none font-sans"
            />

            {/* Quick preset chips */}
            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Quick Demo Prompts:</span>
              {PRESET_VOICE_SAMPLES.map((sample, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setCountry(sample.country as BricsCountry);
                    setRegion(sample.region);
                    setRawText(sample.text);
                  }}
                  className="text-[10px] bg-slate-100 hover:bg-slate-200 text-slate-800 px-2 py-0.5 border border-slate-300 font-medium cursor-pointer"
                >
                  {sample.country} ({sample.lang})
                </button>
              ))}
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-300 text-rose-800 text-xs flex items-center space-x-2 rounded-none">
              <AlertTriangle className="w-4 h-4 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* AI Trigger Button */}
          <div className="pt-2">
            <button
              type="button"
              id="trigger-ai-analysis-btn"
              disabled={isAnalyzing || !rawText.trim()}
              onClick={handleAnalyzeWithGemini}
              className="w-full bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-bold uppercase tracking-widest text-xs py-3 shadow-sm flex items-center justify-center space-x-2 transition-all cursor-pointer rounded-none border border-slate-900"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
                  <span>Gemini AI Triaging, Translating & Matching DPI Blueprint...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Run Gemini AI Multi-Lingual Triage & DPI Match</span>
                </>
              )}
            </button>
          </div>

          {/* AI Analysis Preview Result Box */}
          {aiAnalysis && (
            <div className="bg-slate-50 p-4 border border-slate-200 border-t-4 border-amber-500 space-y-3 animate-in fade-in rounded-none">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-widest flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>AI Triage Complete</span>
                </span>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-rose-50 text-rose-800 border border-rose-300">
                  {aiAnalysis.urgencyLevel} Urgency ({aiAnalysis.urgencyScore}/100)
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Detected Category</span>
                  <p className="text-slate-900 font-semibold">{aiAnalysis.primaryCategory}</p>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Source Language</span>
                  <p className="text-slate-900 font-semibold">{aiAnalysis.detectedLanguage}</p>
                </div>
              </div>

              <div>
                <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">English Translation</span>
                <p className="text-xs text-slate-800 bg-white p-2.5 border border-slate-200 mt-1">
                  {aiAnalysis.translatedEnglish}
                </p>
              </div>

              <div className="bg-slate-900 text-white p-3 border border-slate-800">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest flex items-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Recommended Open BRICS DPI Blueprint</span>
                </span>
                <p className="text-xs text-slate-100 font-bold mt-0.5">
                  {aiAnalysis.recommendedDpiBlueprint}
                </p>
                <p className="text-[11px] text-slate-300 mt-1">
                  💡 {aiAnalysis.actionableRecommendation}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end space-x-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            id="confirm-submit-feedback-btn"
            disabled={!rawText.trim()}
            onClick={handleFinalSubmit}
            className="bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-900 font-bold uppercase tracking-widest text-xs px-5 py-2.5 shadow-sm flex items-center space-x-1.5 transition-all cursor-pointer rounded-none"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Publish to BRICS Pulse</span>
          </button>
        </div>
      </div>
    </div>
  );
};
