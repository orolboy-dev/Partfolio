import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import { projectsData } from "../../data/projects";
import { SectionHeading } from "../ui/SectionHeading";
import { ProjectCard } from "../ui/ProjectCard";
import { Reveal } from "../ui/Reveal";

export function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={t.projects.eyebrow}
            title={t.projects.title}
            subtitle={t.projects.subtitle}
          />
        </Reveal>

        <div className="mt-10 space-y-6 pb-8">
          {projectsData.map((project, index) => {
            const topOffset = 84 + index * 22;

            return (
              <div
                key={project.id}
                style={{
                  top: `${topOffset}px`,
                  zIndex: index + 1,
                }}
                className="sticky transition-transform duration-300"
              >
                <ProjectCard project={project} index={index} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}