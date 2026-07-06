/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Search, Loader2, Sparkles, Volume2, VolumeX, Type, AlertCircle } from "lucide-react";

const EXAMPLE_QUESTIONS = [
  "My screen says I have 3 viruses and I must download a repair tool. What should I do?",
  "I got a text message from FedEx saying they tried to deliver a package and I must click a link.",
  "How do I choose a safe password that is easy to remember?",
  "An email from Net-Flix says my subscription is cancelled unless I update my bank card details right now."
];

export default function SafetySearch() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [fontSize, setFontSize] = useState<"standard" | "large" | "extra">("large");
  const [result, setResult] = useState<{
    answer: string;
    isOffline: boolean;
    source: string;
    steps?: string[];
  } | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    setQuery(searchQuery);

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    }

    try {
      const response = await fetch("/api/gemini/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: searchQuery }),
      });

      if (!response.ok) {
        throw new Error("Failed to reach safety assistant.");
      }

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      setResult({
        answer: "I am having trouble reaching my online system right now, but please remember: if you receive any scary messages demanding money, passwords, or gift cards immediately, it is a scam. Take a slow breath, do not click anything, and ask a trusted family member or friend for help.",
        isOffline: true,
        source: "Local Backup Guide",
        steps: [
          "Breathe calmly: you are in control.",
          "Never click links sent in urgent messages.",
          "Talk to a family member, neighbor, or friend first before giving any money."
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const toggleSpeak = () => {
    if (!result) return;
    if ("speechSynthesis" in window) {
      if (isPlaying) {
        window.speechSynthesis.cancel();
        setIsPlaying(false);
      } else {
        const fullText = result.answer + (result.steps ? ". Let's follow these steps: " + result.steps.join(". ") : "");
        // Clean any markdown formatting stars
        const cleanedText = fullText.replace(/\*\*|#|_/g, "");
        const utterance = new SpeechSynthesisUtterance(cleanedText);
        utterance.onend = () => setIsPlaying(false);
        utterance.onerror = () => setIsPlaying(false);
        setIsPlaying(true);
        window.speechSynthesis.speak(utterance);
      }
    } else {
      alert("Text-to-speech is not supported in this browser.");
    }
  };

  const getFontSizeClass = () => {
    switch (fontSize) {
      case "large":
        return "text-xl md:text-2xl leading-relaxed";
      case "extra":
        return "text-2xl md:text-3xl leading-loose";
      default:
        return "text-lg md:text-xl leading-normal";
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-10 shadow-sm space-y-8" id="safety-search-container">
      <div className="max-w-2xl mx-auto text-center space-y-3">
        <div className="inline-flex p-3 rounded-full bg-emerald-50 text-emerald-800">
          <Sparkles className="w-6 h-6 animate-pulse" />
        </div>
        <h3 className="text-3xl font-extrabold text-gray-950 tracking-tight">
          Ask Your Online Safety Assistant
        </h3>
        <p className="text-gray-600 text-lg">
          Type any security question or paste a suspicious message you received. We will explain what to do in clear, worry-free, and simple words.
        </p>
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSearch(query);
        }}
        className="max-w-3xl mx-auto"
        id="frm-safety-query"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Example: Is my Netflix email a scam?..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-emerald-700 focus:outline-none text-lg md:text-xl text-gray-800 placeholder-gray-400 shadow-sm transition-all"
              id="txt-safety-query"
              disabled={loading}
            />
          </div>
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-8 py-4 rounded-2xl text-lg md:text-xl shadow-md cursor-pointer transition-all disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            id="btn-safety-search-submit"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Thinking...
              </>
            ) : (
              "Ask Assistant"
            )}
          </button>
        </div>
      </form>

      {/* Popular Predefined Questions */}
      {!result && !loading && (
        <div className="max-w-3xl mx-auto space-y-3" id="quick-questions">
          <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider">
            Common Safety Questions (Tap one to see the answer instantly):
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {EXAMPLE_QUESTIONS.map((q, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSearch(q)}
                className="text-left bg-gray-50 hover:bg-emerald-50/60 border border-gray-100 hover:border-emerald-200 p-4 rounded-2xl text-gray-800 hover:text-emerald-950 font-medium transition-all text-base cursor-pointer"
                id={`btn-example-q-${idx}`}
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Loading state indicator */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-12 space-y-4" id="search-loading-state">
          <Loader2 className="w-12 h-12 text-emerald-700 animate-spin" />
          <p className="text-gray-600 text-lg font-medium animate-pulse">
            Analyzing your safety question. Please wait just a moment...
          </p>
        </div>
      )}

      {/* Safety Result Answer Card */}
      {result && !loading && (
        <div className="max-w-3xl mx-auto bg-emerald-50/40 border border-emerald-100/60 rounded-3xl p-6 md:p-8 space-y-6" id="search-result-box">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-100 pb-4">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-emerald-600 animate-pulse"></span>
              <span className="font-bold text-emerald-900 text-base">
                Source: {result.source}
              </span>
            </div>

            {/* Accessibility Controls: Font size and TTS */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex bg-white rounded-xl border border-gray-200 p-1">
                <button
                  type="button"
                  onClick={() => setFontSize("standard")}
                  className={`p-2 rounded-lg cursor-pointer flex items-center justify-center ${fontSize === "standard" ? "bg-emerald-100 text-emerald-900 font-bold" : "text-gray-500 hover:text-gray-800"}`}
                  title="Normal Text Size"
                  id="btn-font-standard"
                >
                  <Type className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setFontSize("large")}
                  className={`px-3 py-1.5 rounded-lg cursor-pointer flex items-center justify-center gap-1 text-sm ${fontSize === "large" ? "bg-emerald-100 text-emerald-900 font-bold" : "text-gray-500 hover:text-gray-800"}`}
                  title="Large Text Size"
                  id="btn-font-large"
                >
                  <Type className="w-5 h-5" /> Large
                </button>
                <button
                  type="button"
                  onClick={() => setFontSize("extra")}
                  className={`px-3 py-1.5 rounded-lg cursor-pointer flex items-center justify-center gap-1 text-sm ${fontSize === "extra" ? "bg-emerald-100 text-emerald-900 font-bold" : "text-gray-500 hover:text-gray-800"}`}
                  title="Extra Large Text Size"
                  id="btn-font-extra"
                >
                  <Type className="w-6 h-6" /> Extra Large
                </button>
              </div>

              <button
                type="button"
                onClick={toggleSpeak}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl cursor-pointer transition-all ${isPlaying ? "bg-amber-100 text-amber-800 border-amber-200 font-bold animate-pulse" : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"}`}
                id="btn-tts-toggle"
              >
                {isPlaying ? (
                  <>
                    <VolumeX className="w-5 h-5" /> Stop Voice
                  </>
                ) : (
                  <>
                    <Volume2 className="w-5 h-5" /> Read to Me
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Answer Text */}
          <div className={`text-gray-800 whitespace-pre-wrap ${getFontSizeClass()}`} id="safety-answer-content">
            {result.answer}
          </div>

          {/* Interactive Steps Fallback */}
          {result.steps && result.steps.length > 0 && (
            <div className="bg-white rounded-2xl p-6 border border-emerald-100" id="offline-steps-container">
              <h5 className="font-bold text-emerald-950 text-lg mb-3">Simple Steps to Follow:</h5>
              <ol className="space-y-3">
                {result.steps.map((step, sIdx) => (
                  <li key={sIdx} className="flex gap-3 text-base text-gray-700">
                    <span className="flex items-center justify-center w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 font-bold text-sm shrink-0">
                      {sIdx + 1}
                    </span>
                    <span className="flex-1 mt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Warm Reminder */}
          <div className="border-t border-emerald-100 pt-6 flex gap-3 items-start text-emerald-900">
            <AlertCircle className="w-6 h-6 mt-0.5 shrink-0" />
            <p className="text-sm italic leading-relaxed">
              Reminder: It is completely normal to feel confused or scared by online popups or emails. Scammers design them that way. Take a deep breath, and remember that you can always close your screen to remain safe.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
