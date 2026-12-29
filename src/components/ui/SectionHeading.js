import React from "react";

export function SectionHeading({ eyebrow, title, subtitle, align = "left" }) {
  const alignment =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col max-w-2xl mb-10 sm:mb-12 ${alignment}`}>
      {eyebrow && (
        <span className="font-mono-code text-xs uppercase tracking-[0.18em] text-[#CCFF6E] mb-2.5">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F2F7F4]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A7B8AE]">
          {subtitle}
        </p>
      )}
    </div>
  );
}