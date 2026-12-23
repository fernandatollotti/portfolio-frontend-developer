import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { projectDomId } from "@/lib/utils";
import { Project } from "@/types";

/** The screenshot links to the live site when there is one. */
function ProjectFrame({ project, children }: { project: Project; children: React.ReactNode }) {
  const className = "block overflow-hidden rounded-2xl border border-border bg-bg-secondary";
  if (!project.href) return <div className={className}>{children}</div>;
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={`Ver projeto ${project.name}`}
    >
      {children}
    </a>
  );
}

export function Projects() {
  return (
    <section
      id="projetos"
      aria-labelledby="projetos-heading"
      className="scroll-mt-24 border-b border-border py-14 sm:py-28"
    >
      <Reveal>
        <SectionTitle
          title="Projetos"
          description="Conheça projetos desenvolvidos para negócios, pensados para oferecer boas experiências, funcionalidade e resultados."
          headingId="projetos-heading"
        />
      </Reveal>

      <div className="flex flex-col gap-16 lg:gap-24">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={index * 60}>
            <article
              id={projectDomId(project.id)}
              className="group grid scroll-mt-24 grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-10"
            >
              <ProjectFrame project={project}>
                <div className="relative aspect-video w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element -- local static asset, no optimization needed */}
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={1060}
                    height={604}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </ProjectFrame>

              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                  {project.category}
                </p>
                <h3 className="mt-2 font-heading text-2xl font-semibold text-text">
                  {project.name}
                </h3>
                <p className="mt-3 max-w-lg text-base leading-relaxed text-text-secondary">
                  {project.description}
                </p>

                {project.tech && (
                  <ul aria-label="Tecnologias" className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-border px-3 py-1 text-xs text-text-secondary"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}

                {project.href && (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1 font-heading text-sm font-medium text-text transition-colors hover:text-accent"
                  >
                    Ver projeto
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
