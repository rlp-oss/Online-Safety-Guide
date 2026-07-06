/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { CheckSquare, Square, ShieldCheck, ArrowRight, BookOpen, AlertCircle, RefreshCw } from "lucide-react";

interface ChecklistItem {
  id: string;
  title: string;
  simplified: string;
  explanation: string;
  actionText: string;
  targetTab: "tutorials" | "search" | "database";
  tutorialId?: string; // Links to a specific tutorial if applicable
}

const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: "strong-passwords",
    title: "Create a Safe Password (The Three-Word Method)",
    simplified: "Make a long password that is easy to remember",
    explanation: "Do not use short words, your birthday, or common phrases. Choose three unrelated words around your home and join them with dashes (like 'chair-blue-spoon'). It is incredibly difficult for computer programs to guess, but very easy for your mind to picture and remember.",
    actionText: "Try the Password Builder Lesson",
    targetTab: "tutorials",
    tutorialId: "password-builder"
  },
  {
    id: "recognize-phishing",
    title: "Spot Fake Links & Messages (Phishing)",
    simplified: "Recognize fake emails and text alerts",
    explanation: "If you get an unexpected text message saying a parcel cannot be delivered, or an urgent email saying your Netflix or bank card is locked, do not click the link. Real companies will never text or email you demanding urgent card numbers or safety pins.",
    actionText: "Practice Spotting Fake Sites",
    targetTab: "tutorials",
    tutorialId: "web-lock"
  },
  {
    id: "two-factor",
    title: "Enable Extra Lock Protection (Two-Factor)",
    simplified: "Add a backup key to your important accounts",
    explanation: "Two-Factor authentication (often called 2-Step Verification) is like adding a second deadbolt lock to your front door. When you sign in to your email or bank account, the service texts a quick, temporary 6-digit code to your mobile phone. Even if a hacker stole your password, they cannot get in without your phone.",
    actionText: "Search how to turn on 2-Step verification",
    targetTab: "search"
  },
  {
    id: "check-privacy",
    title: "Verify Website Security (Look for the Lock)",
    simplified: "Always look at the padlock before typing info",
    explanation: "When visiting a website where you type details, look at the address bar at the very top. Ensure there is a closed padlock icon next to the address, and double-check the spelling of the name to verify it is the real official business.",
    actionText: "Take the Website Lock Lesson",
    targetTab: "tutorials",
    tutorialId: "web-lock"
  },
  {
    id: "use-vpn",
    title: "Protect Browsing on Public Wi-Fi (Use a VPN)",
    simplified: "Hide your activity when browsing outside home",
    explanation: "When connecting to public Wi-Fi (like at a cafe, library, or hotel), other people on that network might be able to peek at what you're doing. A VPN acts like a secure, private vehicle with tinted windows that hides your password and reading habits from onlookers.",
    actionText: "Take the VPN Basics Lesson",
    targetTab: "tutorials",
    tutorialId: "vpn-guide"
  }
];

interface SafetyChecklistProps {
  onNavigate: (tab: "tutorials" | "search" | "database", tutorialId?: string) => void;
}

export default function SafetyChecklist({ onNavigate }: SafetyChecklistProps) {
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [progressPercent, setProgressPercent] = useState(0);

  // Load completed state from local storage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("simplesafe_checklist_completed");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setCompletedIds(parsed);
        }
      }
    } catch (e) {
      console.error("Failed to load checklist persistence", e);
    }
  }, []);

  // Update progress bar and save to local storage
  useEffect(() => {
    const percent = Math.round((completedIds.length / CHECKLIST_ITEMS.length) * 100);
    setProgressPercent(percent);
    try {
      localStorage.setItem("simplesafe_checklist_completed", JSON.stringify(completedIds));
    } catch (e) {
      console.error("Failed to save checklist progress", e);
    }
  }, [completedIds]);

  const toggleItem = (id: string) => {
    if (completedIds.includes(id)) {
      setCompletedIds(completedIds.filter((item) => item !== id));
    } else {
      setCompletedIds([...completedIds, id]);
    }
  };

  const resetChecklist = () => {
    if (window.confirm("Would you like to reset your safety checklist progress?")) {
      setCompletedIds([]);
    }
  };

  return (
    <div className="bg-[#FDFCF7] rounded-3xl border border-[#1A1A1A]/10 overflow-hidden" id="safety-checklist-section">
      {/* Editorial Header Section */}
      <div className="p-8 md:p-12 border-b border-[#1A1A1A]/10 bg-[#F5F2EB] space-y-6">
        <div className="max-w-3xl space-y-3">
          <span className="font-sans text-xs font-bold text-[#D97706] uppercase tracking-[0.2em] block">
            Your Personal Safety Manual
          </span>
          <h3 className="text-4xl font-bold font-serif text-gray-900 tracking-tight leading-tight">
            Your Daily Security Checklist
          </h3>
          <p className="text-lg font-serif text-gray-700 leading-relaxed">
            Protecting your online presence doesn't require a computer degree. By practicing these four simple, golden security routines, you will instantly keep out over 99% of internet scammers. Check off each goal as you learn and apply it.
          </p>
        </div>

        {/* Progress bar container */}
        <div className="max-w-md bg-white border border-[#1A1A1A]/10 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1 flex-1">
            <div className="flex justify-between items-center text-sm font-sans font-bold">
              <span className="text-gray-500 uppercase tracking-wider">Your Progress:</span>
              <span className="text-emerald-800">{progressPercent}% Completed</span>
            </div>
            <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden border border-gray-200/50">
              <div
                className="h-full bg-emerald-600 transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="shrink-0 flex items-center gap-3">
            {progressPercent === 100 ? (
              <div className="bg-emerald-100 text-emerald-800 px-4 py-2 rounded-xl text-xs font-sans font-bold uppercase tracking-wider flex items-center gap-1.5 border border-emerald-200">
                <ShieldCheck className="w-4 h-4" /> All Safe!
              </div>
            ) : (
              <div className="text-xs text-gray-400 font-sans font-semibold">
                {completedIds.length} of {CHECKLIST_ITEMS.length} done
              </div>
            )}
            <button
              onClick={resetChecklist}
              className="p-2 text-gray-400 hover:text-red-700 hover:bg-red-50 rounded-xl transition-all cursor-pointer border border-transparent hover:border-red-200/50"
              title="Reset Checklist Progress"
              id="btn-reset-checklist"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Checklist items list */}
      <div className="p-8 md:p-12 divide-y divide-[#1A1A1A]/10 space-y-12">
        <div className="space-y-8">
          {CHECKLIST_ITEMS.map((item) => {
            const isCompleted = completedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className={`group flex flex-col md:flex-row items-start gap-6 p-6 rounded-2xl border transition-all duration-300 ${
                  isCompleted
                    ? "bg-emerald-50/30 border-emerald-100/60 shadow-sm"
                    : "bg-white border-gray-100 hover:border-gray-200 hover:shadow-sm"
                }`}
                id={`checklist-card-${item.id}`}
              >
                {/* Large Accessible Checkbox Trigger */}
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className={`p-3 rounded-2xl cursor-pointer transition-all shrink-0 ${
                    isCompleted
                      ? "bg-emerald-600 text-white shadow-md hover:bg-emerald-700"
                      : "bg-gray-100 text-gray-400 hover:bg-emerald-50 hover:text-emerald-700 border-2 border-gray-200 hover:border-emerald-300"
                  }`}
                  aria-label={isCompleted ? "Mark as incomplete" : "Mark as complete"}
                  id={`btn-check-item-${item.id}`}
                >
                  {isCompleted ? (
                    <CheckSquare className="w-8 h-8" />
                  ) : (
                    <Square className="w-8 h-8" />
                  )}
                </button>

                {/* Info and action */}
                <div className="flex-1 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4
                        className={`text-2xl font-bold font-serif leading-tight transition-all ${
                          isCompleted ? "text-gray-400 line-through" : "text-gray-900"
                        }`}
                      >
                        {item.title}
                      </h4>
                      <span className="inline-block text-[11px] font-sans font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                        {item.simplified}
                      </span>
                    </div>
                    <p className={`text-base font-serif leading-relaxed transition-all ${
                      isCompleted ? "text-gray-400" : "text-gray-700"
                    }`}>
                      {item.explanation}
                    </p>
                  </div>

                  {/* Direct Tutorial / Section Guide Link */}
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => onNavigate(item.targetTab, item.tutorialId)}
                      className="inline-flex items-center gap-2 text-sm font-sans font-bold uppercase tracking-widest text-emerald-800 hover:text-emerald-900 transition-all cursor-pointer group-hover:translate-x-1 duration-200"
                      id={`btn-goto-tutorial-${item.id}`}
                    >
                      <span>{item.actionText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Closing Warm Encouragement Card */}
        <div className="pt-10 flex flex-col md:flex-row gap-6 md:items-center text-gray-700 leading-relaxed bg-[#F5F2EB]/40 border border-[#1A1A1A]/5 p-6 rounded-2xl" id="checklist-congrats-card">
          <div className="bg-emerald-50 text-emerald-800 p-4 rounded-full self-start md:self-center">
            <BookOpen className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h5 className="font-bold font-serif text-lg text-gray-900">
              Safety is a Journey, Not a Race
            </h5>
            <p className="text-sm text-gray-600">
              Practice makes permanent! If you feel confused about a scam message or pop-up warning, simply visit this safe dashboard to lookup domains, check our answers directory, or ask your safety assistant questions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
