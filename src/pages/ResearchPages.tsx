import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft02Icon,
  ArrowRight02Icon,
  ArrowUpRight01Icon,
  Copy01Icon,
  Download01Icon,
  File02Icon,
} from "@hugeicons/core-free-icons";

import {
  GlassActionButton,
  GlassBadge,
  GlassButton,
  GlassCard,
} from "@/components/liquid-glass";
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
import { PageShell, type Theme } from "../components/SiteChrome";
import {
  articles,
  copyTextToClipboard,
  patentDetails,
  publicationDetails,
  resumeHref,
} from "../data/portfolio";

const MarkdownArticle = lazy(() => import("../components/MarkdownArticle"));

type PageProps = {
  theme: Theme;
  onThemeChange: (nextTheme: Theme) => void;
};

export function PublicationsPage({ theme, onThemeChange }: PageProps) {
  async function handleCopyBibtex() {
    await copyTextToClipboard(publicationDetails.bibtex);
    toast.success("BibTeX copied", {
      description: `${publicationDetails.venue} ${publicationDetails.year}`,
    });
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
          Academic Work
        </p>
        <h1 className="mb-4 text-[clamp(2.75rem,5.5vw,4.5rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-[var(--text)]">
          Publications
        </h1>
        <p className="mb-7 max-w-[43rem] text-lg text-[var(--muted)]">
          Research in language understanding, transformer architectures, and
          psycholinguistic modeling.
        </p>

        <GlassButton
          asChild
          size="md"
          material="clear"
          icon={<HugeiconsIcon icon={ArrowUpRight01Icon} />}
        >
          <a
            href={publicationDetails.scholarHref}
            target="_blank"
            rel="noreferrer"
          >
            View Google Scholar
          </a>
        </GlassButton>
      </header>

      <article
        className="grid grid-cols-1 gap-8 border-t border-[var(--border)] py-10 lg:grid-cols-[1fr_3fr] lg:gap-14"
        aria-labelledby="publication-title"
      >
        <div className="flex flex-row justify-between gap-4 lg:flex-col lg:justify-start">
          <span className="text-sm font-semibold text-[var(--accent)]">
            {publicationDetails.year}
          </span>
          <p className="text-right text-sm text-[var(--muted)] lg:text-left">
            {publicationDetails.kind}
            <br />
            <strong className="font-semibold text-[var(--text)]">
              {publicationDetails.venue}
            </strong>
          </p>
        </div>

        <div>
          <h2
            id="publication-title"
            className="mb-4 text-2xl leading-snug font-semibold tracking-tight text-[var(--text)] sm:text-3xl"
          >
            {publicationDetails.title}
          </h2>
          <p className="mb-4 text-base font-medium text-[var(--text)]">
            {publicationDetails.authors}
          </p>
          <p className="mb-7 max-w-[42rem] text-[var(--muted)]">
            {publicationDetails.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <GlassButton
              asChild
              size="lg"
              material="clear"
              icon={<HugeiconsIcon icon={ArrowUpRight01Icon} />}
            >
              <a
                href={publicationDetails.href}
                target="_blank"
                rel="noreferrer"
              >
                Read on IEEE Xplore
              </a>
            </GlassButton>

            <GlassActionButton
              size="lg"
              material="tinted"
              className="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
              icon={<HugeiconsIcon icon={Copy01Icon} />}
              pendingLabel="Copying"
              successLabel="BibTeX copied"
              errorLabel="Copy failed, retry"
              resetAfter={3200}
              onAction={handleCopyBibtex}
              onActionError={() => {
                toast.error("Could not copy BibTeX citation");
              }}
            >
              Copy BibTeX
            </GlassActionButton>

            <GlassPopover>
              <GlassPopoverTrigger>Preview citation</GlassPopoverTrigger>
              <GlassPopoverContent
                over="edge"
                side="bottom"
                align="start"
                className="w-96"
              >
                <GlassPopoverTitle>BibTeX entry</GlassPopoverTitle>
                <GlassPopoverDescription>
                  IEEE ICITIIT {publicationDetails.year}
                </GlassPopoverDescription>
                <pre className="overflow-x-auto rounded-2xl bg-black/[0.06] p-3 text-xs leading-relaxed dark:bg-white/[0.08]">
                  {publicationDetails.bibtex}
                </pre>
                <div className="flex justify-end">
                  <GlassPopoverClose variant="solid">Close</GlassPopoverClose>
                </div>
              </GlassPopoverContent>
            </GlassPopover>
          </div>
        </div>
      </article>

      <aside className="mt-6 flex flex-wrap items-center justify-between gap-6 rounded-[24px] border border-[var(--border)] bg-[var(--surface-soft)] p-7">
        <div>
          <h2 className="text-xl font-semibold text-[var(--text)]">
            More research writing
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Read my framework for semantic spike representations and
            neuromorphic language processing.
          </p>
        </div>
        <GlassButton
          asChild
          size="md"
          material="clear"
          icon={<HugeiconsIcon icon={ArrowRight02Icon} />}
        >
          <Link to="/articles">Explore articles</Link>
        </GlassButton>
      </aside>
    </PageShell>
  );
}

export function PatentsPage({ theme, onThemeChange }: PageProps) {
  async function handleCopyPatentId() {
    await copyTextToClipboard(patentDetails.applicationNumber);
    toast.success("Application number copied", {
      description: patentDetails.applicationNumber,
    });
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
          Intellectual Property
        </p>
        <h1 className="mb-4 text-[clamp(2.75rem,5.5vw,4.5rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-[var(--text)]">
          Patents
        </h1>
        <p className="max-w-[43rem] text-lg text-[var(--muted)]">
          Patent work on inclusive education and adaptive, agent-based learning
          support.
        </p>
      </header>

      <article
        className="grid grid-cols-1 gap-8 border-t border-[var(--border)] py-10 lg:grid-cols-[1fr_3fr] lg:gap-14"
        aria-labelledby="patent-title"
      >
        <div className="flex flex-row justify-between gap-4 lg:flex-col lg:justify-start">
          <span className="text-sm font-semibold text-[var(--accent)]">
            {patentDetails.type}
          </span>
          <p className="text-right text-sm text-[var(--muted)] lg:text-left">
            Application number
            <br />
            <strong className="font-mono text-base font-semibold text-[var(--text)]">
              {patentDetails.applicationNumber}
            </strong>
          </p>
        </div>

        <div>
          <h2
            id="patent-title"
            className="mb-4 text-2xl leading-snug font-semibold tracking-tight text-[var(--text)] sm:text-3xl"
          >
            {patentDetails.title}
          </h2>
          <p className="mb-6 max-w-[42rem] text-[var(--muted)]">
            {patentDetails.summary}
          </p>

          <dl className="mb-7 grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4">
              <dt className="text-xs font-medium text-[var(--muted)]">Type</dt>
              <dd className="mt-1 text-sm font-semibold text-[var(--text)]">
                {patentDetails.type}
              </dd>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4">
              <dt className="text-xs font-medium text-[var(--muted)]">Focus</dt>
              <dd className="mt-1 text-sm font-semibold text-[var(--text)]">
                {patentDetails.focus}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-3">
            <GlassButton
              asChild
              size="lg"
              material="clear"
              icon={<HugeiconsIcon icon={File02Icon} />}
            >
              <a href={resumeHref} target="_blank" rel="noreferrer">
                View résumé
              </a>
            </GlassButton>

            <GlassActionButton
              size="lg"
              material="tinted"
              className="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
              icon={<HugeiconsIcon icon={Copy01Icon} />}
              pendingLabel="Copying"
              successLabel="Number copied"
              errorLabel="Copy failed, retry"
              resetAfter={3200}
              onAction={handleCopyPatentId}
              onActionError={() => {
                toast.error("Could not copy application number");
              }}
            >
              Copy application no.
            </GlassActionButton>
          </div>
        </div>
      </article>

      <aside className="mt-6 flex flex-wrap items-center justify-between gap-6 rounded-[24px] border border-[var(--border)] bg-[var(--surface-soft)] p-7">
        <div>
          <h2 className="text-xl font-semibold text-[var(--text)]">
            Related project
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            StudentAI explores textbook-grounded explanations and personalized
            learning assessments.
          </p>
        </div>
        <GlassButton
          asChild
          size="md"
          material="clear"
          icon={<HugeiconsIcon icon={ArrowUpRight01Icon} />}
        >
          <a
            href="https://github.com/midhunprahash-ui/student.ai"
            target="_blank"
            rel="noreferrer"
          >
            View StudentAI on GitHub
          </a>
        </GlassButton>
      </aside>
    </PageShell>
  );
}

export function ArticlesPage({ theme, onThemeChange }: PageProps) {
  const featuredArticle = articles[0];

  async function handleDownloadArticle() {
    const blob = new Blob([featuredArticle.content], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${featuredArticle.slug}.md`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast.success("Markdown downloaded", {
      description: `${featuredArticle.slug}.md`,
    });
  }

  return (
    <PageShell theme={theme} onThemeChange={onThemeChange}>
      <section className="relative isolate py-12 lg:py-16" aria-labelledby="articles-title">
        <AmbientGlow />
        <FineGrid
          cols={13}
          rows={7}
          className="top-1/2 right-0 hidden -translate-y-1/2 md:grid"
        />

        <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
          Articles
        </p>
        <h1
          id="articles-title"
          className="mb-4 max-w-4xl text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-[var(--text)]"
        >
          Research Notes and Technical Essays
        </h1>
        <p className="max-w-[45rem] text-lg text-[var(--muted)]">
          Long-form writing on AI systems, retrieval, neuromorphic language
          processing, and engineering ideas worth making concrete.
        </p>
      </section>

      <section className="pb-12" aria-label="Published articles">
        <div className="relative flex min-h-[24rem] items-end overflow-hidden rounded-[28px] border border-[var(--border)] p-4 sm:p-8">
          <img
            src="/knowledge-graph.jpg"
            alt=""
            width={1000}
            height={1000}
            className="absolute inset-0 size-full object-cover object-[center_55%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"
          />

          <GlassBadge
            className="absolute top-5 right-5 z-10 bg-[#ad422c] text-white dark:bg-[#efa18b] dark:text-[#181c20]"
            dotColor="#ffffff"
          >
            2026
          </GlassBadge>

          <GlassCard tint={0.8} blur={5} className="relative z-10 w-full max-w-3xl p-6 sm:p-8">
            <div className="mb-3 flex flex-wrap items-center gap-3 text-xs font-semibold tracking-wider uppercase">
              <span className="text-[var(--accent)]">{featuredArticle.topic}</span>
              <span className="opacity-60">·</span>
              <time dateTime={featuredArticle.date} className="opacity-70">
                {featuredArticle.date}
              </time>
            </div>

            <h2 className="mb-3 text-2xl leading-snug font-semibold tracking-tight sm:text-3xl">
              <Link
                to={`/articles/${featuredArticle.slug}`}
                className="transition-colors hover:text-[var(--accent)]"
              >
                {featuredArticle.title}
              </Link>
            </h2>
            <p className="mb-6 text-sm leading-relaxed opacity-80 sm:text-base">
              {featuredArticle.description}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <GlassButton
                asChild
                size="lg"
                material="clear"
                icon={<HugeiconsIcon icon={ArrowRight02Icon} />}
              >
                <Link to={`/articles/${featuredArticle.slug}`}>
                  Read framework
                </Link>
              </GlassButton>

              <GlassActionButton
                size="lg"
                material="tinted"
                className="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                icon={<HugeiconsIcon icon={Download01Icon} />}
                pendingLabel="Exporting"
                successLabel="Exported .md"
                errorLabel="Failed, retry"
                resetAfter={3200}
                onAction={handleDownloadArticle}
                onActionError={() => {
                  toast.error("Could not export Markdown");
                }}
              >
                Download Markdown
              </GlassActionButton>
            </div>
          </GlassCard>
        </div>
      </section>
    </PageShell>
  );
}

export function ArticlePage({
  article,
  theme,
  onThemeChange,
}: {
  article: (typeof articles)[number];
} & PageProps) {
  async function handleCopyArticleLink() {
    const url = window.location.href;
    await copyTextToClipboard(url);
    toast.success("Article link copied", {
      description: article.title,
    });
  }

  return (
    <PageShell theme={theme} onThemeChange={onThemeChange}>
      <article className="mx-auto max-w-[840px] py-10 lg:py-14">
        <header className="relative isolate border-b border-[var(--border)] pb-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <GlassButton
              asChild
              size="md"
              material="clear"
              icon={<HugeiconsIcon icon={ArrowLeft02Icon} />}
              iconPosition="start"
            >
              <Link to="/articles">Articles</Link>
            </GlassButton>

            <GlassActionButton
              size="md"
              material="tinted"
              className="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
              icon={<HugeiconsIcon icon={Copy01Icon} />}
              pendingLabel="Copying"
              successLabel="Link copied"
              errorLabel="Copy failed, retry"
              resetAfter={3200}
              onAction={handleCopyArticleLink}
              onActionError={() => {
                toast.error("Could not copy article link");
              }}
            >
              Share article
            </GlassActionButton>
          </div>

          <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
            {article.topic}
          </p>
          <h1 className="mb-4 text-[clamp(2.25rem,4.8vw,3.75rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-[var(--text)]">
            {article.title}
          </h1>
          <p className="mb-6 max-w-[44rem] text-lg text-[var(--muted)]">
            {article.description}
          </p>
          <div className="flex flex-wrap gap-5 text-sm text-[var(--muted)]">
            <time dateTime={article.date}>{article.date}</time>
            <span>{article.readTime}</span>
          </div>
        </header>

        <Suspense fallback={<p role="status" className="py-8 text-[var(--muted)]">Loading article…</p>}>
          <MarkdownArticle markdown={article.content} />
        </Suspense>
      </article>
    </PageShell>
  );
}

export function NotFoundPage({ theme, onThemeChange }: PageProps) {
  return (
    <PageShell theme={theme} onThemeChange={onThemeChange}>
      <section
        className="relative isolate py-20"
        aria-labelledby="not-found-title"
      >
        <AmbientGlow />
        <FineGrid
          cols={13}
          rows={7}
          className="top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 sm:grid"
        />
        <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
          404
        </p>
        <h1
          id="not-found-title"
          className="mb-4 text-5xl font-semibold tracking-tight text-[var(--text)]"
        >
          Page not found
        </h1>
        <p className="mb-8 max-w-md text-lg text-[var(--muted)]">
          The page you requested does not exist.
        </p>
        <GlassButton
          asChild
          size="lg"
          material="tinted"
          className="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
          icon={<HugeiconsIcon icon={ArrowLeft02Icon} />}
          iconPosition="start"
        >
          <Link to="/">Back home</Link>
        </GlassButton>
      </section>
    </PageShell>
  );
}
