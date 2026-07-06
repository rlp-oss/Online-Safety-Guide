/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";

export default function FooterDocs() {
  const [isOpen, setIsOpen] = useState<"none" | "eula" | "privacy" | "terms">("none");

  return (
    <footer className="mt-20 border-t border-gray-200 bg-gray-50 py-12 px-6" id="footer-docs-section">
      <div className="max-w-4xl mx-auto text-center md:text-left">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div>
            <h4 className="text-lg font-semibold text-gray-800">Rhythm Logic Publishing</h4>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">
              We make the digital world easier and safer to navigate. Our mission is to provide simple, clear, and reassuring guidance to everyone, regardless of technical background or experience.
            </p>
            <p className="mt-4 text-xs text-gray-500">
              © {new Date().getFullYear()} Rhythm Logic Publishing. All rights reserved.
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Main website:{" "}
              <a
                href="https://rlmhub.ca"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 underline font-medium hover:text-emerald-800"
              >
                https://rlmhub.ca
              </a>
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Contact us:{" "}
              <a
                href="mailto:create@rhythmlogicpublishing.com"
                className="text-emerald-700 underline font-medium hover:text-emerald-800"
              >
                create@rhythmlogicpublishing.com
              </a>
            </p>
          </div>

          <div className="flex flex-col md:items-end gap-3 justify-center text-sm">
            <h5 className="font-semibold text-gray-800 md:text-right">Legal Documents</h5>
            <div className="flex flex-wrap gap-4 md:justify-end">
              <button
                onClick={() => setIsOpen(isOpen === "eula" ? "none" : "eula")}
                className="text-emerald-700 underline hover:text-emerald-800 font-medium cursor-pointer text-sm"
                id="btn-view-eula"
              >
                End User License (EULA)
              </button>
              <button
                onClick={() => setIsOpen(isOpen === "privacy" ? "none" : "privacy")}
                className="text-emerald-700 underline hover:text-emerald-800 font-medium cursor-pointer text-sm"
                id="btn-view-privacy"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => setIsOpen(isOpen === "terms" ? "none" : "terms")}
                className="text-emerald-700 underline hover:text-emerald-800 font-medium cursor-pointer text-sm"
                id="btn-view-terms"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>

        {/* Real centered overlay modal for 100% visible reaction */}
        {isOpen !== "none" && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" id="expanded-doc-modal">
            <div className="bg-white rounded-3xl border border-gray-200 shadow-2xl max-w-2xl w-full p-6 md:p-8 relative max-h-[85vh] flex flex-col" id="expanded-doc-container">
              <button
                onClick={() => setIsOpen("none")}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 bg-gray-100 hover:bg-gray-200 w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer font-bold text-lg"
                aria-label="Close document"
                id="btn-close-doc"
              >
                ✕
              </button>

              <div className="overflow-y-auto pr-2 mt-2">
                {isOpen === "eula" && (
                  <div>
                    <h4 className="text-2xl font-serif font-bold text-gray-900 border-b pb-3 mb-4">
                      Rhythm Logic Publishing - End User License Agreement (EULA)
                    </h4>
                    <div className="text-base text-gray-700 space-y-4">
                      <p className="font-semibold">Last Updated: July 6, 2026</p>
                      <p>
                        Please read this End User License Agreement carefully before using the Online Safety Guide website or services. By using this service, you agree to the terms of this license.
                      </p>
                      <p className="font-bold text-gray-800 text-lg">1. License Grant</p>
                      <p>
                        Rhythm Logic Publishing grants you a non-exclusive, non-transferable, revocable license to access and use the Online Safety Guide for personal, informational, educational, and non-commercial purposes.
                      </p>
                      <p className="font-bold text-gray-800 text-lg">2. Restrictions</p>
                      <p>
                        You agree not to modify, reverse engineer, resell, or distribute any part of this software, content, or underlying services. The layout, visual tutorials, and simple explanations are the intellectual property of Rhythm Logic Publishing.
                      </p>
                      <p className="font-bold text-gray-800 text-lg">3. Disclaimer of Warranties</p>
                      <p>
                        This utility is provided "as is" for informational and awareness raising purposes. While we strive to provide 100% accurate online safety education, we do not warrant that our guide prevents all scams, cyber threats, or malicious actions. Use common sense when navigating websites.
                      </p>
                      <p className="font-bold text-gray-800 text-lg">4. Contact</p>
                      <p>For inquiries regarding this EULA, email us at create@rhythmlogicpublishing.com or visit https://rlmhub.ca.</p>
                    </div>
                  </div>
                )}

                {isOpen === "privacy" && (
                  <div>
                    <h4 className="text-2xl font-serif font-bold text-gray-900 border-b pb-3 mb-4">
                      Rhythm Logic Publishing - Privacy Policy
                    </h4>
                    <div className="text-base text-gray-700 space-y-4">
                      <p className="font-semibold">Last Updated: July 6, 2026</p>
                      <p>
                        At Rhythm Logic Publishing, we take your privacy extremely seriously. We want you to feel perfectly safe when using our learning platform.
                      </p>
                      <p className="font-bold text-gray-800 text-lg">1. Information We Collect</p>
                      <p>
                        We do not require any registration, logins, passwords, or personal details (such as names or birthdates) to use our safety guide. If you report a suspicious website using our reporting tool, we only store the reported web address and its category to protect other visitors. No tracking cookies or personal indicators are saved.
                      </p>
                      <p className="font-bold text-gray-800 text-lg">2. How We Use Information</p>
                      <p>
                        Reported web addresses are analyzed to build a collective pool of malicious web resources. This searchable community database helps seniors and families check if an address is flagged before visiting.
                      </p>
                      <p className="font-bold text-gray-800 text-lg">3. Third Party Services</p>
                      <p>
                        When you use our search assistant, queries are securely processed server-side using the Gemini API. Your query content is not shared with other commercial third parties, and no personal identifying information is transmitted.
                      </p>
                      <p className="font-bold text-gray-800 text-lg">4. Contact Details</p>
                      <p>If you have questions about your privacy, email create@rhythmlogicpublishing.com.</p>
                    </div>
                  </div>
                )}

                {isOpen === "terms" && (
                  <div>
                    <h4 className="text-2xl font-serif font-bold text-gray-900 border-b pb-3 mb-4">
                      Rhythm Logic Publishing - Terms of Service
                    </h4>
                    <div className="text-base text-gray-700 space-y-4">
                      <p className="font-semibold">Last Updated: July 6, 2026</p>
                      <p>
                        By visiting and utilizing the Online Safety Guide, you acknowledge and agree to comply with the terms of service of Rhythm Logic Publishing.
                      </p>
                      <p className="font-bold text-gray-800 text-lg">1. Acceptable Use</p>
                      <p>
                        You agree to use this application for positive educational and community safety purposes. You must not submit false spam reports, or attempt to exploit the search engine using malicious commands.
                      </p>
                      <p className="font-bold text-gray-800 text-lg">2. Intellectual Property</p>
                      <p>
                        All explanations, text descriptions, illustrations, CSS styling themes, interactive setting mock-ups, and layouts are the exclusive property of Rhythm Logic Publishing.
                      </p>
                      <p className="font-bold text-gray-800 text-lg">3. Modification of Services</p>
                      <p>
                        We reserve the right to upgrade, modify, or retire components of this guide, database, or API capabilities at any time.
                      </p>
                      <p>
                        For general questions, visit our website at https://rlmhub.ca or send an email to create@rhythmlogicpublishing.com.
                      </p>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end">
                <button
                  onClick={() => setIsOpen("none")}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white font-sans font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xl transition-all cursor-pointer shadow-sm"
                  id="btn-close-modal-bottom"
                >
                  I Understand
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </footer>
  );
}
