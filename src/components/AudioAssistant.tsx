/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Volume2, VolumeX, Play, Square, Pause, ShieldCheck, Info, Sparkles, HelpCircle } from "lucide-react";
import { getTranslation } from "../translations";

interface AudioAssistantProps {
  activeTab: "tutorials" | "search" | "database" | "checklist" | "recovery";
  currentLang: string;
}

export default function AudioAssistant({ activeTab, currentLang }: AudioAssistantProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speechRate, setSpeechRate] = useState(1.0); // Allow slowing down for accessibility
  const [supported, setSupported] = useState(true);
  const [currentUtterance, setCurrentUtterance] = useState<SpeechSynthesisUtterance | null>(null);

  const t = getTranslation(currentLang);

  // Check speech synthesis support on mount
  useEffect(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      setSupported(false);
    }
  }, []);

  // Stop any reading when active tab changes or language changes
  useEffect(() => {
    stopReading();
  }, [activeTab, currentLang]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const getSectionBriefing = (): string => {
    switch (activeTab) {
      case "checklist":
        return `Welcome to the Safety Checklist! This section allows you to track your daily safety routines. 
        You can check off essential safety habits such as creating strong passwords using our Three-Word method, 
        learning to recognize phishing text messages, enabling two-factor backup keys on bank accounts, 
        verifying the browser lock padlock on websites, and protecting your Wi-Fi using a Virtual Private Network. 
        As you mark items as complete, your safety immunity score increases. Please check off your habits as you apply them!`;
      case "tutorials":
        return `Welcome to the Interactive Practice Lessons! Here you can safely practice and test your safety skills 
        with zero risk of making mistakes. Choose a lesson below such as Website Locks, Block or Allow text messages, 
        or the Password builder. Complete the interactive step on the right and get instant, helpful feedback!`;
      case "search":
        return `Welcome to the Safety Assistant. This is your safe AI helper. Type any concern in plain English, or paste 
        a suspicious email or text message you received. We will instantly analyze it and give you simple, reassurance 
        and guidance on whether it is safe or a scam. We are here to assist you anytime!`;
      case "database":
        return `Welcome to the Link Verification Directory. If you received a text message or email containing a link, 
        do not click it. Copy the link address and paste it in the verification box below. We will scan our database 
        of reported scams and tell you immediately if it matches a known threat.`;
      case "recovery":
        return `This is the Scam Emergency Recovery section. If you have been scammed, please take a deep breath. 
        We are here to support you and there is nothing to be ashamed of. Follow the immediate four-step action plan: 
        First, call your bank using the phone number on the back of your physical card to freeze your account. 
        Second, disconnect your computer or Wi-Fi box if a scammer logged in. Third, change your passwords on a clean device. 
        Fourth, enter your postal code or country in our regional locator to find direct links to official government reporting portals and emergency fraud hotlines.`;
      default:
        return "";
    }
  };

  const getFullPageBriefing = (): string => {
    return `You are browsing SimpleSafe, a digital safety guide published by Rhythm Logic Publishing. 
    Our primary mission is community safety and digital peace of mind. Currently, the tab for ${t.tabChecklist} is selected. 
    At the top of the page, there is an emergency advisory banner explaining how to close fake virus warning popups. 
    Below that, we offer five interactive sections: the Security Checklist, Interactive Lessons, Safety Assistant, Link Verifier, 
    and Scam Recovery Guide. Navigate through these tabs to protect yourself and your family.`;
  };

  const speakText = (textToSpeak: string) => {
    if (!supported) return;

    window.speechSynthesis.cancel(); // Stop any active speech

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.rate = speechRate;
    
    // Set appropriate language locale if supported
    if (currentLang === "es") utterance.lang = "es-ES";
    else if (currentLang === "fr") utterance.lang = "fr-FR";
    else if (currentLang === "de") utterance.lang = "de-DE";
    else if (currentLang === "it") utterance.lang = "it-IT";
    else if (currentLang === "zh") utterance.lang = "zh-CN";
    else utterance.lang = "en-US";

    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
      setCurrentUtterance(null);
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      setIsPaused(false);
      setCurrentUtterance(null);
    };

    setCurrentUtterance(utterance);
    setIsPlaying(true);
    setIsPaused(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleReadSection = () => {
    const text = getSectionBriefing();
    speakText(text);
  };

  const handleReadFullPage = () => {
    const text = getFullPageBriefing();
    speakText(text);
  };

  const pauseReading = () => {
    if (!supported) return;
    if (isPlaying && !isPaused) {
      window.speechSynthesis.pause();
      setIsPaused(true);
    } else if (isPlaying && isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    }
  };

  const stopReading = () => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setIsPaused(false);
    setCurrentUtterance(null);
  };

  if (!supported) {
    return (
      <div className="bg-amber-50 text-amber-900 p-4 rounded-2xl text-xs font-sans border border-amber-200" id="audio-not-supported-notice">
        ⚠️ Audio Assist is not fully supported in this browser environment or sandboxed mode. Try opening this app in a new browser tab for full audible accessibility support!
      </div>
    );
  }

  return (
    <div className="bg-[#1A1A1A] text-[#FDFCF7] rounded-3xl p-6 md:p-8 shadow-xl border border-[#FDFCF7]/10 flex flex-col md:flex-row items-stretch gap-6" id="audio-agent-panel">
      {/* Visual Avatar / Identity column */}
      <div className="flex items-center md:items-start gap-4 md:flex-col md:w-56 border-b md:border-b-0 md:border-r border-white/10 pb-4 md:pb-0 md:pr-6 shrink-0">
        <div className="bg-emerald-600 p-3.5 rounded-2xl animate-pulse relative">
          <Volume2 className="w-8 h-8 text-white" />
          {isPlaying && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500"></span>
            </span>
          )}
        </div>
        <div>
          <h4 className="font-serif font-bold text-xl text-white tracking-tight flex items-center gap-1.5">
            Audible Safety Agent <Sparkles className="w-4 h-4 text-emerald-400" />
          </h4>
          <p className="text-[11px] font-sans text-gray-400 uppercase tracking-widest mt-0.5">
            Voice Assistance Active
          </p>
        </div>
      </div>

      {/* Main Controls column */}
      <div className="flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 bg-white/10 text-white/90 text-[11px] font-sans font-bold px-3 py-1 rounded-full border border-white/5">
            <Info className="w-3.5 h-3.5 text-emerald-400" /> Currently Speaking the: {activeTab.toUpperCase()} Section
          </span>
          <p className="text-base font-serif text-gray-300 leading-relaxed">
            {isPlaying 
              ? "The Safety Agent is reading the explanations clearly. You can slow down the speed using the controls on the right if needed."
              : "I can read this entire screen aloud for you, or explain the exact purpose and controls of the selected section in plain, reassuring English. Ideal for the visually impaired or blind."
            }
          </p>
        </div>

        {/* Buttons and Settings row */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleReadSection}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-sans font-bold text-xs sm:text-sm uppercase tracking-wider px-5 py-3 rounded-xl transition-all shadow-md cursor-pointer flex items-center gap-2"
              id="btn-speak-section"
            >
              <Play className="w-4 h-4 fill-white" /> Read Section
            </button>
            <button
              onClick={handleReadFullPage}
              className="bg-white/10 hover:bg-white/15 text-[#FDFCF7] border border-white/15 font-sans font-bold text-xs sm:text-sm uppercase tracking-wider px-5 py-3 rounded-xl transition-all cursor-pointer flex items-center gap-2"
              id="btn-speak-full-page"
            >
              <Volume2 className="w-4 h-4" /> Full Guide Overview
            </button>
          </div>

          {(isPlaying || isPaused) && (
            <div className="flex items-center gap-2 border-l border-white/10 pl-4">
              <button
                onClick={pauseReading}
                className="bg-amber-600 hover:bg-amber-700 text-white p-3 rounded-xl transition-all cursor-pointer"
                title={isPaused ? "Resume Reading" : "Pause Reading"}
                id="btn-pause-speech"
              >
                <Pause className="w-4 h-4" />
              </button>
              <button
                onClick={stopReading}
                className="bg-red-700 hover:bg-red-800 text-white p-3 rounded-xl transition-all cursor-pointer"
                title="Stop Reading"
                id="btn-stop-speech"
              >
                <Square className="w-4 h-4 fill-white" />
              </button>
            </div>
          )}

          {/* Speed settings bar */}
          <div className="ml-auto flex items-center gap-2 bg-white/5 px-3 py-2 rounded-xl border border-white/5">
            <span className="text-[10px] font-sans font-bold text-gray-400 uppercase tracking-wider">Speed:</span>
            <button
              onClick={() => { setSpeechRate(0.75); if (isPlaying) speakText(getSectionBriefing()); }}
              className={`px-2 py-1 rounded text-xs font-sans font-bold transition-all ${speechRate === 0.75 ? "bg-emerald-600 text-white" : "text-gray-400 hover:text-white"}`}
            >
              Slower (0.75x)
            </button>
            <button
              onClick={() => { setSpeechRate(1.0); if (isPlaying) speakText(getSectionBriefing()); }}
              className={`px-2 py-1 rounded text-xs font-sans font-bold transition-all ${speechRate === 1.0 ? "bg-emerald-600 text-white" : "text-gray-400 hover:text-white"}`}
            >
              Normal (1x)
            </button>
            <button
              onClick={() => { setSpeechRate(1.25); if (isPlaying) speakText(getSectionBriefing()); }}
              className={`px-2 py-1 rounded text-xs font-sans font-bold transition-all ${speechRate === 1.25 ? "bg-emerald-600 text-white" : "text-gray-400 hover:text-white"}`}
            >
              Faster (1.25x)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
