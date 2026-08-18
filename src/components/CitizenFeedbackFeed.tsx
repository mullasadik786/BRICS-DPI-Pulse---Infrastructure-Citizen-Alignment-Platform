import React, { useState } from "react";
import { CitizenFeedback, BricsCountry, InfrastructureSector, FeedbackChannel } from "../types";
import { BricsFlagIcon } from "./BricsFlagIcon";
import {
  Volume2,
  VolumeX,
  ThumbsUp,
  MapPin,
  Clock,
  Sparkles,
  Search,
  Filter,
  CheckCircle2,
  AlertOctagon,
  ArrowRight,
  Radio,
  Share2,
} from "lucide-react";

interface CitizenFeedbackFeedProps {
  feedbacks: CitizenFeedback[];
  onUpvoteFeedback: (id: string) => void;
  onSelectBlueprint: (blueprintTitle: string) => void;
  selectedCountry: BricsCountry;
  selectedSector: InfrastructureSector;
  onOpenSubmitModal: () => void;
}

export const CitizenFeedbackFeed: React.FC<CitizenFeedbackFeedProps> = ({
  feedbacks,
  onUpvoteFeedback,
  onSelectBlueprint,
  selectedCountry,
  selectedSector,
  onOpenSubmitModal,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [urgencyFilter, setUrgencyFilter] = useState<string>("all");
  const [channelFilter, setChannelFilter] = useState<string>("all");
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  // Filter feedbacks
  const filteredFeedbacks = feedbacks.filter((fb) => {
    // Country filter
    if (selectedCountry !== "All BRICS+" && fb.country !== selectedCountry) {
      return false;
    }
    // Sector filter
    if (selectedSector !== "All Sectors" && fb.category !== selectedSector) {
      return false;
    }
    // Urgency filter
    if (urgencyFilter !== "all" && fb.urgencyLevel !== urgencyFilter) {
      return false;
    }
    // Channel filter
    if (channelFilter !== "all" && fb.channel !== channelFilter) {
      return false;
    }
    // Search query
    if (searchTerm.trim() !== "") {
      const q = searchTerm.toLowerCase();
      const matchText =
        fb.rawText.toLowerCase().includes(q) ||
        fb.translatedEnglish.toLowerCase().includes(q) ||
        fb.region.toLowerCase().includes(q) ||
        fb.category.toLowerCase().includes(q) ||
        fb.originalLanguage.toLowerCase().includes(q) ||
        fb.extractedKeywords.some((k) => k.toLowerCase().includes(q));
      if (!matchText) return false;
    }
    return true;
  });

  // Browser speech synthesis simulation
  const handleSpeak = (fb: CitizenFeedback) => {
    if ("speechSynthesis" in window) {
      if (speakingId === fb.id) {
        window.speechSynthesis.cancel();
        setSpeakingId(null);
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(fb.rawText);
      utterance.rate = 0.95;
      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);
      setSpeakingId(fb.id);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="space-y-6">
      {/* Controls & Search Bar with Geometric Balance Styling */}
      <div className="bg-white p-4 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-3 rounded-none">
        {/* Search input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            id="feedback-search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search keywords, regions, languages..."
            className="w-full bg-slate-50 text-slate-900 placeholder-slate-400 text-xs pl-9 pr-3 py-2 border border-slate-300 focus:outline-none focus:border-amber-500 rounded-none"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-900"
            >
              ×
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* Urgency select */}
          <select
            id="filter-urgency-select"
            value={urgencyFilter}
            onChange={(e) => setUrgencyFilter(e.target.value)}
            className="bg-slate-50 text-slate-700 text-xs px-2.5 py-2 border border-slate-300 focus:outline-none focus:border-amber-500 rounded-none font-medium uppercase tracking-wider"
            aria-label="Filter by urgency"
          >
            <option value="all">All Urgencies</option>
            <option value="Critical">Critical Only (Score ≥ 90)</option>
            <option value="High">High Urgency</option>
            <option value="Medium">Medium Urgency</option>
          </select>

          {/* Channel select */}
          <select
            id="filter-channel-select"
            value={channelFilter}
            onChange={(e) => setChannelFilter(e.target.value)}
            className="bg-slate-50 text-slate-700 text-xs px-2.5 py-2 border border-slate-300 focus:outline-none focus:border-amber-500 rounded-none font-medium"
            aria-label="Filter by intake channel"
          >
            <option value="all">All Channels (Voice, SMS, App)</option>
            <option value="Voice / Multilingual IVR">Voice / Multilingual IVR</option>
            <option value="SMS / USSD Rural Relay">SMS / USSD Rural Relay</option>
            <option value="Citizen DPI Mobile Portal">Citizen DPI Mobile Portal</option>
            <option value="Messaging Bot (WhatsApp/Telegram)">Messaging Bot (WhatsApp)</option>
            <option value="Community Town Hall Sync">Community Town Hall</option>
          </select>

          <button
            id="report-issue-inline-btn"
            onClick={onOpenSubmitModal}
            className="bg-amber-500 hover:bg-amber-400 text-slate-900 text-xs font-bold uppercase tracking-widest px-3.5 py-2 transition-colors flex items-center space-x-1 cursor-pointer rounded-none shadow-sm"
          >
            <span>+ Report Issue</span>
          </button>
        </div>
      </div>

      {/* Feedbacks Grid */}
      <div className="space-y-4">
        {filteredFeedbacks.length === 0 ? (
          <div className="bg-white border border-slate-200 p-12 text-center text-slate-500 shadow-sm rounded-none">
            <Radio className="w-8 h-8 mx-auto text-slate-400 mb-2 animate-pulse" />
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-800">No citizen feedback found</h3>
            <p className="text-xs text-slate-500 mt-1">
              Try adjusting your filters or submit a new citizen report in any BRICS language.
            </p>
          </div>
        ) : (
          filteredFeedbacks.map((fb) => {
            const isCritical = fb.urgencyLevel === "Critical" || fb.urgencyScore >= 90;
            const borderAccent = isCritical
              ? "border-l-4 border-l-rose-500"
              : fb.urgencyLevel === "High"
              ? "border-l-4 border-l-amber-500"
              : "border-l-4 border-l-emerald-500";

            return (
              <div
                key={fb.id}
                id={`feedback-card-${fb.id}`}
                className={`bg-white p-5 border border-slate-200 shadow-sm rounded-none transition-all hover:border-slate-400 ${borderAccent}`}
              >
                {/* Card Header: Country, Region, Channel, Urgency Badge */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
                  <div className="flex items-center space-x-2">
                    <BricsFlagIcon country={fb.country} showName={true} />
                    <span className="text-slate-400">•</span>
                    <span className="text-xs font-semibold text-slate-800 flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-amber-600 inline" />
                      <span>{fb.region}</span>
                    </span>
                    <span className="text-slate-400 hidden sm:inline">•</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600 bg-slate-100 px-2 py-0.5 border border-slate-200 hidden sm:inline">
                      {fb.channel}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 flex items-center space-x-1 border rounded-none ${
                        isCritical
                          ? "bg-rose-50 text-rose-800 border-rose-300"
                          : fb.urgencyLevel === "High"
                          ? "bg-amber-50 text-amber-800 border-amber-300"
                          : "bg-emerald-50 text-emerald-800 border-emerald-300"
                      }`}
                    >
                      {isCritical && <AlertOctagon className="w-3 h-3" />}
                      <span>
                        {fb.urgencyLevel} ({fb.urgencyScore}/100)
                      </span>
                    </span>

                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-700 bg-slate-100 px-2 py-0.5 border border-slate-300 rounded-none">
                      {fb.status}
                    </span>
                  </div>
                </div>

                {/* Content: Original Native vs AI English Translation */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                  {/* Native Language Box */}
                  <div className="bg-slate-50 p-4 border border-slate-200 space-y-2 rounded-none">
                    <div className="flex items-center justify-between text-[10px] text-slate-600 font-bold uppercase tracking-widest">
                      <span className="flex items-center space-x-1.5">
                        <span className="w-2 h-2 bg-amber-500 inline-block"></span>
                        <span>Original ({fb.originalLanguage})</span>
                      </span>
                      <button
                        onClick={() => handleSpeak(fb)}
                        title="Listen to native voice transcript"
                        className="text-slate-600 hover:text-slate-900 transition-colors flex items-center space-x-1 text-[10px] font-bold uppercase cursor-pointer"
                      >
                        {speakingId === fb.id ? (
                          <>
                            <VolumeX className="w-3.5 h-3.5 text-rose-600" />
                            <span className="text-rose-600">Stop</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5 text-amber-600" />
                            <span>Audio</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-xs text-slate-800 leading-relaxed font-sans italic">
                      "{fb.rawText}"
                    </p>
                    {fb.citizenName && (
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider">
                        Reported by: {fb.citizenName} • {fb.timestamp}
                      </p>
                    )}
                  </div>

                  {/* Gemini AI Translated & Structured English */}
                  <div className="bg-slate-900 text-white p-4 border border-slate-800 space-y-2 rounded-none">
                    <div className="flex items-center justify-between text-[10px] text-amber-400 font-bold uppercase tracking-widest">
                      <span className="flex items-center space-x-1">
                        <Sparkles className="w-3 h-3 text-amber-400 inline" />
                        <span>AI Triage & Synthesis</span>
                      </span>
                      <span className="text-[10px] text-slate-300 font-semibold bg-slate-800 px-1.5 py-0.5 border border-slate-700">
                        {fb.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      "{fb.translatedEnglish}"
                    </p>
                    {fb.actionableRecommendation && (
                      <p className="text-[11px] text-amber-300/90 font-medium">
                        💡 <span className="font-bold text-amber-400">Action:</span> {fb.actionableRecommendation}
                      </p>
                    )}
                  </div>
                </div>

                {/* Extracted Keywords & DPI Blueprint Recommender */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200 text-xs">
                  {/* Keywords pills */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mr-1">Tags:</span>
                    {fb.extractedKeywords.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 border border-slate-200 font-medium"
                      >
                        #{tag}
                      </span>
                    ))}
                    <span className="text-[10px] text-slate-500 font-medium ml-2">
                      👥 ~{fb.estimatedBeneficiaries.toLocaleString()} beneficiaries
                    </span>
                  </div>

                  {/* Recommended DPI blueprint & Upvote CTA */}
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onSelectBlueprint(fb.recommendedDpiBlueprint)}
                      className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300 px-3 py-1 font-bold uppercase tracking-widest flex items-center space-x-1.5 transition-colors cursor-pointer rounded-none"
                      title="Explore open DPI blueprint architecture for this issue"
                    >
                      <Sparkles className="w-3 h-3 text-amber-600" />
                      <span>DPI Solution</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>

                    <button
                      id={`upvote-btn-${fb.id}`}
                      onClick={() => onUpvoteFeedback(fb.id)}
                      className="text-xs bg-amber-500 hover:bg-amber-400 text-slate-900 border border-amber-600 px-3 py-1 font-bold uppercase tracking-widest flex items-center space-x-1.5 transition-colors cursor-pointer rounded-none"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>Verify ({fb.verifiedCitizenCount})</span>
                    </button>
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
