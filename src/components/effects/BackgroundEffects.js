import React from "react";

export function BackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#101713]"
    >
      {/* Yuqori chapdagi yumshoq o‘rmon yashil nuri */}
      <div
        className="absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(33,76,56,0.65) 0%, rgba(16,23,19,0) 72%)",
        }}
      />

      {/* O‘rta-o‘ngdagi juda nozik laym aksent nuri */}
      <div
        className="absolute top-1/3 -right-28 h-[360px] w-[360px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(204,255,110,0.22) 0%, rgba(33,76,56,0.18) 45%, rgba(16,23,19,0) 75%)",
        }}
      />

      {/* Pastki qismdagi sokin yashil gradient */}
      <div
        className="absolute -bottom-36 left-1/4 h-[380px] w-[480px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(33,76,56,0.55) 0%, rgba(16,23,19,0) 75%)",
        }}
      />

      {/* Nozik vertikal yo‘naltiruvchi chiziqlar */}
      <div className="mx-auto flex h-full max-w-6xl justify-between px-4 sm:px-6 lg:px-8 opacity-[0.04]">
        <div className="h-full w-px bg-[#CCFF6E]" />
        <div className="hidden h-full w-px bg-[#CCFF6E] md:block" />
        <div className="h-full w-px bg-[#CCFF6E]" />
      </div>
    </div>
  );
}