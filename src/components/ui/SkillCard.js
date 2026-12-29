import React from "react";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiReactrouter,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiGit,
  SiGithub,
  SiPostman,
} from "react-icons/si";
import { FaCode } from "react-icons/fa";

const BRAND_ICON_MAP = {
  html: SiHtml5,
  css: SiCss,
  javascript: SiJavascript,
  react: SiReact,
  router: SiReactrouter,
  tailwind: SiTailwindcss,
  nodejs: SiNodedotjs,
  express: SiExpress,
  git: SiGit,
  github: SiGithub,
  postman: SiPostman,
};

export function SkillCard({ name, iconKey, category = "" }) {
  const IconComponent = BRAND_ICON_MAP[iconKey] || FaCode;

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-[#214C38]/80 bg-gradient-to-br from-[#16231B]/90 via-[#121C16]/90 to-[#0E1511]/95 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#CCFF6E]/55 hover:shadow-[0_14px_34px_-10px_rgba(204,255,110,0.22)]">
      {/* Yuqori o'ng burchakdagi nozik nur effekti */}
      <div
        aria-hidden="true"
        className="pointer-events-none -right-8 -top-8 absolute h-20 w-20 rounded-full bg-[#CCFF6E]/0 blur-xl transition-all duration-300 group-hover:bg-[#CCFF6E]/15"
      />

      <div className="relative flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#265640] bg-[#0E1511] text-[#CCFF6E] shadow-inner transition-all duration-300 group-hover:scale-105 group-hover:border-[#CCFF6E]/70 group-hover:bg-[#CCFF6E]/10">
            <IconComponent className="h-5 w-5" aria-hidden="true" />
          </div>

          <div className="min-w-0">
            <span className="block truncate text-sm font-semibold tracking-tight text-[#F2F7F4] transition-colors duration-200 group-hover:text-white sm:text-base">
              {name}
            </span>
            {category && (
              <span className="mt-0.5 block font-mono-code text-[11px] uppercase tracking-wider text-[#7D9387] transition-colors group-hover:text-[#A9C2B4]">
                {category}
              </span>
            )}
          </div>
        </div>

        {/* O'ng tarafdagi kichik status chizig'i */}
        <span
          aria-hidden="true"
          className="h-2 w-2 shrink-0 rounded-full bg-[#2B5C45] transition-all duration-300 group-hover:scale-125 group-hover:bg-[#CCFF6E] group-hover:shadow-[0_0_10px_#CCFF6E]"
        />
      </div>
    </div>
  );
}