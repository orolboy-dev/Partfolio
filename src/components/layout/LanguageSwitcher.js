import React from "react";
import { Globe } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export function LanguageSwitcher({ className = "" }) {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex items-center rounded-xl border border-[#214C38] bg-[#101713]/85 p-1 ${className}`}
    >
      <Globe
        aria-hidden="true"
        className="ml-2 mr-1.5 h-3.5 w-3.5 text-[#A7B8AE]"
      />
      <button
        type="button"
        onClick={() => setLanguage("uz")}
        aria-pressed={language === "uz"}
        className={`rounded-lg px-2.5 py-1 font-mono-code text-xs font-medium transition-all duration-200 ${
          language === "uz"
            ? "bg-[#CCFF6E] text-[#101713] font-semibold"
            : "text-[#C6D4CC] hover:text-[#F2F7F4]"
        }`}
      >
        UZ
      </button>
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={`rounded-lg px-2.5 py-1 font-mono-code text-xs font-medium transition-all duration-200 ${
          language === "en"
            ? "bg-[#CCFF6E] text-[#101713] font-semibold"
            : "text-[#C6D4CC] hover:text-[#F2F7F4]"
        }`}
      >
        EN
      </button>
    </div>
  );
}