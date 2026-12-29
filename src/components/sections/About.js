import React, { useEffect, useMemo, useState } from "react";
import { RotateCcw, FastForward } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

export function About() {
  const { language, t } = useLanguage();

  const terminalTitle = "urolboy@portfolio:~/about";
  const headingLabel = "About me";

  const sectionSubtitle =
    language === "uz"
      ? "Qisqacha profil, tajriba va dasturlashga yondashuvim."
      : "Brief overview of my profile, experience, and engineering approach.";

  const paragraphs = useMemo(
    () =>
      language === "uz"
        ? [
            "Zamonaviy veb-ilovalar yaratadigan, muammolarga amaliy yechim topadigan va texnik ko‘nikmalarini muntazam rivojlantiruvchi Full-Stack Developer.",
            "Men Full-Stack dasturlash yo‘nalishida ishlayman va foydalanuvchilar uchun qulay, tez va amaliy qiymatga ega veb-mahsulotlar yaratishga e’tibor qarataman.",
            "1 yil 3 oylik tajribam davomida frontend interfeyslarni puxta loyihalash hamda server va biznes mantiqni bog‘lash bo‘yicha amaliy ko‘nikmalarni mustahkamladim.",
            "G‘oyalarni ishlaydigan raqamli mahsulotlarga aylantirishni va yangi texnologiyalarni o‘rganib, kundalik muhandislik darajamni oshirib borishni yoqtiraman.",
          ]
        : [
            "Full-Stack Developer building modern web applications, solving practical problems, and continuously growing technical skills.",
            "I work in full-stack development and focus on creating intuitive, fast, and practical web products with real value for users.",
            "Across 1 year and 3 months of experience, I have strengthened practical skills in crafting polished frontend interfaces and connecting server and business logic.",
            "I enjoy turning ideas into working digital products and learning new technologies to raise my engineering bar every day.",
          ],
    [language]
  );

  const [typedLines, setTypedLines] = useState(() => paragraphs.map(() => ""));
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const restartTyping = () => {
    setTypedLines(paragraphs.map(() => ""));
    setLineIndex(0);
    setCharIndex(0);
    setIsFinished(false);
  };

  const skipTyping = () => {
    setTypedLines([...paragraphs]);
    setLineIndex(paragraphs.length);
    setCharIndex(0);
    setIsFinished(true);
  };

  // Til o'zgarganda animatsiyani boshidan toza boshlash
  useEffect(() => {
    restartTyping();
  }, [paragraphs]);

  useEffect(() => {
    if (isFinished) return;

    if (lineIndex >= paragraphs.length) {
      setIsFinished(true);
      return;
    }

    const currentFullText = paragraphs[lineIndex];

    if (charIndex < currentFullText.length) {
      const charDelay = currentFullText[charIndex] === " " ? 10 : 18;
      const timer = setTimeout(() => {
        setTypedLines((prev) => {
          const updated = [...prev];
          updated[lineIndex] = currentFullText.slice(0, charIndex + 1);
          return updated;
        });
        setCharIndex((prev) => prev + 1);
      }, charDelay);

      return () => clearTimeout(timer);
    }

    // Keyingi xatboshiga o'tishdan oldin qisqa pauza
    const nextLineTimer = setTimeout(() => {
      setLineIndex((prev) => prev + 1);
      setCharIndex(0);
    }, 220);

    return () => clearTimeout(nextLineTimer);
  }, [charIndex, isFinished, lineIndex, paragraphs]);

  const activeCursorLine = isFinished
    ? paragraphs.length - 1
    : Math.min(lineIndex, paragraphs.length - 1);

  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={t?.about?.eyebrow || (language === "uz" ? "TANISHUV" : "ABOUT ME")}
            title={t?.about?.title || (language === "uz" ? "Men haqimda" : "About Me")}
            subtitle={sectionSubtitle}
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="relative mt-10 rounded-2xl border border-[#2A5E46] bg-gradient-to-br from-[#16241C] via-[#111A15] to-[#0C120E] p-[1px] shadow-[0_24px_65px_-12px_rgba(0,0,0,0.75)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 -z-10 rounded-3xl bg-[#CCFF6E]/10 blur-2xl"
            />

            <div className="overflow-hidden rounded-[15px] bg-[#0C120E]">
              {/* Terminal yuqori paneli */}
              <div className="flex items-center justify-between gap-3 border-b border-[#1E362A] bg-[#121C16] px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
                  <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
                  <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
                </div>

                <span className="truncate font-mono-code text-xs font-medium tracking-wide text-[#9BB0A4] sm:text-sm">
                  {terminalTitle}
                </span>

                <div className="flex items-center gap-2">
                  {!isFinished ? (
                    <button
                      type="button"
                      onClick={skipTyping}
                      className="inline-flex items-center gap-1 rounded-md border border-[#244736] bg-[#16231C] px-2.5 py-1 font-mono-code text-[11px] text-[#B7C9BE] transition-colors hover:border-[#CCFF6E]/50 hover:text-[#CCFF6E]"
                    >
                      <FastForward className="h-3 w-3" aria-hidden="true" />
                      <span>{language === "uz" ? "To‘liq" : "Skip"}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={restartTyping}
                      className="inline-flex items-center gap-1 rounded-md border border-[#244736] bg-[#16231C] px-2.5 py-1 font-mono-code text-[11px] text-[#CCFF6E] transition-colors hover:border-[#CCFF6E]/60 hover:bg-[#1C2D23]"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      <span>{language === "uz" ? "Qayta" : "Replay"}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Terminal ichki qismi */}
              <div className="space-y-4 px-5 py-7 sm:px-8 sm:py-9">
                <div className="font-mono-code text-base font-semibold tracking-tight text-[#CCFF6E] sm:text-lg">
                  <span className="mr-2 text-[#7DA08D]">$</span>
                  {headingLabel}
                </div>

                <div className="space-y-4 font-mono-code text-sm leading-7 text-[#E6EFEA] sm:text-base sm:leading-8">
                  {typedLines.map((lineText, idx) => {
                    if (!lineText && idx > activeCursorLine) return null;

                    return (
                      <p key={idx} className="text-[#DCE8E1]">
                        {lineText}
                        {idx === activeCursorLine && (
                          <span
                            aria-hidden="true"
                            className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-[#CCFF6E] sm:h-5"
                          />
                        )}
                      </p>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}