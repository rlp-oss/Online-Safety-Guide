/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { EDUCATION_CARDS } from "../data";
import { Shield, Sparkles, AlertTriangle, Play, Square } from "lucide-react";

export default function RiskCards() {
  const [readingIndex, setReadingIndex] = useState<number | null>(null);

  const speakText = (text: string, index: number) => {
    if ("speechSynthesis" in window) {
      if (readingIndex === index) {
        window.speechSynthesis.cancel();
        setReadingIndex(null);
        return;
      }
      window.speechSynthesis.cancel();
      // Clean markdown tags for nicer speech
      const cleanedText = text.replace(/\*\*|#|_/g, "");
      const utterance = new SpeechSynthesisUtterance(cleanedText);
      utterance.onend = () => setReadingIndex(null);
      utterance.onerror = () => setReadingIndex(null);
      setReadingIndex(index);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="space-y-8" id="plain-english-risks">
      <div className="text-center max-w-2xl mx-auto">
        <h3 className="text-3xl font-extrabold text-gray-950 tracking-tight">
          Understanding Everyday Risks
        </h3>
        <p className="mt-3 text-lg text-gray-600">
          The internet can feel full of confusing words. Here is what they actually mean, explained using simple everyday analogies.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
        {EDUCATION_CARDS.map((card, index) => {
          const isReading = readingIndex === index;
          return (
            <div
              key={index}
              className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              id={`risk-card-${index}`}
            >
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-100">
                      {card.simplified}
                    </span>
                    <h4 className="text-2xl font-bold text-gray-900 mt-2">
                      {card.title}
                    </h4>
                  </div>
                  <button
                    onClick={() => speakText(`${card.title}. ${card.simplified}. ${card.description}. How to protect yourself: ${card.protection}`, index)}
                    className={`p-3 rounded-full transition-all duration-200 cursor-pointer ${
                      isReading
                        ? "bg-amber-100 text-amber-800 animate-pulse"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                    title={isReading ? "Stop Reading Aloud" : "Read This Card Aloud"}
                    id={`btn-tts-risk-${index}`}
                  >
                    {isReading ? <Square className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
                  </button>
                </div>

                <div className="mt-6 text-gray-700 space-y-4 text-base leading-relaxed">
                  {card.description.split("\n\n").map((para, pIdx) => {
                    if (para.startsWith("**What to watch for:**")) {
                      return (
                        <div key={pIdx} className="bg-amber-50 border border-amber-100 rounded-2xl p-4 text-amber-900">
                          <strong className="block text-amber-950 mb-1">🔍 What to watch for:</strong>
                          {para.replace("**What to watch for:**", "").trim()}
                        </div>
                      );
                    }
                    return <p key={pIdx}>{para}</p>;
                  })}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <div className="flex items-start gap-3">
                  <div className="bg-emerald-50 text-emerald-800 p-2 rounded-xl mt-1 shrink-0">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900 text-base">How to Protect Yourself:</h5>
                    <p className="mt-1 text-sm text-gray-600 leading-relaxed">
                      {card.protection}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Helpful Action Card for pop-ups */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl border border-amber-100 p-8 md:p-10 shadow-sm" id="popup-warning-box">
        <div className="flex flex-col md:flex-row gap-6 md:items-center">
          <div className="bg-amber-100 text-amber-900 p-4 rounded-2xl self-start md:self-center">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <div className="flex-1 space-y-2">
            <h4 className="text-2xl font-bold text-amber-950">
              Crucial Rule: What if a website says you have a virus?
            </h4>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              Sometimes, an annoying advertisement will take over your browser and display a loud warning saying your laptop or phone has been infected. It might tell you to call a 1-800 phone number.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-2">
              <div className="bg-white p-4 rounded-2xl border border-amber-100/60">
                <span className="font-bold text-red-600 block text-lg mb-1">❌ NEVER Do These:</span>
                <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                  <li>Never call the phone number on the warning ad.</li>
                  <li>Never click the shiny "OK", "Clean", or "Fix Now" buttons.</li>
                  <li>Never give them your banking cards or security codes.</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-emerald-100">
                <span className="font-bold text-emerald-700 block text-lg mb-1">✅ DO These Safely:</span>
                <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                  <li>Close the browser tab or close your browser app entirely.</li>
                  <li>If the screen won't close, turn off your computer or phone and restart it.</li>
                  <li>Breathe easy! Your device is completely safe as long as you didn't click.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
