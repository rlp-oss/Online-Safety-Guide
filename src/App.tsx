/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import InteractiveTutorials from "./components/InteractiveTutorials";
import SafetySearch from "./components/SafetySearch";
import ScamDatabase from "./components/ScamDatabase";
import SafetyChecklist from "./components/SafetyChecklist";
import RiskCards from "./components/RiskCards";
import FooterDocs from "./components/FooterDocs";
import ScamRecovery from "./components/ScamRecovery";
import LanguageSelector from "./components/LanguageSelector";
import AudioAssistant from "./components/AudioAssistant";
import { getTranslation } from "./translations";
import { Shield, BookOpen, AlertTriangle, ShieldAlert, CheckCircle, HelpCircle } from "lucide-react";

export default function App() {
  const [language, setLanguage] = useState<string>("en");
  const [activeTab, setActiveTab] = useState<"tutorials" | "search" | "database" | "checklist" | "recovery">("checklist");
  const [showEmergNotice, setShowEmergNotice] = useState(true);
  const [selectedTutorialId, setSelectedTutorialId] = useState<string | undefined>(undefined);

  const t = getTranslation(language);

  const handleNavigate = (tab: "tutorials" | "search" | "database" | "checklist" | "recovery", tutorialId?: string) => {
    setSelectedTutorialId(tutorialId);
    setActiveTab(tab);
    setTimeout(() => {
      const element = document.getElementById("primary-app-features");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 50);
  };

  return (
    <div className="min-h-screen bg-[#FDFCF7] text-[#1A1A1A] font-serif flex flex-col justify-between" id="app-root-container">
      {/* Top Urgent Guidance Alert Ribbon */}
      {showEmergNotice && (
        <div className="bg-[#D97706] text-white px-6 py-3 text-center text-sm font-sans font-bold flex justify-center items-center gap-3 relative" id="emergency-alert-ribbon">
          <AlertTriangle className="w-5 h-5 animate-pulse shrink-0" />
          <span>
            Did a pop-up alert just say your computer is locked? Don't worry! That is a common ad trick. Do NOT call them. We explain exactly how to close it below.
          </span>
          <button
            onClick={() => setShowEmergNotice(false)}
            className="absolute right-4 hover:opacity-85 font-bold cursor-pointer text-base bg-[#1A1A1A]/20 hover:bg-[#1A1A1A]/35 rounded-full w-7 h-7 flex items-center justify-center transition-all"
            aria-label="Close warning banner"
            id="btn-close-banner"
          >
            ✕
          </button>
        </div>
      )}

      {/* Header Navigation matching Editorial Aesthetic */}
      <header className="flex flex-col xl:flex-row justify-between items-center px-6 md:px-12 py-8 border-b border-[#1A1A1A]/10 gap-6" id="main-app-header">
        <div className="flex items-center gap-3">
          <div className="bg-[#1A1A1A] text-[#FDFCF7] p-2.5 rounded-2xl">
            <Shield className="w-8 h-8" />
          </div>
          <div>
            <div className="text-3xl font-extrabold tracking-tight uppercase font-serif">SimpleSafe</div>
            <div className="text-[10px] font-sans font-bold tracking-[0.2em] uppercase text-gray-500">By Rhythm Logic Publishing</div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-6 md:gap-8">
          <nav className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm font-sans font-bold uppercase tracking-widest" id="nav-menu">
            <button
              onClick={() => handleNavigate("checklist")}
              className={`pb-1 cursor-pointer transition-all ${activeTab === "checklist" ? "border-b-2 border-[#1A1A1A] text-[#1A1A1A]" : "text-gray-400 hover:text-[#1A1A1A]"}`}
              id="nav-btn-checklist"
            >
              {t.tabChecklist}
            </button>
            <button
              onClick={() => handleNavigate("tutorials")}
              className={`pb-1 cursor-pointer transition-all ${activeTab === "tutorials" ? "border-b-2 border-[#1A1A1A] text-[#1A1A1A]" : "text-gray-400 hover:text-[#1A1A1A]"}`}
              id="nav-btn-tutorials"
            >
              {t.tabTutorials}
            </button>
            <button
              onClick={() => handleNavigate("search")}
              className={`pb-1 cursor-pointer transition-all ${activeTab === "search" ? "border-b-2 border-[#1A1A1A] text-[#1A1A1A]" : "text-gray-400 hover:text-[#1A1A1A]"}`}
              id="nav-btn-search"
            >
              {t.tabAssistant}
            </button>
            <button
              onClick={() => handleNavigate("database")}
              className={`pb-1 cursor-pointer transition-all ${activeTab === "database" ? "border-b-2 border-[#1A1A1A] text-[#1A1A1A]" : "text-gray-400 hover:text-[#1A1A1A]"}`}
              id="nav-btn-database"
            >
              {t.tabDatabase}
            </button>
            <button
              onClick={() => handleNavigate("recovery")}
              className={`pb-1 cursor-pointer transition-all ${activeTab === "recovery" ? "border-b-2 border-[#1A1A1A] text-[#1A1A1A]" : "text-gray-400 hover:text-[#1A1A1A]"}`}
              id="nav-btn-recovery"
            >
              {t.tabRecovery}
            </button>
          </nav>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <LanguageSelector currentLang={language} onSelectLang={setLanguage} />
            <a
              href="#footer-docs-section"
              className="bg-[#1A1A1A] text-white hover:bg-gray-800 px-6 py-2.5 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
              id="btn-help-now"
            >
              Legal & Support
            </a>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 md:px-12 py-10 space-y-16" id="main-content-layout">
        {/* Audio Assistant panel for blind accessibility and audible help */}
        <AudioAssistant activeTab={activeTab} currentLang={language} />

        {/* Hero Section Editorial Style */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-6 border-b border-[#1A1A1A]/10 pb-16" id="hero-section">
          <div className="lg:col-span-7 space-y-6">
            <div className="font-sans text-xs font-bold text-[#D97706] uppercase tracking-widest">
              Digital Empowerment & Safety Center
            </div>
            <h1 className="text-5xl md:text-7xl font-bold font-serif text-[#1A1A1A] leading-[1.05] tracking-tight">
              {t.appTitle.split(" ").slice(0, -2).join(" ")} <span className="italic font-light">{t.appTitle.split(" ").slice(-2).join(" ")}</span>
            </h1>
            <p className="text-xl font-serif text-gray-700 leading-relaxed">
              {t.appSubtitle}
            </p>
            <div className="flex flex-col gap-3 pt-2">
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => handleNavigate("checklist")}
                  className="bg-[#1A1A1A] text-[#FDFCF7] hover:bg-gray-800 font-sans font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-2xl transition-all shadow-md cursor-pointer"
                  id="hero-btn-checklist"
                >
                  {t.tabChecklist}
                </button>
                <button
                  onClick={() => handleNavigate("tutorials")}
                  className="bg-[#F5F2EB] hover:bg-[#eae6db] text-[#1A1A1A] font-sans font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-2xl border border-[#1A1A1A]/10 transition-all cursor-pointer"
                  id="hero-btn-tutorial"
                >
                  {t.tabTutorials}
                </button>
              </div>
              <p className="text-sm font-sans text-gray-500">
                ✨ {t.byLine}
              </p>
            </div>
          </div>

          {/* Quick Guidance Card box right side */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-[#1A1A1A]/10 p-8 shadow-sm space-y-6" id="quick-highlights-box">
            <h3 className="font-serif font-bold text-2xl text-gray-900 border-b pb-3 mb-2">
              {t.safeguardsTitle}
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-4">
                <div className="bg-red-50 text-red-800 rounded-xl p-2.5 h-fit shrink-0">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-gray-900 text-sm">{t.safeguard1Title}</h4>
                  <p className="text-xs text-gray-600 leading-normal mt-0.5">
                    {t.safeguard1Desc}
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="bg-amber-50 text-amber-800 rounded-xl p-2.5 h-fit shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-gray-900 text-sm">{t.safeguard2Title}</h4>
                  <p className="text-xs text-gray-600 leading-normal mt-0.5">
                    {t.safeguard2Desc}
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="bg-emerald-50 text-emerald-800 rounded-xl p-2.5 h-fit shrink-0">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-gray-900 text-sm">{t.safeguard3Title}</h4>
                  <p className="text-xs text-gray-600 leading-normal mt-0.5">
                    {t.safeguard3Desc}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* Dynamic Functional View Tabs */}
        <section className="space-y-8" id="primary-app-features">
          <div className="flex justify-center border-b border-[#1A1A1A]/10 pb-1">
            <div className="flex flex-wrap gap-2 md:gap-4 text-xs md:text-sm font-sans font-bold uppercase tracking-wider justify-center">
              <button
                onClick={() => { setSelectedTutorialId(undefined); setActiveTab("checklist"); }}
                className={`py-3 px-4 md:px-6 cursor-pointer transition-all ${activeTab === "checklist" ? "text-emerald-800 border-b-2 border-emerald-700" : "text-gray-400 hover:text-[#1A1A1A]"}`}
                id="btn-tab-checklist"
              >
                1. {t.tabChecklist}
              </button>
              <button
                onClick={() => { setSelectedTutorialId(undefined); setActiveTab("tutorials"); }}
                className={`py-3 px-4 md:px-6 cursor-pointer transition-all ${activeTab === "tutorials" ? "text-emerald-800 border-b-2 border-emerald-700" : "text-gray-400 hover:text-[#1A1A1A]"}`}
                id="btn-tab-tutorials"
              >
                2. {t.tabTutorials}
              </button>
              <button
                onClick={() => { setSelectedTutorialId(undefined); setActiveTab("search"); }}
                className={`py-3 px-4 md:px-6 cursor-pointer transition-all ${activeTab === "search" ? "text-emerald-800 border-b-2 border-emerald-700" : "text-gray-400 hover:text-[#1A1A1A]"}`}
                id="btn-tab-search"
              >
                3. {t.tabAssistant}
              </button>
              <button
                onClick={() => { setSelectedTutorialId(undefined); setActiveTab("database"); }}
                className={`py-3 px-4 md:px-6 cursor-pointer transition-all ${activeTab === "database" ? "text-emerald-800 border-b-2 border-emerald-700" : "text-gray-400 hover:text-[#1A1A1A]"}`}
                id="btn-tab-database"
              >
                4. {t.tabDatabase}
              </button>
              <button
                onClick={() => { setSelectedTutorialId(undefined); setActiveTab("recovery"); }}
                className={`py-3 px-4 md:px-6 cursor-pointer transition-all ${activeTab === "recovery" ? "text-emerald-800 border-b-2 border-emerald-700" : "text-gray-400 hover:text-[#1A1A1A]"}`}
                id="btn-tab-recovery"
              >
                5. {t.tabRecovery}
              </button>
            </div>
          </div>

          <div className="transition-all duration-300">
            {activeTab === "checklist" && (
              <SafetyChecklist onNavigate={handleNavigate} />
            )}
            {activeTab === "tutorials" && (
              <InteractiveTutorials initialTutorialId={selectedTutorialId} />
            )}
            {activeTab === "search" && <SafetySearch />}
            {activeTab === "database" && <ScamDatabase />}
            {activeTab === "recovery" && <ScamRecovery />}
          </div>
        </section>

        {/* Education Section - Always visible to ensure users get plain English malware/phishing guides */}
        <section className="pt-12 border-t border-[#1A1A1A]/10" id="education-cards-section">
          <RiskCards />
        </section>
      </main>

      {/* Required Footers with Privacy Policies, Contact Information, and Copyright structures */}
      <FooterDocs />
    </div>
  );
}
