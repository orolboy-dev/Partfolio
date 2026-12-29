import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { profileData } from "../../data/profile";

export function Footer() {
  const { language, t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#214C38]/70 bg-[#101713]/90">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-display text-base font-semibold text-[#F2F7F4]">
            {profileData.fullName}
          </p>
          <p className="mt-1 text-xs sm:text-sm text-[#A7B8AE]">
            {t.footer.role} • {profileData.location[language]}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${profileData.email}`}
            aria-label="Email"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#214C38] bg-[#16211B] text-[#C6D4CC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CCFF6E]/50 hover:text-[#CCFF6E]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#214C38] bg-[#16211B] text-[#C6D4CC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CCFF6E]/50 hover:text-[#CCFF6E]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#214C38] bg-[#16211B] text-[#C6D4CC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CCFF6E]/50 hover:text-[#CCFF6E]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>

        <p className="text-xs text-[#8FA398]">
          © {currentYear} {profileData.fullName}. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}