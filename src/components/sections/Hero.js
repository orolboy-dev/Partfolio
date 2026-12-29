import React, { useState } from "react";
import { ArrowDownRight, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { profileData } from "../../data/profile";
import { Button } from "../ui/Button";

export function Hero() {
  const { t } = useLanguage();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [avatarMissing, setAvatarMissing] = useState(false);

  const handleMouseMove = (e) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({
      x: Number((normX * 8).toFixed(2)),
      y: Number((normY * 6).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p
              style={{ animationDelay: "60ms" }}
              className="animate-hero-fade font-mono-code text-xs sm:text-sm uppercase tracking-[0.2em] text-[#CCFF6E]"
            >
              {t.hero.greeting}
            </p>

            <h1
              style={{ animationDelay: "140ms" }}
              className="animate-hero-fade mt-3 font-display text-4xl font-bold tracking-tight text-[#F2F7F4] sm:text-5xl lg:text-6xl"
            >
              {t.hero.name}
            </h1>

            <p
              style={{ animationDelay: "220ms" }}
              className="animate-hero-fade mt-2 font-display text-xl font-semibold text-[#94B5A4] sm:text-2xl"
            >
              {t.hero.role}
            </p>

            <p
              style={{ animationDelay: "300ms" }}
              className="animate-hero-fade mt-5 max-w-xl text-base leading-relaxed text-[#B4C4BA] sm:text-lg"
            >
              {t.hero.description}
            </p>

            <div
              style={{ animationDelay: "380ms" }}
              className="animate-hero-fade mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Button
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("projects");
                }}
                variant="primary"
              >
                <span>{t.hero.viewProjects}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("contact");
                }}
                variant="secondary"
              >
                <Mail className="h-4 w-4 text-[#CCFF6E]" aria-hidden="true" />
                <span>{t.hero.contactMe}</span>
              </Button>
            </div>

            <div
              style={{ animationDelay: "460ms" }}
              className="animate-hero-fade mt-7 flex items-center gap-3"
            >
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.hero.githubLabel}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#214C38] bg-[#15211A]/90 text-[#C6D4CC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CCFF6E]/50 hover:text-[#CCFF6E]"
              >
                <Github className="h-5 w-5" aria-hidden="true" />
              </a>

              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.hero.linkedinLabel}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#214C38] bg-[#15211A]/90 text-[#C6D4CC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CCFF6E]/50 hover:text-[#CCFF6E]"
              >
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div
            style={{ animationDelay: "240ms" }}
            className="animate-hero-fade relative mx-auto w-full max-w-sm sm:max-w-md lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-3xl bg-[#214C38]/50 blur-2xl"
            />

            <div
              style={{
                transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
              }}
              className="relative rounded-3xl border border-[#214C38] bg-gradient-to-b from-[#1A2B22]/90 to-[#101713]/95 p-3 transition-transform duration-200 ease-out shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#131D17]">
                {!avatarMissing ? (
                  <img
                    src={profileData.avatarSrc}
                    alt={t.hero.avatarAlt}
                    onError={() => setAvatarMissing(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                    <span className="font-mono-code text-xs uppercase tracking-widest text-[#CCFF6E]">
                      {profileData.avatarSrc}
                    </span>
                    <span className="font-display text-xl font-bold text-[#F2F7F4]">
                      {profileData.fullName}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between rounded-xl border border-[#214C38]/80 bg-[#101713]/85 px-3.5 py-2.5">
                <span className="inline-flex items-center gap-2 font-mono-code text-xs font-medium text-[#CCFF6E]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.hero.badge}</span>
                </span>
                <span className="h-2 w-2 rounded-full bg-[#CCFF6E]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}