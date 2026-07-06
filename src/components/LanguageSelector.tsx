/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Globe, Search, Check, X } from "lucide-react";
import { LANGUAGES, getTranslation } from "../translations";

interface LanguageSelectorProps {
  currentLang: string;
  onSelectLang: (code: string) => void;
}

export default function LanguageSelector({ currentLang, onSelectLang }: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  const t = getTranslation(currentLang);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const filteredLanguages = LANGUAGES.filter((lang) => {
    const q = searchQuery.toLowerCase();
    return (
      lang.name.toLowerCase().includes(q) ||
      lang.nativeName.toLowerCase().includes(q) ||
      lang.code.toLowerCase().includes(q)
    );
  });

  const handleSelect = (code: string) => {
    // If we have translations for it, use it; otherwise fallback to English or simply trigger state
    onSelectLang(code);
    setIsOpen(false);
    setSearchQuery("");
  };

  const activeLanguage = LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[0];

  return (
    <div className="relative inline-block text-left z-50 font-sans" ref={dropdownRef} id="language-selector-wrapper">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-2 bg-white border border-[#1A1A1A]/15 hover:bg-gray-50 text-gray-800 font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm tracking-wider uppercase transition-all cursor-pointer shadow-sm"
        id="btn-trigger-language-selector"
      >
        <Globe className="w-4 h-4 text-emerald-700" />
        <span>{t.translateBtn}: {activeLanguage.nativeName}</span>
      </button>

      {isOpen && (
        <div 
          className="absolute right-0 mt-2 w-72 bg-white border border-[#1A1A1A]/10 rounded-2xl shadow-xl overflow-hidden animate-fade-in"
          id="language-dropdown-container"
        >
          {/* Header */}
          <div className="p-3 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">
              Select Language
            </span>
            <button 
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-gray-600 p-0.5 rounded-md hover:bg-gray-100"
              id="btn-close-lang-selector"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Search Box */}
          <div className="p-3 border-b border-gray-100">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchLangPlaceholder}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-emerald-700 focus:bg-white"
                id="txt-search-languages"
                autoFocus
              />
            </div>
          </div>

          {/* Language Options List */}
          <div className="max-h-60 overflow-y-auto p-1.5" id="languages-list-box">
            {filteredLanguages.length > 0 ? (
              filteredLanguages.map((lang) => {
                const isSelected = lang.code === currentLang;
                const hasFullTranslation = ["en", "es", "fr", "de", "it", "zh"].includes(lang.code);

                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => handleSelect(lang.code)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-sm transition-all cursor-pointer ${
                      isSelected
                        ? "bg-emerald-50 text-emerald-900 font-bold"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                    id={`btn-select-lang-${lang.code}`}
                  >
                    <div className="flex flex-col">
                      <span className="font-semibold">{lang.nativeName}</span>
                      <span className="text-xs text-gray-400">
                        {lang.name} {!hasFullTranslation && "(English fallback)"}
                      </span>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-emerald-700 shrink-0" />}
                  </button>
                );
              })
            ) : (
              <div className="py-6 px-4 text-center text-xs text-gray-400">
                {t.noLanguagesFound}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
