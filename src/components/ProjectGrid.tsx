import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { GlassButton } from "@/components/liquid-glass";
import type { Project } from "../data/portfolio";

export function ProjectGrid({ items }: { items: Project[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {items.map((project, index) => (
        <article
          key={project.id}
          className="group relative flex min-w-0 flex-col rounded-[24px] border border-[var(--border)] bg-[var(--surface-soft)] p-6 transition-colors hover:border-[var(--accent)]/45 sm:p-7"
        >
          <div className="mb-5 flex items-center justify-between gap-4 text-xs font-medium tracking-wide text-[var(--muted)] uppercase">
            <span>{project.type}</span>
            <span className="font-mono tabular-nums text-[var(--accent)]" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3 className="mb-3 text-2xl font-semibold tracking-tight text-[var(--text)]">
            {project.href ? (
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[var(--accent)]"
              >
                {project.name}
              </a>
            ) : (
              project.name
            )}
          </h3>

          <p className="mb-6 text-[15px] leading-relaxed text-[var(--muted)]">
            {project.description}
          </p>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-4">
            <span className="text-xs font-medium text-[var(--muted)]">
              {project.stack}
            </span>
            {project.href && (
              <GlassButton
                asChild
                size="sm"
                material="clear"
                icon={<HugeiconsIcon icon={ArrowUpRight01Icon} />}
              >
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.name} source on GitHub`}
                >
                  View source
                </a>
              </GlassButton>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
