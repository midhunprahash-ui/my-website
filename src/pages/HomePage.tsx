import { useState } from "react";
import { Link } from "react-router-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight02Icon,
  ArrowUpRight01Icon,
  Copy01Icon,
  Download01Icon,
  File02Icon,
  Mail01Icon,
} from "@hugeicons/core-free-icons";

import {
  GlassActionButton,
  GlassBadge,
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassCard,
  GlassSlideToConfirm,
  GlassTabs,
} from "@/components/liquid-glass";
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from "@/components/liquid-glass/glass-accordion";
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from "@/components/liquid-glass/glass-popover";
import { toast } from "@/components/liquid-glass/glass-toast";
import { AmbientGlow, FineGrid } from "../components/GlassBackdrop";
import { ProjectGrid } from "../components/ProjectGrid";
import { PageShell, type Theme } from "../components/SiteChrome";
import {
  articles,
  contactEmail,
  contactLinks,
  copyTextToClipboard,
  downloadResumePdf,
  experiences,
  projects,
  publicationAuthors,
  resumeHref,
  skillGroups,
} from "../data/portfolio";

type HomeProjectFilter = "featured" | "retrieval" | "ml" | "speech-vision";
type SkillFilter = "all" | "ml" | "llm" | "infra";

export function HomePage({
  theme,
  onThemeChange,
}: {
  theme: Theme;
  onThemeChange: (nextTheme: Theme) => void;
}) {
  const [projectTab, setProjectTab] = useState<HomeProjectFilter>("featured");
  const [skillTab, setSkillTab] = useState<SkillFilter>("all");

  const visibleProjects =
    projectTab === "featured"
      ? projects.slice(0, 2)
      : projects.filter((project) => project.category === projectTab);

  const visibleSkillGroups =
    skillTab === "all"
      ? skillGroups
      : skillGroups.filter((group) => group.id === skillTab || group.id === "languages");

  async function handleDownloadResume() {
    await downloadResumePdf();
    toast.success("Résumé downloaded", {
      description: "Saved midhun-prahash-resume-aiml.pdf",
    });
  }

  async function handleCopyEmail() {
    await copyTextToClipboard(contactEmail);
    toast.success("Email copied to clipboard", {
      description: contactEmail,
    });
  }

  return (
    <PageShell theme={theme} onThemeChange={onThemeChange}>
      {/* Hero */}
      <section
        className="relative isolate grid grid-cols-1 items-center gap-12 py-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:py-20"
        aria-labelledby="hero-title"
      >
        <AmbientGlow />
        <FineGrid
          cols={15}
          rows={9}
          className="top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 sm:grid"
        />

        <div className="min-w-0">
          <p className="mb-5 text-xs font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
            AI / ML Engineer
          </p>
          <h1
            id="hero-title"
            className="mb-6 text-[clamp(3.15rem,6.4vw,5.6rem)] leading-[1.03] font-semibold tracking-[-0.035em] text-[var(--text)]"
          >
            Midhun
            <br />
            Prahash SR<span className="text-[var(--accent)]">.</span>
          </h1>
          <p className="mb-8 max-w-[30rem] text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
            I build AI systems that connect language, knowledge, and real-world
            problems.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <GlassButton
              asChild
              size="lg"
              material="clear"
              icon={<HugeiconsIcon icon={ArrowRight02Icon} />}
            >
              <Link to="/projects">Explore projects</Link>
            </GlassButton>

            <GlassActionButton
              size="lg"
              material="tinted"
              className="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
              icon={<HugeiconsIcon icon={Download01Icon} />}
              pendingLabel="Preparing PDF"
              successLabel="Downloaded"
              errorLabel="Failed, retry"
              resetAfter={3600}
              onAction={handleDownloadResume}
              onActionError={() => {
                toast.error("Résumé download failed", {
                  description: "You can open the PDF from Quick contact.",
                });
              }}
            >
              Download résumé
            </GlassActionButton>

            <GlassPopover>
              <GlassPopoverTrigger>Quick contact</GlassPopoverTrigger>
              <GlassPopoverContent over="edge" side="bottom" align="start">
                <GlassPopoverTitle>Connect with Midhun</GlassPopoverTitle>
                <GlassPopoverDescription>
                  Open to AI/ML engineering roles, GraphRAG systems, and research
                  collaborations.
                </GlassPopoverDescription>
                <div className="flex flex-col gap-1.5 text-sm">
                  <button
                    type="button"
                    onClick={() => void handleCopyEmail()}
                    className="flex cursor-pointer items-center justify-between rounded-2xl bg-current/[0.07] px-3.5 py-2.5 text-left font-medium transition-colors hover:bg-current/[0.12]"
                  >
                    <span className="truncate">{contactEmail}</span>
                    <HugeiconsIcon icon={Copy01Icon} className="size-4 shrink-0 opacity-75" />
                  </button>
                  <a
                    href={resumeHref}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl px-3.5 py-2 font-medium transition-colors hover:bg-current/[0.08]"
                  >
                    <span>Open résumé in tab</span>
                    <HugeiconsIcon icon={File02Icon} className="size-4 shrink-0 opacity-75" />
                  </a>
                  {contactLinks
                    .filter((link) => link.label !== "Email")
                    .map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-2xl px-3.5 py-2 font-medium transition-colors hover:bg-current/[0.08]"
                      >
                        <span>{link.label}</span>
                        <HugeiconsIcon
                          icon={ArrowUpRight01Icon}
                          className="size-4 shrink-0 opacity-75"
                        />
                      </a>
                    ))}
                </div>
                <div className="flex justify-end pt-1">
                  <GlassPopoverClose variant="solid">Done</GlassPopoverClose>
                </div>
              </GlassPopoverContent>
            </GlassPopover>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <GlassBadge
            className="absolute -top-2.5 right-4 z-10 bg-[#ad422c] text-white dark:bg-[#efa18b] dark:text-[#181c20]"
            dotColor="#ffffff"
          >
            Open
          </GlassBadge>

          <div className="relative aspect-square overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--surface)]">
            <img
              src="/midhun-prahash.jpg"
              alt="Midhun Prahash SR"
              width={978}
              height={1000}
              fetchPriority="high"
              className="block size-full object-cover object-[center_30%]"
            />

            <GlassCard
              tint={0.78}
              blur={6}
              className="absolute inset-x-4 bottom-4 p-4 sm:inset-x-5 sm:bottom-5 sm:p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.12em] uppercase opacity-70">
                    Current focus
                  </p>
                  <p className="mt-1 text-sm font-semibold sm:text-base">
                    MINDS Research Lab · IIIT Kottayam
                  </p>
                  <p className="mt-0.5 text-xs opacity-75 sm:text-sm">
                    B.Tech AI + Data Science · 8.4 CGPA · Class of 2027
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* About & Education */}
      <section
        className="grid grid-cols-1 gap-8 border-y border-[var(--border)] py-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16"
        aria-labelledby="about-title"
      >
        <h2
          id="about-title"
          className="text-2xl leading-snug font-semibold tracking-tight text-[var(--text)] sm:text-3xl"
        >
          From an idea
          <br className="hidden lg:inline" /> to a working system.
        </h2>

        <div>
          <p className="mb-7 max-w-[44rem] text-[var(--muted)]">
            I work across retrieval-augmented generation, knowledge graphs, and
            voice AI. My interests extend to LLM evaluation, mechanistic
            interpretability, and neuromorphic language processing.
          </p>

          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4">
              <dt className="text-xs font-medium text-[var(--muted)]">
                Education
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[var(--text)]">
                B.Tech AI + Data Science
                <span className="mt-1 block text-xs font-normal text-[var(--muted)]">
                  St. Joseph’s Institute of Technology
                </span>
              </dd>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4">
              <dt className="text-xs font-medium text-[var(--muted)]">CGPA</dt>
              <dd className="mt-1.5 text-lg font-semibold tabular-nums text-[var(--text)]">
                8.4 / 10
              </dd>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4">
              <dt className="text-xs font-medium text-[var(--muted)]">
                Expected graduation
              </dt>
              <dd className="mt-1.5 text-lg font-semibold tabular-nums text-[var(--text)]">
                2027
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Selected Projects */}
      <section className="pt-16 lg:pt-20" aria-labelledby="projects-title">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2
            id="projects-title"
            className="text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl"
          >
            Selected projects
          </h2>

          <GlassTabs
            aria-label="Filter selected projects"
            size="md"
            value={projectTab}
            onValueChange={setProjectTab}
            options={[
              { value: "featured", label: "Featured" },
              { value: "retrieval", label: "Retrieval" },
              { value: "ml", label: "Applied ML" },
              { value: "speech-vision", label: "Speech" },
            ]}
          />
        </div>

        <ProjectGrid items={visibleProjects} />

        <div className="mt-6">
          <GlassButton
            asChild
            size="md"
            material="clear"
            icon={<HugeiconsIcon icon={ArrowRight02Icon} />}
          >
            <Link to="/projects">Explore all projects</Link>
          </GlassButton>
        </div>
      </section>

      {/* Applied AI Work */}
      <section
        id="applied-ai"
        className="relative isolate pt-16 lg:pt-20"
        aria-labelledby="experience-title"
      >
        <FineGrid
          cols={13}
          rows={9}
          className="top-12 right-0 hidden lg:grid"
        />

        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
          <h2
            id="experience-title"
            className="text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl"
          >
            Applied AI work
          </h2>
          <p className="text-sm text-[var(--muted)]">
            Click any role tile to expand or collapse details
          </p>
        </div>

        <GlassAccordion
          variant="tiles"
          multiple
          hiddenUntilFound
          defaultValue={experiences.map((exp) => exp.id)}
        >
          {experiences.map((experience) => (
            <GlassAccordionItem key={experience.id} value={experience.id}>
              <GlassAccordionTrigger>
                <div className="flex flex-1 flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pr-2">
                  <div>
                    <span className="text-base font-semibold sm:text-lg">
                      {experience.company}
                    </span>
                    <span className="ml-0 block text-sm font-medium text-[var(--accent)] sm:ml-3 sm:inline">
                      {experience.role}
                    </span>
                  </div>
                  <span className="text-xs font-medium tracking-wide opacity-65">
                    {experience.period}
                  </span>
                </div>
              </GlassAccordionTrigger>
              <GlassAccordionContent>
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed opacity-85 sm:text-[15px]">
                  {experience.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </GlassAccordionContent>
            </GlassAccordionItem>
          ))}
        </GlassAccordion>
      </section>

      {/* Research & Recognition */}
      <section className="pt-16 lg:pt-20" aria-labelledby="research-title">
        <div className="mb-8">
          <h2
            id="research-title"
            className="text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl"
          >
            Research &amp; recognition
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="relative flex min-h-[25rem] items-end overflow-hidden rounded-[28px] border border-[var(--border)] p-4 sm:p-6">
            <img
              src="/knowledge-graph.jpg"
              alt="Neuromorphic semantic spike language visualization"
              width={1000}
              height={1000}
              loading="lazy"
              className="absolute inset-0 size-full object-cover object-[center_55%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/15 to-transparent"
            />
            <GlassCard tint={0.78} blur={5} className="relative z-10 w-full p-6">
              <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
                Neuromorphic NLP
              </p>
              <h3 className="mb-3 text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
                Can language be represented in spikes?
              </h3>
              <p className="mb-5 text-sm leading-relaxed opacity-80 sm:text-[15px]">
                {articles[0].description}
              </p>
              <GlassButton
                asChild
                size="md"
                material="clear"
                icon={<HugeiconsIcon icon={ArrowRight02Icon} />}
              >
                <Link to={`/articles/${articles[0].slug}`}>
                  Read the research framework
                </Link>
              </GlassButton>
            </GlassCard>
          </div>

          <div className="flex flex-col justify-between gap-4">
            <article className="rounded-[24px] border border-[var(--border)] bg-[var(--surface-soft)] p-6">
              <span className="text-xs font-semibold tracking-wide text-[var(--accent)] uppercase">
                IEEE ICITIIT 2026
              </span>
              <h3 className="mt-2 text-lg leading-snug font-semibold text-[var(--text)]">
                <Link
                  to="/publications"
                  className="transition-colors hover:text-[var(--accent)]"
                >
                  Enhancing Transformer-Based Hidden Suicidal Intention Detection
                  with Sequential Modeling and Psycholinguistic Feature Fusion.
                </Link>
              </h3>
              <p className="mt-2 text-sm text-[var(--muted)]">
                {publicationAuthors}
              </p>
              <div className="mt-4">
                <GlassButton
                  asChild
                  size="sm"
                  material="clear"
                  icon={<HugeiconsIcon icon={ArrowRight02Icon} />}
                >
                  <Link to="/publications">View publications</Link>
                </GlassButton>
              </div>
            </article>

            <article className="rounded-[24px] border border-[var(--border)] bg-[var(--surface-soft)] p-6">
              <span className="text-xs font-semibold tracking-wide text-[var(--accent)] uppercase">
                Patent application · 202541076262
              </span>
              <p className="mt-2 text-[15px] leading-relaxed font-medium text-[var(--text)]">
                Intelligent Agent for Personalized &amp; Inclusive Learning
                Support System for Adaptive Learning with Agentic Strategies.
              </p>
              <div className="mt-4">
                <GlassButton
                  asChild
                  size="sm"
                  material="clear"
                  icon={<HugeiconsIcon icon={ArrowRight02Icon} />}
                >
                  <Link to="/patents">View patent application</Link>
                </GlassButton>
              </div>
            </article>

            <article className="rounded-[24px] border border-[var(--border)] bg-[var(--surface-soft)] p-6">
              <span className="text-xs font-semibold tracking-wide text-[var(--accent)] uppercase">
                Hackathon runner-up
              </span>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">
                Top 2 of 800+ teams at the 2025 Thoothukudi District Police Cyber
                Hackathon, building a crime prediction system with ARIMA and
                Random Forest.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="pt-16 lg:pt-20" aria-labelledby="skills-title">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2
            id="skills-title"
            className="text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl"
          >
            Tools I build with
          </h2>

          <GlassTabs
            aria-label="Filter tool categories"
            size="md"
            value={skillTab}
            onValueChange={setSkillTab}
            options={[
              { value: "all", label: "All" },
              { value: "ml", label: "ML" },
              { value: "llm", label: "NLP & LLM" },
              { value: "infra", label: "Infra" },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {visibleSkillGroups.map((group) => (
            <article
              key={group.id}
              className="rounded-[24px] border border-[var(--border)] bg-[var(--surface-soft)] p-6"
            >
              <h3 className="mb-3 text-base font-semibold text-[var(--text)]">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs font-medium text-[var(--muted)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section
        className="relative isolate mt-16 grid grid-cols-1 gap-10 border-t border-[var(--border)] pt-14 lg:mt-20 lg:grid-cols-2"
        aria-labelledby="contact-title"
      >
        <FineGrid
          cols={13}
          rows={7}
          className="top-4 right-0 hidden lg:grid"
        />

        <div>
          <h2
            id="contact-title"
            className="text-4xl leading-[1.08] font-semibold tracking-tight text-[var(--text)] sm:text-5xl"
          >
            Have a problem
            <br />
            worth solving?
          </h2>
          <p className="mt-4 max-w-[30rem] text-[var(--muted)]">
            Let’s talk about AI engineering, research, or building something
            useful together.
          </p>
          <a
            href={`mailto:${contactEmail}`}
            className="mt-5 inline-block text-lg font-medium text-[var(--accent)] underline underline-offset-4"
          >
            {contactEmail}
          </a>
        </div>

        <div className="flex flex-col items-start justify-center gap-5">
          <div className="w-full max-w-sm">
            <GlassSlideToConfirm
              size="md"
              fillClassName="bg-[#ad422c] text-white dark:bg-[#efa18b] dark:text-[#181c20]"
              pendingLabel="Copying email"
              successLabel="Email copied"
              errorLabel="Copy failed, slide again"
              resetAfter={3000}
              onConfirm={handleCopyEmail}
            >
              Slide to copy email
            </GlassSlideToConfirm>
          </div>

          <GlassButtonGroup
            aria-label="Contact and social links"
            size="md"
            material="clear"
            className="flex-wrap"
          >
            <GlassButtonGroupItem asChild>
              <a href={`mailto:${contactEmail}`} className="gap-1.5">
                <HugeiconsIcon icon={Mail01Icon} />
                <span>Email</span>
              </a>
            </GlassButtonGroupItem>
            {contactLinks
              .filter((link) => link.label !== "Email")
              .map((link) => (
                <GlassButtonGroupItem key={link.label} asChild>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="gap-1.5"
                  >
                    <span>{link.label}</span>
                    <HugeiconsIcon icon={ArrowUpRight01Icon} />
                  </a>
                </GlassButtonGroupItem>
              ))}
          </GlassButtonGroup>
        </div>
      </section>
    </PageShell>
  );
}
