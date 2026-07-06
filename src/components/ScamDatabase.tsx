/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Search, Plus, AlertCircle, CheckCircle2, ShieldAlert, Loader2, Globe, ShieldCheck } from "lucide-react";
import { ScamDomain } from "../types";

export default function ScamDatabase() {
  const [scamList, setScamList] = useState<ScamDomain[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [checkDomain, setCheckDomain] = useState("");
  const [checkResult, setCheckResult] = useState<{ safe: boolean; reason: string; details?: ScamDomain } | null>(null);
  const [checking, setChecking] = useState(false);

  // Form for reporting
  const [reportDomain, setReportDomain] = useState("");
  const [reportType, setReportType] = useState("Phishing");
  const [reportDesc, setReportDesc] = useState("");
  const [reporting, setReporting] = useState(false);
  const [reportSuccess, setReportSuccess] = useState(false);

  // Load known database
  const fetchScams = async (q = "") => {
    try {
      const res = await fetch(`/api/scam-database/search?q=${encodeURIComponent(q)}`);
      if (res.ok) {
        const data = await res.ok ? await res.json() : [];
        setScamList(data);
      }
    } catch (err) {
      console.error("Failed to fetch scam list:", err);
    }
  };

  useEffect(() => {
    fetchScams();
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);
    fetchScams(val);
  };

  const handleCheckAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkDomain.trim()) return;

    setChecking(true);
    setCheckResult(null);

    try {
      const res = await fetch(`/api/scam-database/check?domain=${encodeURIComponent(checkDomain)}`);
      if (res.ok) {
        const data = await res.json();
        setCheckResult(data);
      } else {
        throw new Error("Unable to verify address.");
      }
    } catch (err) {
      setCheckResult({
        safe: true,
        reason: "Unable to reach the check system. Please stay careful anyway!"
      });
    } finally {
      setChecking(false);
    }
  };

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportDomain.trim()) return;

    setReporting(true);
    setReportSuccess(false);

    try {
      const res = await fetch("/api/scam-database/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          domain: reportDomain,
          carrierType: reportType,
          description: reportDesc
        })
      });

      if (res.ok) {
        setReportSuccess(true);
        setReportDomain("");
        setReportDesc("");
        // Refresh the database
        fetchScams(searchQuery);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setReporting(false);
    }
  };

  return (
    <div className="space-y-12" id="scam-database-section">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h3 className="text-3xl font-extrabold text-gray-950 tracking-tight">
          Community Scam Lookup & Reporting Tool
        </h3>
        <p className="text-lg text-gray-600 leading-relaxed">
          Check if a web address is a known trick, search our community safety database, or report a suspicious address you received to safeguard others.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Quick Check & Search List */}
        <div className="lg:col-span-7 space-y-8">
          {/* 1. CHECK SINGLE ADDRESS */}
          <div className="bg-[#F5F2EB] rounded-3xl border border-[#1A1A1A]/10 p-6 md:p-8 space-y-6" id="check-address-box">
            <h4 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Globe className="w-5 h-5 text-emerald-800" />
              Check a Web Address Before Visiting
            </h4>
            <p className="text-sm text-gray-600">
              Got a link in an email or text message? Paste it below to instantly check if it is flagged in our database.
            </p>

            <form onSubmit={handleCheckAddress} className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={checkDomain}
                onChange={(e) => setCheckDomain(e.target.value)}
                placeholder="Example: netflix-payment-update.xyz"
                className="flex-1 min-w-0 w-full bg-white border border-[#1A1A1A]/15 rounded-xl px-4 py-3 font-sans text-base focus:outline-none focus:border-[#1A1A1A]"
                id="txt-check-domain"
              />
              <button
                type="submit"
                disabled={checking || !checkDomain.trim()}
                className="bg-[#1A1A1A] hover:bg-gray-800 text-white font-bold px-6 py-3 rounded-xl text-sm uppercase tracking-wider transition-all cursor-pointer disabled:bg-gray-300 disabled:cursor-not-allowed shrink-0 w-full sm:w-auto"
                id="btn-submit-check"
              >
                {checking ? <Loader2 className="w-4 h-4 animate-spin" /> : "Verify Address"}
              </button>
            </form>

            {checkResult && (
              <div
                className={`p-5 rounded-2xl border flex items-start gap-4 animate-fade-in ${
                  checkResult.safe
                    ? "bg-emerald-50 border-emerald-100 text-emerald-950"
                    : "bg-red-50 border-red-100 text-red-950"
                }`}
                id="check-result-display"
              >
                <div className="mt-0.5">
                  {checkResult.safe ? (
                    <ShieldCheck className="w-6 h-6 text-emerald-700 shrink-0" />
                  ) : (
                    <ShieldAlert className="w-6 h-6 text-red-700 shrink-0" />
                  )}
                </div>
                <div className="space-y-1">
                  <h5 className="font-bold text-base">
                    {checkResult.safe ? "Address looks clear!" : "🚨 Danger: Suspicious Website Flagged!"}
                  </h5>
                  <p className="text-sm opacity-90 leading-relaxed">
                    {checkResult.reason}
                  </p>
                  {checkResult.details && (
                    <div className="mt-2 text-xs opacity-75 space-y-0.5 border-t border-red-200/50 pt-2">
                      <p><strong>Scam Category:</strong> {checkResult.details.carrierType}</p>
                      <p><strong>Description:</strong> {checkResult.details.description}</p>
                      <p><strong>Reported Date:</strong> {checkResult.details.reportedAt}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 2. REAL-TIME SEARCH */}
          <div className="bg-white rounded-3xl border border-[#1A1A1A]/10 p-6 md:p-8 space-y-6" id="search-scams-box">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h4 className="text-xl font-bold text-gray-900">
                Browse Known Threat Database
              </h4>
              <div className="relative max-w-xs w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="Search scam sites..."
                  className="w-full bg-gray-50 border border-[#1A1A1A]/10 pl-9 pr-3 py-2 rounded-xl text-sm focus:outline-none focus:border-[#1A1A1A]"
                  id="txt-search-scam-db"
                />
              </div>
            </div>

            <div className="overflow-hidden border border-[#1A1A1A]/10 rounded-2xl">
              <div className="max-h-96 overflow-y-auto divide-y divide-[#1A1A1A]/5">
                {scamList.length === 0 ? (
                  <div className="p-8 text-center text-gray-500 text-sm">
                    No matching flagged websites found.
                  </div>
                ) : (
                  scamList.map((item) => (
                    <div key={item.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white hover:bg-gray-50 transition-colors">
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono font-bold text-gray-900 text-base break-all">
                            {item.domain}
                          </span>
                          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-red-100 text-red-800">
                            {item.carrierType}
                          </span>
                          {item.status === "pending" && (
                            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                              Community Pending Verification
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">
                          {item.description}
                        </p>
                      </div>
                      <div className="text-right text-xs text-gray-400 shrink-0 font-sans">
                        Reported: {item.reportedAt}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
            <p className="text-xs text-gray-400 text-center">
              Our index includes community submissions. Verified threats are flagged immediately.
            </p>
          </div>
        </div>

        {/* Right Column: Reporting Form */}
        <div className="lg:col-span-5">
          <div className="bg-[#1A1A1A] text-white rounded-3xl p-8 space-y-6" id="report-form-box">
            <div className="space-y-2">
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-white/50 block">
                Flag suspicious content
              </span>
              <h4 className="text-2xl font-bold font-serif">
                Help Us Protect Others
              </h4>
              <p className="text-sm text-white/70 leading-relaxed">
                If you received a scary text message, an email with a strange link, or saw a nasty virus pop-up warning, report it below so we can flag the address.
              </p>
            </div>

            <form onSubmit={handleReportSubmit} className="space-y-4" id="frm-report-scam">
              <div className="space-y-1.5">
                <label className="text-xs font-sans font-bold uppercase tracking-wider text-white/60 block" htmlFor="txt-report-domain">
                  Web Address / Link (or Sender Name)
                </label>
                <input
                  type="text"
                  required
                  value={reportDomain}
                  onChange={(e) => setReportDomain(e.target.value)}
                  placeholder="Example: parcel-delivery-security.com"
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 font-sans text-base text-white placeholder-white/40 focus:outline-none focus:border-white focus:bg-white/15"
                  id="txt-report-domain"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-sans font-bold uppercase tracking-wider text-white/60 block" htmlFor="sel-report-type">
                  Type of Trick or Scam
                </label>
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  className="w-full bg-[#1A1A1A] border border-white/20 rounded-xl px-4 py-3 font-sans text-base text-white focus:outline-none focus:border-white"
                  id="sel-report-type"
                >
                  <option value="Phishing">Fake Message (Phishing) - pretending to be bank/delivery</option>
                  <option value="Fake Tech Support">Fake virus warning / pop-up ad support</option>
                  <option value="Fake Prize Scam">Fake award / gift card offer</option>
                  <option value="Malware Link">Infection link / file download</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-sans font-bold uppercase tracking-wider text-white/60 block" htmlFor="txt-report-desc">
                  Short Description (What happened?)
                </label>
                <textarea
                  value={reportDesc}
                  onChange={(e) => setReportDesc(e.target.value)}
                  placeholder="Example: I got a text saying I won a free tablet and I need to pay $2 shipping..."
                  rows={3}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 font-sans text-base text-white placeholder-white/40 focus:outline-none focus:border-white focus:bg-white/15"
                  id="txt-report-desc"
                />
              </div>

              <button
                type="submit"
                disabled={reporting || !reportDomain.trim()}
                className="w-full py-4 bg-white text-[#1A1A1A] font-sans font-bold uppercase tracking-widest rounded-xl hover:bg-gray-100 transition-all cursor-pointer text-sm flex items-center justify-center gap-2"
                id="btn-report-submit"
              >
                {reporting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                  </>
                ) : (
                  "Submit Report"
                )}
              </button>
            </form>

            {reportSuccess && (
              <div className="bg-emerald-800/40 border border-emerald-500/30 rounded-2xl p-4 flex items-start gap-3 animate-fade-in text-emerald-100" id="report-success-alert">
                <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-emerald-300" />
                <div className="text-xs space-y-1">
                  <p className="font-bold text-white">Report Successfully Received!</p>
                  <p>Thank you for contributing. We've added this address to our community threat verification queue.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
