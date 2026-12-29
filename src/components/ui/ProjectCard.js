import React from "react";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { Button } from "./Button";

export function ProjectCard({ project, index = 0 }) {
  const { language, t } = useLanguage();

  const formattedIndex = String(index + 1).padStart(2, "0");

  const title =
    typeof project.title === "object"
      ? project.title[language] || project.title.en || project.title.uz
      : project.title;

  const description =
    typeof project.description === "object"
      ? project.description[language] ||
        project.description.en ||
        project.description.uz
      : project.description;

  const tags = Array.isArray(project.tags)
    ? project.tags
    : project.tags?.[language] || project.tags?.uz || project.tags?.en || [];

  const liveHref = project.liveUrl || project.demoUrl || project.url;
  const repoHref = project.repoUrl || project.githubUrl;
  const isEven = index % 2 === 1;

  return (
    <article className="overflow-hidden rounded-3xl border border-[#285B43] bg-gradient-to-br from-[#17251D] via-[#131E18] to-[#0F1612] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all duration-300 hover:border-[#CCFF6E]/50 sm:p-7">
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
        <div
          className={`space-y-4 lg:col-span-6 ${
            isEven ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <div className="inline-flex h-8 min-w-10 items-center justify-center rounded-lg border border-[#CCFF6E]/30 bg-[#CCFF6E]/12 px-2.5 font-mono-code text-xs font-bold tracking-wider text-[#CCFF6E]">
            {formattedIndex}
          </div>

          <h3 className="font-display text-2xl font-bold tracking-tight text-[#F2F7F4] sm:text-3xl">
            {title}
          </h3>

          <p className="text-sm leading-relaxed text-[#B8C8BE] sm:text-base">
            {description}
          </p>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-[#214C38] bg-[#101713]/90 px-3 py-1 font-mono-code text-xs text-[#C6D4CC]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {liveHref && (
              <Button
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                <span>
                  {t?.projects?.viewLive ||
                    (language === "uz" ? "Loyihani ko‘rish" : "View Project")}
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            )}

            {repoHref && (
              <Button
                href={repoHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                <Github className="h-4 w-4 text-[#CCFF6E]" aria-hidden="true" />
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>

        <div
          className={`lg:col-span-6 ${
            isEven ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div className="overflow-hidden rounded-2xl border border-[#214C38]/90 bg-[#0D1310] shadow-inner">
            {project.image ? (
              <img
                src={project.image}
                alt={title}
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
              />
            ) : (
              <div className="flex aspect-[16/10] w-full items-center justify-center p-6 text-center font-mono-code text-xs uppercase tracking-widest text-[#8FA398]">
                {title}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}