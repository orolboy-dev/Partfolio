import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { profileData } from "../../data/profile";
import { LanguageSwitcher } from "./LanguageSwitcher";

const NAV_ITEMS = [
  { id: "home", key: "home" },
  { id: "about", key: "about" },
  { id: "skills", key: "skills" },
  { id: "projects", key: "projects" },
  { id: "certificates", key: "certificates" },
  { id: "contact", key: "contact" },
];

export function Navbar() {
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);

      const scrollPosition = window.scrollY + 140;
      let currentId = "home";

      for (const item of NAV_ITEMS) {
        const element = document.getElementById(item.id);
        if (element && element.offsetTop <= scrollPosition) {
          currentId = item.id;
        }
      }

      setActiveSection(currentId);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "border-b border-[#214C38]/70 bg-[#101713]/85 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.28)]"
          : "border-b border-transparent bg-[#101713]/65 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("home");
          }}
          className="group inline-flex items-center gap-2 font-mono-code text-lg font-bold tracking-tight text-[#F2F7F4] transition-colors hover:text-[#CCFF6E]"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-[#CCFF6E] transition-transform duration-200 group-hover:scale-125" />
          <span>{profileData.logoText}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex md:items-center md:gap-1 lg:gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? "page" : undefined}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[#CCFF6E]"
                    : "text-[#C6D4CC] hover:text-[#F2F7F4]"
                }`}
              >
                {t.nav[item.key]}
                <span
                  className={`absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-[#CCFF6E] transition-all duration-200 ${
                    isActive
                      ? "opacity-100 scale-x-100"
                      : "opacity-0 scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden md:flex md:items-center">
          <LanguageSwitcher />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#214C38] bg-[#101713]/90 text-[#F2F7F4] transition-colors hover:border-[#CCFF6E]/50 hover:text-[#CCFF6E]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#214C38]/70 bg-[#101713]/95 backdrop-blur-md md:hidden">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-6xl flex-col space-y-1 px-4 py-3"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#214C38]/60 text-[#CCFF6E]"
                      : "text-[#C6D4CC] hover:bg-[#214C38]/30 hover:text-[#F2F7F4]"
                  }`}
                >
                  {t.nav[item.key]}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}