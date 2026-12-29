import React from "react";
import { Award, ExternalLink } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { certificatesData } from "../../data/certificates";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";

export function Certificates() {
  const { t } = useLanguage();

  return (
    <section id="certificates" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={t.certificates.eyebrow}
            title={t.certificates.title}
            subtitle={t.certificates.subtitle}
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {certificatesData.map((certificate, index) => (
            <Reveal key={certificate.id} delay={index * 90}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-[#214C38]/85 bg-[#15211A]/85 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CCFF6E]/45">
                <div>
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#214C38] bg-[#101713] text-[#CCFF6E]">
                      <Award className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono-code text-xs uppercase tracking-wider text-[#8FA398]">
                        {t.certificates.issuerLabel}
                      </p>
                      <h3 className="font-display text-lg font-bold text-[#F2F7F4]">
                        {certificate.issuer}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-5">
                    <p className="font-mono-code text-[11px] uppercase tracking-wider text-[#8FA398]">
                      {t.certificates.verificationUrlLabel}
                    </p>
                    <p className="mt-1 break-all font-mono-code text-xs text-[#C6D4CC]">
                      {certificate.verifyUrl}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <Button
                    href={certificate.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    className="w-full justify-between"
                  >
                    <span>{t.certificates.verifyButton}</span>
                    <ExternalLink
                      className="h-4 w-4 text-[#CCFF6E]"
                      aria-hidden="true"
                    />
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}