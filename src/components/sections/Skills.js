import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import { skillCategories } from "../../data/skills";
import { SectionHeading } from "../ui/SectionHeading";
import { SkillCard } from "../ui/SkillCard";
import { Reveal } from "../ui/Reveal";

export function Skills() {
  const { language, t } = useLanguage();

  const categories = Array.isArray(skillCategories) ? skillCategories : [];

  return (
    <section id="skills" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={t?.skills?.eyebrow || "TEXNOLOGIYALAR"}
            title={t?.skills?.title || "My Tech Stack"}
            subtitle={
              t?.skills?.subtitle ||
              "Loyihalarda qo‘llaydigan asosiy frontend, backend va ishchi vositalarim."
            }
          />
        </Reveal>

        <div className="mt-10 space-y-10">
          {categories.map((group, groupIndex) => {
            const rawTitle = group.title || group.label || group.name || group.id || "";
            const label =
              typeof rawTitle === "object"
                ? rawTitle[language] || rawTitle.uz || rawTitle.en || ""
                : rawTitle;

            const items = Array.isArray(group.items)
              ? group.items
              : Array.isArray(group.skills)
              ? group.skills
              : [];

            return (
              <Reveal key={group.id || label || groupIndex} delay={groupIndex * 80}>
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-[#CCFF6E]">
                      {label}
                    </span>
                    <div className="h-px flex-1 bg-gradient-to-r from-[#25523D] to-transparent" />
                    <span className="rounded-full border border-[#214C38] bg-[#131E18] px-2.5 py-0.5 font-mono-code text-[11px] text-[#9BB0A4]">
                      {items.length}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {items.map((item, itemIndex) => {
                      const skillName =
                        typeof item === "string"
                          ? item
                          : typeof item.name === "object"
                          ? item.name[language] || item.name.uz || item.name.en
                          : item.name || item.title;

                      const iconKey =
                        typeof item === "object"
                          ? item.iconKey ||
                            item.icon ||
                            item.key ||
                            String(skillName || "").toLowerCase()
                          : String(skillName || "").toLowerCase();

                      return (
                        <SkillCard
                          key={item.id || skillName || itemIndex}
                          name={skillName}
                          iconKey={iconKey}
                          category={label}
                        />
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}