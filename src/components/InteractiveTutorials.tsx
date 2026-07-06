/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { PRIVACY_TUTORIALS } from "../data";
import { CheckCircle2, ArrowRight, ShieldCheck, HelpCircle, Lock, AlertTriangle, Eye, EyeOff } from "lucide-react";

export default function InteractiveTutorials({ initialTutorialId }: { initialTutorialId?: string }) {
  const [activeTutorialIdx, setActiveTutorialIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [interactiveState, setInteractiveState] = useState<any>({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (initialTutorialId) {
      const foundIdx = PRIVACY_TUTORIALS.findIndex((t) => t.id === initialTutorialId);
      if (foundIdx !== -1) {
        setActiveTutorialIdx(foundIdx);
        setStepIdx(0);
        setShowSuccess(false);
        setInteractiveState({});
      }
    }
  }, [initialTutorialId]);

  const activeTutorial = PRIVACY_TUTORIALS[activeTutorialIdx];
  const activeStep = activeTutorial.steps[stepIdx];

  // Reset step states when changing tutorial or step
  const handleNextStep = () => {
    if (stepIdx < activeTutorial.steps.length - 1) {
      setStepIdx(stepIdx + 1);
      setShowSuccess(false);
      setInteractiveState({});
    } else {
      // Completed tutorial
      setScore((prev) => prev + 10);
      setShowSuccess(true);
    }
  };

  const handleReset = () => {
    setStepIdx(0);
    setShowSuccess(false);
    setInteractiveState({});
  };

  const selectTutorial = (idx: number) => {
    setActiveTutorialIdx(idx);
    setStepIdx(0);
    setShowSuccess(false);
    setInteractiveState({});
  };

  // Interaction handlers
  const handleLockClick = () => {
    if (activeTutorial.id === "web-lock" && stepIdx === 0) {
      setInteractiveState({ lockClicked: true });
      setShowSuccess(true);
    }
  };

  const handleApproveReject = (approved: boolean) => {
    if (activeTutorial.id === "web-lock" && stepIdx === 1) {
      if (!approved) {
        // "your-baank-alert.com" has typo, rejecting is correct
        setInteractiveState({ answered: "rejected", correct: true });
        setShowSuccess(true);
      } else {
        setInteractiveState({ answered: "approved", correct: false });
      }
    }
  };

  const handlePopupCloseX = () => {
    if (activeTutorial.id === "popup-navigator" && stepIdx === 0) {
      setInteractiveState({ closedSafely: true });
      setShowSuccess(true);
    }
  };

  const handleWrongButtonClick = () => {
    if (activeTutorial.id === "popup-navigator") {
      setInteractiveState({ clickedDanger: true });
    }
  };

  const handleCloseTab = () => {
    if (activeTutorial.id === "popup-navigator" && stepIdx === 1) {
      setInteractiveState({ tabClosed: true });
      setShowSuccess(true);
    }
  };

  const handlePasswordChange = (val: string) => {
    if (activeTutorial.id === "password-builder") {
      const parts = val.split("-").filter(p => p.trim().length > 2);
      const score = Math.min(100, parts.length * 35);
      setInteractiveState({ password: val, strengthScore: score });

      if (parts.length >= 3) {
        setShowSuccess(true);
      } else {
        setShowSuccess(false);
      }
    }
  };

  return (
    <div className="bg-[#FDFCF7] rounded-3xl border border-[#1A1A1A]/10 overflow-hidden" id="interactive-tutorials-container">
      {/* Tabs / Selectors */}
      <div className="border-b border-[#1A1A1A]/10 bg-[#F5F2EB] p-4 flex flex-wrap gap-2 justify-center">
        {PRIVACY_TUTORIALS.map((tut, idx) => (
          <button
            key={tut.id}
            onClick={() => selectTutorial(idx)}
            className={`px-6 py-3 rounded-full text-sm font-sans font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTutorialIdx === idx
                ? "bg-[#1A1A1A] text-white"
                : "bg-white text-[#1A1A1A]/60 hover:text-[#1A1A1A] border border-[#1A1A1A]/10"
            }`}
            id={`btn-select-tutorial-${tut.id}`}
          >
            {tut.title.split(" (")[0]}
          </button>
        ))}
      </div>

      <div className="p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side: Instructions & Steps indicator */}
        <div className="lg:col-span-5 space-y-6">
          <div className="font-sans text-xs font-bold text-[#D97706] uppercase tracking-widest">
            Lesson {activeTutorialIdx + 1} of {PRIVACY_TUTORIALS.length}
          </div>
          <h3 className="text-3xl md:text-4xl font-serif text-[#1A1A1A] leading-tight">
            {activeTutorial.title}
          </h3>
          <p className="text-lg font-serif italic text-gray-600">
            {activeTutorial.description}
          </p>

          <div className="space-y-4 pt-4 border-t border-[#1A1A1A]/10">
            <h4 className="font-sans text-xs font-bold text-gray-400 uppercase tracking-widest">
              Lesson Progress: Step {stepIdx + 1} of {activeTutorial.steps.length}
            </h4>
            <div className="flex gap-2">
              {activeTutorial.steps.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                    idx <= stepIdx ? "bg-emerald-700" : "bg-gray-200"
                  }`}
                />
              ))}
            </div>

            <div className="bg-[#F5F2EB] rounded-2xl p-6 border border-[#1A1A1A]/5 space-y-3">
              <h5 className="font-sans text-sm font-bold text-gray-900 uppercase">
                {activeStep.title}
              </h5>
              <p className="text-[#4A4A4A] text-base leading-relaxed">
                {activeStep.description}
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Mock-up Environment */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="w-full bg-[#F5F2EB] rounded-3xl border border-[#1A1A1A]/15 overflow-hidden shadow-sm p-4 md:p-6 flex flex-col justify-between min-h-[400px]">
            {/* Window header */}
            <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-4 mb-6">
              <div className="flex gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-red-400 inline-block"></span>
                <span className="w-3.5 h-3.5 rounded-full bg-yellow-400 inline-block"></span>
                <span className="w-3.5 h-3.5 rounded-full bg-green-400 inline-block"></span>
              </div>
              <div className="font-sans text-xs text-gray-400 font-semibold tracking-wider uppercase">
                Practice Screen Sandbox (Safe Mode)
              </div>
            </div>

            {/* Simulated Interactive Stage based on active tutorial and step */}
            <div className="flex-1 flex flex-col justify-center items-center py-4 w-full">
              {/* LOCK LESSON: STEP 1 */}
              {activeTutorial.id === "web-lock" && stepIdx === 0 && (
                <div className="w-full space-y-8 text-center">
                  <p className="text-sm font-sans text-gray-500 italic">
                    Below is a fake Address Bar. Find the padlock and tap it!
                  </p>
                  <div className="bg-white border-2 border-[#1A1A1A]/15 rounded-xl p-3 sm:px-4 sm:py-3 max-w-md mx-auto flex items-center justify-between shadow-inner gap-2">
                    <button
                      type="button"
                      onClick={handleLockClick}
                      className={`p-2 rounded-lg cursor-pointer transition-all ${
                        interactiveState.lockClicked
                          ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                          : "bg-gray-100 text-gray-400 hover:text-gray-950 hover:bg-gray-200 border border-gray-200"
                      }`}
                      id="simulated-padlock-btn"
                    >
                      <Lock className={`w-5 h-5 sm:w-6 sm:h-6 ${interactiveState.lockClicked ? "fill-emerald-800" : ""}`} />
                    </button>
                    <span className="font-sans font-medium text-gray-800 text-xs sm:text-base md:text-lg flex-1 text-left px-1 sm:px-4 select-none break-all">
                      https://your-online-bank.com
                    </span>
                    <span className="text-[10px] sm:text-xs font-sans text-emerald-700 bg-emerald-50 px-2 sm:px-2.5 py-1 rounded-full font-bold shrink-0">
                      {interactiveState.lockClicked ? "🔒 SECURE" : "CHECK LOCK"}
                    </span>
                  </div>

                  {interactiveState.lockClicked && (
                    <div className="animate-fade-in text-emerald-800 bg-emerald-50 border border-emerald-100 p-4 rounded-2xl max-w-md mx-auto text-sm">
                      <strong>✨ Success!</strong> You clicked the padlock. This proves the conversation between you and your bank's computer is fully encrypted and private.
                    </div>
                  )}
                </div>
              )}

              {/* LOCK LESSON: STEP 2 */}
              {activeTutorial.id === "web-lock" && stepIdx === 1 && (
                <div className="w-full space-y-6 text-center">
                  <p className="text-sm font-sans text-gray-500 italic">
                    Is this website address spelled perfectly? Or is it a scam trick?
                  </p>

                  <div className="bg-white border-2 border-red-200 rounded-xl px-4 py-4 max-w-md mx-auto space-y-2 shadow-inner">
                    <div className="flex items-center gap-2 justify-center text-red-600">
                      <AlertTriangle className="w-5 h-5" />
                      <span className="text-xs font-sans font-bold uppercase tracking-wider">Unverified Website</span>
                    </div>
                    <div className="font-mono text-xl text-red-700 font-bold tracking-tight select-none border-t border-b border-gray-100 py-2 bg-red-50/20">
                      your-baank-alert.com
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-center gap-3 w-full max-w-sm mx-auto">
                    <button
                      onClick={() => handleApproveReject(true)}
                      className={`px-4 py-3 rounded-xl font-sans font-bold cursor-pointer transition-all text-sm sm:text-base ${
                        interactiveState.answered === "approved"
                          ? "bg-red-200 text-red-800 border border-red-300"
                          : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                      }`}
                      id="btn-approve-scam"
                    >
                      👍 Looks Real to Me
                    </button>
                    <button
                      onClick={() => handleApproveReject(false)}
                      className={`px-4 py-3 rounded-xl font-sans font-bold cursor-pointer transition-all text-sm sm:text-base ${
                        interactiveState.answered === "rejected"
                          ? "bg-emerald-600 text-white"
                          : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                      }`}
                      id="btn-reject-scam"
                    >
                      🚨 Reject: It has a Typo!
                    </button>
                  </div>

                  {interactiveState.answered === "approved" && (
                    <div className="text-red-800 bg-red-50 border border-red-100 p-4 rounded-2xl max-w-md mx-auto text-sm">
                      <strong>⚠️ Watch Out!</strong> Look closely: bank is spelled with two 'a's (<strong>baank</strong>). That's a sneaky trick scammers use to pretend to be your bank! Try clicking "Reject: It has a Typo!" instead.
                    </div>
                  )}

                  {interactiveState.answered === "rejected" && (
                    <div className="text-emerald-800 bg-emerald-50 border border-emerald-100 p-4 rounded-2xl max-w-md mx-auto text-sm">
                      <strong>✨ Brilliant!</strong> You caught the sneaky double 'a' in "baank"! Scammers rely on us being too busy to read. You saved yourself from a phishing scam.
                    </div>
                  )}
                </div>
              )}

              {/* POP-UP NAVIGATOR: STEP 1 */}
              {activeTutorial.id === "popup-navigator" && stepIdx === 0 && (
                <div className="w-full space-y-6 relative flex flex-col items-center">
                  <p className="text-sm font-sans text-gray-500 italic">
                    A loud scam window popped up on your screen. Defeat it safely!
                  </p>

                  <div className="bg-[#FFF5F5] border-3 border-red-500 rounded-2xl p-6 max-w-md w-full shadow-lg relative space-y-4">
                    {/* The Safe "X" button */}
                    <button
                      onClick={handlePopupCloseX}
                      className="absolute top-3 right-3 bg-red-100 hover:bg-red-200 text-red-800 font-bold rounded-lg w-8 h-8 flex items-center justify-center border border-red-300 shadow-sm cursor-pointer transition-all"
                      title="Safely Close This Box"
                      id="btn-safe-close-x"
                    >
                      ✕
                    </button>

                    <div className="flex items-center gap-3 text-red-700 font-bold text-lg">
                      <AlertTriangle className="w-7 h-7 shrink-0 animate-bounce" />
                      <span>WARNING: 13 VIRUSES FOUND!</span>
                    </div>

                    <p className="text-sm text-gray-700 font-sans leading-relaxed">
                      Your files will be deleted in <strong>1 minute</strong> if you do not repair the device immediately!
                    </p>

                    <div className="space-y-2 pt-2">
                      <button
                        onClick={handleWrongButtonClick}
                        className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-xl shadow hover:bg-blue-700 cursor-pointer transition-all text-sm"
                        id="btn-danger-repair"
                      >
                        ⚠️ Click Here to Repair (DANGEROUS)
                      </button>
                      <button
                        onClick={handleWrongButtonClick}
                        className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-xl shadow hover:bg-green-700 cursor-pointer transition-all text-sm"
                        id="btn-danger-ok"
                      >
                        OK (DANGEROUS)
                      </button>
                    </div>
                  </div>

                  {interactiveState.clickedDanger && (
                    <div className="text-red-800 bg-red-50 border border-red-100 p-4 rounded-2xl max-w-md mx-auto text-sm">
                      <strong>⚠️ Careful!</strong> Clicking the big "Repair" or "OK" buttons is exactly what the scammers want. They try to trick you into downloading bad programs. Look for the small, safe <strong>"✕" button</strong> at the very top-right corner of the red alert box to close it!
                    </div>
                  )}

                  {interactiveState.closedSafely && (
                    <div className="text-emerald-800 bg-emerald-50 border border-emerald-100 p-4 rounded-2xl max-w-md mx-auto text-sm">
                      <strong>✨ Masterful!</strong> Tapping the little <strong>✕</strong> is the safest path. You closed the scary alert without giving it permission to run!
                    </div>
                  )}
                </div>
              )}

              {/* POP-UP NAVIGATOR: STEP 2 */}
              {activeTutorial.id === "popup-navigator" && stepIdx === 1 && (
                <div className="w-full space-y-6 text-center">
                  <p className="text-sm font-sans text-gray-500 italic">
                    The popup says: "Call Support: 1-800-555-0199". Escape the page entirely!
                  </p>

                  <div className="bg-white border-2 border-amber-200 rounded-2xl p-6 max-w-md mx-auto space-y-4 shadow-md">
                    <h5 className="font-bold text-gray-900 text-lg">⚠️ Stuck Browser Session</h5>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Sometimes scammers write code that blocks you from closing the popup normally. Do not panic! You can just exit the browser tab.
                    </p>

                    <button
                      onClick={handleCloseTab}
                      className="w-full bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-md hover:bg-emerald-700 transition-all cursor-pointer text-base"
                      id="btn-close-tab-practice"
                    >
                      🚪 Exit Website & Close Browser Tab
                    </button>
                  </div>

                  {interactiveState.tabClosed && (
                    <div className="text-emerald-800 bg-emerald-50 border border-emerald-100 p-4 rounded-2xl max-w-md mx-auto text-sm">
                      <strong>✨ Spectacular!</strong> You safely abandoned the bad page. By exiting, you stopped the scammer in their tracks. Your system is perfectly secure.
                    </div>
                  )}
                </div>
              )}

              {/* PASSWORD BUILDER */}
              {activeTutorial.id === "password-builder" && (
                <div className="w-full space-y-6 text-center max-w-md">
                  <p className="text-sm font-sans text-gray-500 italic">
                    Create a password using 3 random words joined by dashes (e.g. <strong>apple-blue-guitar</strong>)
                  </p>

                  <div className="space-y-4">
                    <input
                      type="text"
                      value={interactiveState.password || ""}
                      onChange={(e) => handlePasswordChange(e.target.value)}
                      placeholder="Type your three-word password..."
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 text-center text-lg font-mono focus:border-emerald-700 focus:outline-none shadow-inner"
                      id="txt-password-builder"
                    />

                    {/* Simple Strength Meter */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-sans text-gray-500">
                        <span>Strength Meter:</span>
                        <span className="font-bold uppercase tracking-wider">
                          {interactiveState.strengthScore >= 100
                            ? "💪 Extremely Strong"
                            : interactiveState.strengthScore >= 70
                            ? "👍 Pretty Good"
                            : "⚠️ Too Weak / Needs More Words"}
                        </span>
                      </div>
                      <div className="h-2.5 w-full bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            interactiveState.strengthScore >= 100
                              ? "bg-emerald-600"
                              : interactiveState.strengthScore >= 70
                              ? "bg-yellow-500"
                              : "bg-red-500"
                          }`}
                          style={{ width: `${interactiveState.strengthScore || 10}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="text-left bg-white p-4 rounded-2xl border border-gray-100 space-y-2 text-xs text-gray-600">
                    <p className="font-bold">Why is this secure?</p>
                    <ul className="list-disc pl-4 space-y-1">
                      <li><strong>Hard for computer programs:</strong> Long passwords (15+ characters) take computers trillions of years to guess.</li>
                      <li><strong>Easy for your mind:</strong> You can easily visualize a <em>"clock-blue-teacup"</em> in your home.</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* VPN Guide Steps */}
              {activeTutorial.id === "vpn-guide" && stepIdx === 0 && (
                <div className="w-full space-y-6 text-center max-w-md">
                  <p className="text-sm font-sans text-gray-500 italic">
                    Normally, your data is exposed. Seal it inside a secure tunnel!
                  </p>

                  <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 shadow-inner space-y-4">
                    <div className="flex justify-between items-center bg-gray-50 p-3 rounded-xl border border-gray-100">
                      <span className="text-xs font-sans text-gray-500">Your Computer</span>
                      <span className="text-sm font-bold text-gray-700">➜</span>
                      <span className="text-xs font-sans text-gray-500">Public Wi-Fi</span>
                      <span className="text-sm font-bold text-gray-700">➜</span>
                      <span className="text-xs font-sans text-gray-500">Web Site</span>
                    </div>

                    <div className="relative py-8 flex items-center justify-center">
                      <div className={`absolute left-0 right-0 h-4 rounded-full transition-all duration-500 ${interactiveState.vpnSealed ? "bg-emerald-600" : "bg-red-100"}`} />
                      
                      <div className="z-10 bg-white border-2 border-gray-100 p-4 rounded-full shadow">
                        {interactiveState.vpnSealed ? (
                          <Lock className="w-8 h-8 text-emerald-600 animate-pulse" />
                        ) : (
                          <Eye className="w-8 h-8 text-red-500" />
                        )}
                      </div>
                    </div>

                    <div className="text-sm font-sans font-semibold text-gray-800">
                      {interactiveState.vpnSealed ? (
                        <span className="text-emerald-700">🔒 CONNECTION SECURE: Hiding your browsing activity!</span>
                      ) : (
                        <span className="text-red-600">⚠️ CONNECTION UNSECURED: People on the same Wi-Fi could snoop!</span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setInteractiveState({ vpnSealed: true });
                        setShowSuccess(true);
                      }}
                      className={`w-full py-3.5 rounded-xl font-sans font-bold text-sm uppercase tracking-wider transition-all cursor-pointer ${
                        interactiveState.vpnSealed
                          ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                          : "bg-[#1A1A1A] hover:bg-gray-800 text-white"
                      }`}
                      id="btn-close-vpn-tunnel"
                    >
                      {interactiveState.vpnSealed ? "🔒 Tunnel Active" : "Close Secure Tunnel"}
                    </button>
                  </div>
                </div>
              )}

              {activeTutorial.id === "vpn-guide" && stepIdx === 1 && (
                <div className="w-full space-y-6 text-center max-w-lg">
                  <p className="text-sm font-sans text-gray-500 italic">
                    Weigh the pros and cons, and check out trusted, reputable providers below:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                    <div className="bg-emerald-50/60 p-4 rounded-2xl border border-emerald-100">
                      <h6 className="font-bold text-emerald-900 text-sm mb-2 font-sans">🟢 Benefits (Why Use It)</h6>
                      <ul className="text-xs text-gray-700 space-y-2 list-disc pl-4 font-sans">
                        <li><strong>Safe Public Browsing:</strong> Shields you when browsing at cafes, hotels, or airports.</li>
                        <li><strong>Privacy Guard:</strong> Keeps your internet provider from building a list of everything you read.</li>
                      </ul>
                    </div>

                    <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-100">
                      <h6 className="font-bold text-amber-900 text-sm mb-2 font-sans">🟡 Drawbacks (The Trade-offs)</h6>
                      <ul className="text-xs text-gray-700 space-y-2 list-disc pl-4 font-sans">
                        <li><strong>Slightly Slower:</strong> Your internet has to travel through a secure, private tunnel first.</li>
                        <li><strong>Verification:</strong> Banks might ask you to type in an extra text-message security code.</li>
                      </ul>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-2xl p-4 text-left space-y-3">
                    <h6 className="font-bold text-gray-800 text-sm font-sans">🌐 Highly Trusted Safe Providers:</h6>
                    <div className="space-y-3">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-gray-50 pb-2.5">
                        <div className="space-y-0.5">
                          <strong className="text-sm text-gray-900 block font-sans">Proton VPN (Recommended Free Option)</strong>
                          <span className="text-xs text-gray-500 block leading-relaxed font-sans">Based in Switzerland. Highly private with an excellent, unlimited free plan (no ads).</span>
                        </div>
                        <a
                          href="https://protonvpn.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-3 py-1.5 rounded-lg text-xs tracking-wider uppercase transition-all shrink-0 font-sans"
                          id="link-protonvpn"
                        >
                          Visit Site ➜
                        </a>
                      </div>

                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-gray-50 pb-2.5">
                        <div className="space-y-0.5">
                          <strong className="text-sm text-gray-900 block font-sans">NordVPN (Paid Upgrade Option)</strong>
                          <span className="text-xs text-gray-500 block leading-relaxed font-sans">Extremely fast and popular paid service with a simple 1-click connection.</span>
                        </div>
                        <a
                          href="https://nordvpn.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-gray-800 hover:bg-gray-900 text-white font-bold px-3 py-1.5 rounded-lg text-xs tracking-wider uppercase transition-all shrink-0 font-sans"
                          id="link-nordvpn"
                        >
                          Visit Site ➜
                        </a>
                      </div>

                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                        <div className="space-y-0.5">
                          <strong className="text-sm text-gray-900 block font-sans">ExpressVPN (Paid Upgrade Option)</strong>
                          <span className="text-xs text-gray-500 block leading-relaxed font-sans">Very easy to use, highly private, and famous for outstanding 24/7 support.</span>
                        </div>
                        <a
                          href="https://expressvpn.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-gray-800 hover:bg-gray-900 text-white font-bold px-3 py-1.5 rounded-lg text-xs tracking-wider uppercase transition-all shrink-0 font-sans"
                          id="link-expressvpn"
                        >
                          Visit Site ➜
                        </a>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setInteractiveState({ vpnConfirmed: true });
                      setShowSuccess(true);
                    }}
                    className={`w-full py-3.5 rounded-xl font-sans font-bold text-sm uppercase tracking-wider transition-all cursor-pointer ${
                      interactiveState.vpnConfirmed
                        ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                        : "bg-[#1A1A1A] hover:bg-gray-800 text-white"
                    }`}
                    id="btn-confirm-vpn-balance"
                  >
                    {interactiveState.vpnConfirmed ? "✨ Lesson Completed!" : "I Understand the Balance"}
                  </button>
                </div>
              )}
            </div>

            {/* Success and Navigation bar */}
            <div className="border-t border-[#1A1A1A]/10 pt-4 mt-6 flex justify-between items-center">
              <button
                onClick={handleReset}
                className="text-xs font-sans font-bold uppercase tracking-wider text-gray-500 hover:text-gray-800 cursor-pointer"
                id="btn-restart-tutorial"
              >
                Restart Steps
              </button>

              {showSuccess ? (
                <button
                  onClick={handleNextStep}
                  className="bg-emerald-700 text-white font-sans font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-xl hover:bg-emerald-800 transition-all cursor-pointer flex items-center gap-2"
                  id="btn-tutorial-next"
                >
                  {stepIdx < activeTutorial.steps.length - 1 ? "Next Step" : "Complete Lesson!"}
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <span className="text-xs font-sans text-[#D97706] font-bold uppercase tracking-wider animate-pulse">
                  Perform the safe action to proceed!
                </span>
              )}
            </div>
          </div>

          {/* Celebration Box */}
          {score > 0 && showSuccess && stepIdx === activeTutorial.steps.length - 1 && (
            <div className="mt-6 w-full bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-3 shadow-sm animate-fade-in" id="celebration-badge-box">
              <div className="inline-flex p-2.5 rounded-full bg-emerald-100 text-emerald-800">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-emerald-950">You've Earned the "Safety Badge"!</h4>
              <p className="text-sm text-emerald-800 leading-relaxed">
                You successfully mastered <strong>{activeTutorial.title.split(" (")[0]}</strong>. You are practicing the exact, real-world steps to protect your personal details! Keep going!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
