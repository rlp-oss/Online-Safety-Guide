/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ShieldAlert, AlertTriangle, Phone, Globe, Shield, CreditCard, RefreshCw, HelpCircle, CheckCircle } from "lucide-react";

interface RegionalResource {
  country: string;
  agencyName: string;
  website: string;
  phone?: string;
  details: string;
  steps: string[];
}

const REGIONAL_DATABASE: Record<string, RegionalResource[]> = {
  us: [
    {
      country: "United States",
      agencyName: "Federal Trade Commission (FTC)",
      website: "https://reportfraud.ftc.gov",
      phone: "1-877-382-4357",
      details: "The primary government agency for reporting scams, imposter fraud, and fake computer pop-ups.",
      steps: [
        "Go to reportfraud.ftc.gov and click 'Report Now'.",
        "Explain what happened, the website or phone number the scammer used, and any money sent.",
        "They will provide a personalized recovery plan."
      ]
    },
    {
      country: "United States",
      agencyName: "IdentityTheft.gov",
      website: "https://www.identitytheft.gov",
      phone: "1-877-438-4338",
      details: "Use this if scammers got your Social Security Number (SSN), driver's license, or bank details.",
      steps: [
        "Report the stolen information immediately to get recovery checklists.",
        "They help you place a free Credit Freeze on your credit report so nobody can open cards in your name."
      ]
    },
    {
      country: "United States",
      agencyName: "FBI Internet Crime Complaint Center (IC3)",
      website: "https://www.ic3.gov",
      details: "The FBI's dedicated portal for tracking and investigating online wire scams, computer hacks, and cybercrime.",
      steps: [
        "File an online complaint with transaction amounts, account numbers, and email messages.",
        "Crucial if you transferred funds via bank wire or gift cards."
      ]
    }
  ],
  ca: [
    {
      country: "Canada",
      agencyName: "Canadian Anti-Fraud Centre (CAFC)",
      website: "https://www.antifraudcentre-centreantifraude.ca",
      phone: "1-888-495-8501",
      details: "The central national repository for fraud data and advice on how to report scams in Canada.",
      steps: [
        "File an online report through the Fraud Reporting System (FRS).",
        "Or call their toll-free hotline Monday to Friday, 9:00 AM to 4:45 PM Eastern Time."
      ]
    },
    {
      country: "Canada",
      agencyName: "Canadian Credit Freeze & Alerts (Equifax & TransUnion)",
      website: "https://www.equifax.ca",
      phone: "Equifax: 1-800-465-7166 / TransUnion: 1-800-663-9980",
      details: "Call both major credit bureaus in Canada to place a protective 'Fraud Alert' on your files.",
      steps: [
        "Phone their automated lines or visit websites to place a free alert.",
        "This alerts banks to double-check identity before approving loans or credit cards."
      ]
    }
  ],
  uk: [
    {
      country: "United Kingdom",
      agencyName: "Action Fraud",
      website: "https://www.actionfraud.police.uk",
      phone: "0300 123 2040",
      details: "The UK's national fraud and cybercrime reporting centre. Reports go directly to the City of London Police.",
      steps: [
        "Report online 24/7 or speak to a specialist over the phone.",
        "They will provide a police crime reference number which your bank may ask for."
      ]
    },
    {
      country: "United Kingdom",
      agencyName: "National Cyber Security Centre (NCSC)",
      website: "https://www.ncsc.gov.uk",
      details: "The government branch that takes down scam websites, fake text messages, and phishing links.",
      steps: [
        "Forward suspicious text messages to 7726 (free of charge).",
        "Forward suspicious phishing emails to report@phishing.gov.uk to have them taken offline."
      ]
    }
  ],
  au: [
    {
      country: "Australia",
      agencyName: "Scamwatch (National Anti-Scam Centre)",
      website: "https://www.scamwatch.gov.au",
      details: "Run by the ACCC, Scamwatch gathers reports to warn the Australian public and dismantle scam operations.",
      steps: [
        "Click 'Report a scam' on their home screen.",
        "Include details like the website address, phone numbers, and payment details."
      ]
    },
    {
      country: "Australia",
      agencyName: "ReportCyber (Australian Signals Directorate)",
      website: "https://www.cyber.gov.au",
      phone: "1300 292 371",
      details: "The official government portal to report digital break-ins, online identity theft, and cyber abuse.",
      steps: [
        "Submit a formal report to police about cyber theft or hacking.",
        "Call the Australian Cyber Security Hotline at 1300 CYBER1 for urgent advice."
      ]
    }
  ]
};

export default function ScamRecovery() {
  const [postalInput, setPostalInput] = useState("");
  const [detectedRegion, setDetectedRegion] = useState<"us" | "ca" | "uk" | "au" | "global">("global");
  const [searchTriggered, setSearchTriggered] = useState(false);

  // Simple, robust client-side parser for ZIP/Postal codes and text strings
  const handleLocateHelp = (e: React.FormEvent) => {
    e.preventDefault();
    const query = postalInput.trim().toLowerCase();
    if (!query) return;

    setSearchTriggered(true);

    // US Zip: 5 digits, or contains 'us', 'america', 'united states'
    const isUSZip = /^\d{5}(-\d{4})?$/.test(query);
    const hasUSWords = query.includes("us") || query.includes("america") || query.includes("united states") || query.includes("state") || query.includes("california") || query.includes("texas") || query.includes("florida") || query.includes("new york");

    // Canadian Postal Code: alphanumeric e.g. K1A 0B1, or 'canada', 'ca', 'ontario', 'quebec', 'alberta', 'bc'
    const isCAPostal = /^[a-z]\d[a-z]\s?\d[a-z]\d$/.test(query);
    const hasCAWords = query.includes("ca") || query.includes("canada") || query.includes("ontario") || query.includes("alberta") || query.includes("british columbia") || query.includes("quebec") || query.includes("vancouver") || query.includes("toronto") || query.includes("postal");

    // UK Postcode: e.g. SW1A 1AA, or 'uk', 'united kingdom', 'london', 'england', 'scotland', 'wales'
    const isUKPost = /^[a-z]{1,2}\d[a-z\d]?\s?\d[a-z]{2}$/.test(query);
    const hasUKWords = query.includes("uk") || query.includes("united kingdom") || query.includes("england") || query.includes("london") || query.includes("britain") || query.includes("scotland");

    // Australian Postcode: 4 digits, or 'australia', 'au', 'sydney', 'melbourne', 'queensland'
    const isAUPost = /^\d{4}$/.test(query) && parseInt(query, 10) >= 200 && parseInt(query, 10) <= 9999;
    const hasAUWords = query.includes("au") || query.includes("australia") || query.includes("sydney") || query.includes("melbourne") || query.includes("brisbane") || query.includes("victoria");

    if (isUSZip || hasUSWords) {
      setDetectedRegion("us");
    } else if (isCAPostal || hasCAWords) {
      setDetectedRegion("ca");
    } else if (isUKPost || hasUKWords) {
      setDetectedRegion("uk");
    } else if (isAUPost || hasAUWords) {
      setDetectedRegion("au");
    } else {
      setDetectedRegion("global");
    }
  };

  const getResultsHeader = () => {
    switch (detectedRegion) {
      case "us":
        return "🇺🇸 United States Safety & Fraud reporting agencies found:";
      case "ca":
        return "🇨🇦 Canadian Anti-Fraud & Credit reporting systems found:";
      case "uk":
        return "🇬🇧 United Kingdom Fraud Prevention reporting agencies found:";
      case "au":
        return "🇦🇺 Australian National Anti-Scam reporting portals found:";
      default:
        return "🌐 Global Safety & Fraud Reporting guidelines:";
    }
  };

  return (
    <div className="bg-[#FDFCF7] rounded-3xl border border-[#1A1A1A]/10 overflow-hidden" id="scam-recovery-section">
      {/* Editorial reassurance header */}
      <div className="p-8 md:p-12 border-b border-[#1A1A1A]/10 bg-red-50/40 space-y-6">
        <div className="max-w-3xl space-y-3">
          <span className="font-sans text-xs font-bold text-red-700 uppercase tracking-[0.2em] block">
            🚨 Immediate Emergency Response Guide
          </span>
          <h3 className="text-4xl font-bold font-serif text-gray-900 tracking-tight leading-tight">
            Did a Scam Just Happen? Take a Deep Breath.
          </h3>
          <p className="text-lg font-serif text-gray-700 leading-relaxed">
            First, understand: <strong>you are not alone, and there is absolutely nothing to be ashamed of.</strong> Scammers spend millions of dollars building advanced psychological traps. Follow this calm, simple step-by-step rescue plan to secure your funds, lock your accounts, and notify safety authorities.
          </p>
        </div>
      </div>

      {/* Immediate Rescue Checklist */}
      <div className="p-8 md:p-12 border-b border-[#1A1A1A]/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <h4 className="text-2xl font-bold font-serif text-gray-900 flex items-center gap-2">
            <CreditCard className="text-red-700 w-6 h-6 shrink-0" />
            Your Immediate 4-Step Action Plan
          </h4>

          <div className="space-y-4">
            <div className="flex gap-4 items-start p-5 bg-white border border-gray-200 rounded-2xl shadow-sm">
              <span className="bg-red-50 text-red-800 font-sans font-bold text-base px-3 py-1 rounded-xl shrink-0">1</span>
              <div>
                <h5 className="font-sans font-bold text-gray-900 text-base">Call Your Bank Immediately</h5>
                <p className="text-sm text-gray-600 leading-relaxed mt-1">
                  Look at the physical plastic card you used and dial the phone number printed directly on the back. Tell them: <strong>"I believe I have been scammed. Please freeze my account and cards immediately."</strong> They do this every day and will help safeguard your remaining funds.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-5 bg-white border border-gray-200 rounded-2xl shadow-sm">
              <span className="bg-amber-50 text-amber-800 font-sans font-bold text-base px-3 py-1 rounded-xl shrink-0">2</span>
              <div>
                <h5 className="font-sans font-bold text-gray-900 text-base">Disconnect the Computer (If Hacked)</h5>
                <p className="text-sm text-gray-600 leading-relaxed mt-1">
                  If you allowed a scammer to connect to your computer (through programs like AnyDesk, TeamViewer, or UltraViewer), <strong>turn off your computer immediately or unplug your home internet Wi-Fi box.</strong> This instantly blocks them from moving your mouse or copying files.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-5 bg-white border border-gray-200 rounded-2xl shadow-sm">
              <span className="bg-emerald-50 text-emerald-800 font-sans font-bold text-base px-3 py-1 rounded-xl shrink-0">3</span>
              <div>
                <h5 className="font-sans font-bold text-gray-900 text-base">Change Your Passwords</h5>
                <p className="text-sm text-gray-600 leading-relaxed mt-1">
                  Using a completely different, clean device (such as your smartphone), log in and change the passwords to your email, bank accounts, and shopping websites. Use our <strong>Three-Word Method</strong> to make them robust.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-5 bg-white border border-gray-200 rounded-2xl shadow-sm">
              <span className="bg-blue-50 text-blue-800 font-sans font-bold text-base px-3 py-1 rounded-xl shrink-0">4</span>
              <div>
                <h5 className="font-sans font-bold text-gray-900 text-base">Report the Scam Below</h5>
                <p className="text-sm text-gray-600 leading-relaxed mt-1">
                  Scroll down, search your local postal code, zip code, or country, and file an official report. This helps local police trace the scammers and prevent them from hurting other citizens in your community.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Regional Help Locator box */}
        <div className="lg:col-span-5 bg-[#F5F2EB] rounded-3xl border border-[#1A1A1A]/10 p-6 md:p-8 space-y-6">
          <div className="space-y-2">
            <h4 className="text-xl font-bold font-serif text-gray-900 flex items-center gap-2">
              <Globe className="text-emerald-800 w-5 h-5 shrink-0" />
              Find Local Reporting Links
            </h4>
            <p className="text-xs font-sans text-gray-600 leading-relaxed">
              Enter your Postal Code, Zip Code, City, or Country below, and we will instantly pinpoint the official national government safety portals and fraud reporting phone numbers for your specific region.
            </p>
          </div>

          <form onSubmit={handleLocateHelp} className="space-y-3">
            <div className="relative">
              <input
                type="text"
                value={postalInput}
                onChange={(e) => setPostalInput(e.target.value)}
                placeholder="Example: 90210, K1A 0B1, United States, UK"
                className="w-full bg-white border border-[#1A1A1A]/15 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-[#1A1A1A]"
                id="txt-postal-locator"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#1A1A1A] hover:bg-gray-800 text-white font-sans font-bold text-xs uppercase tracking-wider py-3 px-4 rounded-xl transition-all cursor-pointer shadow-sm"
              id="btn-locate-regional-help"
            >
              Search Regional Authorities
            </button>
          </form>

          {/* Locator Results */}
          {searchTriggered && (
            <div className="space-y-4 pt-2 border-t border-[#1A1A1A]/10 animate-fade-in" id="locator-results-container">
              <h5 className="font-sans font-bold text-xs text-emerald-800 uppercase tracking-wider">
                {getResultsHeader()}
              </h5>

              {detectedRegion !== "global" ? (
                <div className="space-y-4">
                  {REGIONAL_DATABASE[detectedRegion].map((res, index) => (
                    <div key={index} className="bg-white border border-gray-200/60 p-4 rounded-xl space-y-3 shadow-xs">
                      <div className="space-y-1">
                        <strong className="text-sm font-sans font-bold text-gray-900 block">{res.agencyName}</strong>
                        <p className="text-xs text-gray-600 leading-normal font-sans">{res.details}</p>
                      </div>

                      <div className="flex flex-wrap gap-2 text-xs">
                        <a
                          href={res.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-lg font-sans font-bold hover:bg-emerald-100 transition-all flex items-center gap-1 shrink-0"
                        >
                          <Globe className="w-3.5 h-3.5" /> Visit Official Site
                        </a>
                        {res.phone && (
                          <div className="bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1.5 rounded-lg font-sans font-bold flex items-center gap-1 shrink-0">
                            <Phone className="w-3.5 h-3.5" /> {res.phone}
                          </div>
                        )}
                      </div>

                      <div className="bg-[#FDFCF7] border border-gray-100 p-3 rounded-lg space-y-1.5">
                        <span className="text-[10px] font-sans font-bold text-gray-400 uppercase tracking-wider block">Recommended Steps:</span>
                        <ol className="text-xs text-gray-600 space-y-1 pl-4 list-decimal font-sans">
                          {res.steps.map((st, sidx) => (
                            <li key={sidx}>{st}</li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white border border-gray-200 p-4 rounded-xl space-y-3 shadow-xs">
                  <div className="space-y-1">
                    <strong className="text-sm font-sans font-bold text-gray-900 block">General Global Prevention Authority</strong>
                    <p className="text-xs text-gray-600 leading-relaxed font-sans">
                      If your country or postal code is not listed, use <strong>econsumer.gov</strong>, an international safety cooperation body of 40 countries, or dial your local police station's official <strong>non-emergency telephone line</strong> (do not call 911 for scam tracking unless in physical danger).
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs pt-1">
                    <a
                      href="https://www.econsumer.gov"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-lg font-sans font-bold hover:bg-emerald-100 transition-all flex items-center gap-1"
                    >
                      <Globe className="w-3.5 h-3.5" /> Visit econsumer.gov
                    </a>
                  </div>

                  <div className="bg-[#FDFCF7] border border-gray-100 p-3 rounded-lg space-y-1.5 text-xs text-gray-600 leading-normal font-sans">
                    <strong>Important Guideline:</strong> Inform the nearest bank manager or post office clerk in your town. They have specialized, direct phone links with national cyber crime investigative bureaus to halt fraudulent money drafts immediately.
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Closing Warm Encouragement Card */}
      <div className="p-8 md:p-12 text-gray-700 leading-relaxed bg-[#F5F2EB]/20 space-y-4" id="recovery-helpful-tips">
        <h4 className="text-xl font-bold font-serif text-gray-900">How to Protect Your Peace of Mind Going Forward</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1 font-sans">
            <strong className="text-sm text-gray-800 block font-semibold">1. Be Kind to Yourself</strong>
            <p className="text-xs text-gray-500 leading-relaxed">
              Cyber theft is a crime committed *against* you. It is never your fault when a high-tech thief breaks a lock or lies to you.
            </p>
          </div>
          <div className="space-y-1 font-sans">
            <strong className="text-sm text-gray-800 block font-semibold">2. Register for Credit Monitoring</strong>
            <p className="text-xs text-gray-500 leading-relaxed">
              Equifax and TransUnion offer simple alerts that send a text message to your mobile phone if anyone tries to apply for credit in your name.
            </p>
          </div>
          <div className="space-y-1 font-sans">
            <strong className="text-sm text-gray-800 block font-semibold">3. Share the Knowledge</strong>
            <p className="text-xs text-gray-500 leading-relaxed">
              Talking about your experience strips the shame away and warns your neighbors, friends, and family to stay safe.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
