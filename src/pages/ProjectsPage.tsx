import { useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUpRight01Icon,
  Copy01Icon,
  CpuIcon,
  Folder01Icon,
} from "@hugeicons/core-free-icons";

import {
  GlassActionButton,
  GlassButton,
  GlassTabs,
} from "@/components/liquid-glass";
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from "@/components/liquid-glass/glass-accordion";
import {
  GlassSearch,
  type GlassSearchItem,
  type GlassSearchLayer,
} from "@/components/liquid-glass/glass-search";
import { toast } from "@/components/liquid-glass/glass-toast";
import { AmbientGlow, FineGrid } from "../components/GlassBackdrop";
import { ProjectGrid } from "../components/ProjectGrid";
import { PageShell, type Theme } from "../components/SiteChrome";
import {
  copyTextToClipboard,
  earlierProjects,
  projects,
  type ProjectCategory,
} from "../data/portfolio";

type ProjectFilter = "all" | ProjectCategory;

export function ProjectsPage({
  theme,
  onThemeChange,
}: {
  theme: Theme;
  onThemeChange: (nextTheme: Theme) => void;
}) {
  const [category, setCategory] = useState<ProjectFilter>("all");
  const [openEarlier, setOpenEarlier] = useState<string[]>(["hairline-ai"]);

  const filteredProjects =
    category === "all"
      ? projects
      : projects.filter((project) => project.category === category);

  const visibleEarlier = earlierProjects.filter(
    (project) => !["studentai", "uniguide"].includes(project.id),
  );

  const searchLayers = useMemo<GlassSearchLayer[]>(
    () => [
      {
        value: "featured",
        label: "Featured",
        icon: <HugeiconsIcon icon={Folder01Icon} />,
        items: projects.map((project) => ({
          value: project.id,
          label: project.name,
          description: `${project.type} · ${project.stack}`,
          keywords: [project.type, ...project.stack.split(" / ")],
        })),
      },
      {
        value: "earlier",
        label: "Earlier",
        icon: <HugeiconsIcon icon={CpuIcon} />,
        items: visibleEarlier.map((project) => ({
          value: project.id,
          label: project.name,
          description: `${project.type} · ${project.stack}`,
          keywords: [project.type, ...project.stack.split(" / ")],
        })),
      },
    ],
    [visibleEarlier],
  );

  async function handleCopyGithub() {
    const githubUrl = "https://github.com/midhunprahash-ui";
    await copyTextToClipboard(githubUrl);
    toast.success("GitHub URL copied", {
      description: githubUrl,
    });
  }

  function handleSearchSelect(item: GlassSearchItem, layer: GlassSearchLayer) {
    if (layer.value === "featured") {
      const match = projects.find((project) => project.id === item.value);
      if (match?.href) {
        window.open(match.href, "_blank", "noopener,noreferrer");
      }
      return;
    }
    setOpenEarlier((prev) =>
      prev.includes(item.value) ? prev : [...prev, item.value],
    );
    document
      .getElementById("earlier-projects-title")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <PageShell theme={theme} onThemeChange={onThemeChange}>
      <header className="relative isolate py-12 lg:py-16">
        <AmbientGlow />
        <FineGrid
          cols={13}
          rows={7}
          className="top-1/2 right-0 hidden -translate-y-1/2 md:grid"
        />

        <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
          Selected Engineering Work
        </p>
        <h1 className="mb-4 text-[clamp(2.75rem,5.5vw,4.5rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-[var(--text)]">
          Projects
        </h1>
        <p className="mb-8 max-w-[43rem] text-lg text-[var(--muted)]">
          Retrieval, document intelligence, speech, and applied machine learning.
          Ideas built into working systems.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <GlassButton
            asChild
            size="lg"
            material="clear"
            icon={<HugeiconsIcon icon={ArrowUpRight01Icon} />}
          >
            <a
              href="https://github.com/midhunprahash-ui"
              target="_blank"
              rel="noreferrer"
            >
              Explore GitHub
            </a>
          </GlassButton>

          <GlassActionButton
            size="lg"
            material="tinted"
            className="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
            icon={<HugeiconsIcon icon={Copy01Icon} />}
            pendingLabel="Copying"
            successLabel="GitHub copied"
            errorLabel="Copy failed, retry"
            resetAfter={3200}
            onAction={handleCopyGithub}
            onActionError={() => {
              toast.error("Could not copy GitHub URL");
            }}
          >
            Copy GitHub URL
          </GlassActionButton>
        </div>
      </header>

      <section
        className="relative z-20 mb-8 flex flex-col gap-4 border-y border-[var(--border)] py-5 lg:flex-row lg:items-center lg:justify-between"
        aria-label="Filter and search projects"
      >
        <GlassTabs
          aria-label="Filter projects by domain"
          size="md"
          value={category}
          onValueChange={setCategory}
          options={[
            { value: "all", label: "All" },
            { value: "retrieval", label: "Retrieval" },
            { value: "ml", label: "Applied ML" },
            { value: "speech-vision", label: "Speech" },
          ]}
        />

        <GlassSearch
          label="Search projects"
          placeholder="Search Paperflow, CYPHER, UniChat…"
          layers={searchLayers}
          limit={6}
          className="w-full lg:w-80"
          onAction={handleSearchSelect}
        />
      </section>

      <section aria-label="Featured projects">
        <ProjectGrid items={filteredProjects} />
      </section>

      <section
        className="relative isolate mt-16 border-t border-[var(--border)] pt-12"
        aria-labelledby="earlier-projects-title"
      >
        <FineGrid
          cols={13}
          rows={7}
          className="top-8 right-0 hidden lg:grid"
        />

        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
          <h2
            id="earlier-projects-title"
            className="text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl"
          >
            Earlier explorations
          </h2>
          <p className="text-sm text-[var(--muted)]">
            Foundational ML, computer vision, and NLP builds
          </p>
        </div>

        <GlassAccordion
          variant="tiles"
          multiple
          hiddenUntilFound
          value={openEarlier}
          onValueChange={setOpenEarlier}
        >
          {visibleEarlier.map((project) => (
            <GlassAccordionItem key={project.id} value={project.id}>
              <GlassAccordionTrigger>
                <div className="flex flex-1 flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pr-2">
                  <span className="text-base font-semibold sm:text-lg">
                    {project.name}
                  </span>
                  <span className="text-xs font-medium text-[var(--accent)]">
                    {project.type}
                  </span>
                </div>
              </GlassAccordionTrigger>
              <GlassAccordionContent>
                <p className="mb-3 text-sm leading-relaxed opacity-85 sm:text-[15px]">
                  {project.description}
                </p>
                <p className="font-mono text-xs opacity-65">{project.stack}</p>
              </GlassAccordionContent>
            </GlassAccordionItem>
          ))}
        </GlassAccordion>
      </section>
    </PageShell>
  );
}
