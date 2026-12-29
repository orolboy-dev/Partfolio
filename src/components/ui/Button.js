import React from "react";

export function Button({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  target,
  rel,
  className = "",
  ariaLabel,
}) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CCFF6E]/70 active:scale-[0.99] select-none";

  const variants = {
    primary:
      "bg-[#CCFF6E] text-[#101713] font-semibold hover:bg-[#d8ff8f] hover:-translate-y-0.5 shadow-[0_6px_24px_rgba(204,255,110,0.16)]",
    secondary:
      "bg-[#214C38]/55 text-[#F2F7F4] border border-[#CCFF6E]/25 hover:border-[#CCFF6E]/60 hover:bg-[#214C38]/80 hover:-translate-y-0.5",
    ghost:
      "bg-transparent text-[#C6D4CC] border border-white/10 hover:border-[#CCFF6E]/40 hover:text-[#F2F7F4] hover:bg-white/[0.03]",
  };

  const combinedClassName = `${baseClasses} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    const computedRel = target === "_blank" && !rel ? "noopener noreferrer" : rel;
    return (
      <a
        href={href}
        target={target}
        rel={computedRel}
        onClick={onClick}
        aria-label={ariaLabel}
        className={combinedClassName}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={combinedClassName}
    >
      {children}
    </button>
  );
}