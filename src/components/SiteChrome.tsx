import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUpRight01Icon,
  BookOpen01Icon,
  Briefcase01Icon,
  File02Icon,
  Folder01Icon,
  Layers01Icon,
  Menu01Icon,
  Search01Icon,
} from "@hugeicons/core-free-icons";

import {
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
} from "@/components/liquid-glass";
import { Switch } from "@/components/liquid-glass/controls/Switch";
import {
  GlassDialog,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogTitle,
  GlassDialogTrigger,
} from "@/components/liquid-glass/glass-dialog";
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from "@/components/liquid-glass/glass-dropdown-menu";
import {
  GlassSearch,
  type GlassSearchItem,
  type GlassSearchLayer,
} from "@/components/liquid-glass/glass-search";
import {
  articles,
  contactEmail,
  contactLinks,
  experiences,
  navigationItems,
  patentDetails,
  projects,
  publicationDetails,
  resumeHref,
} from "../data/portfolio";

export type Theme = "light" | "dark";

export type SiteNavProps = {
  theme: Theme;
  onThemeChange: (nextTheme: Theme) => void;
};

type SearchActionTarget =
  | { kind: "route"; to: string }
  | { kind: "external"; href: string };

export function PageShell({
  children,
  theme,
  onThemeChange,
}: {
  children: ReactNode;
} & SiteNavProps) {
  return (
    <div className="relative flex min-h-dvh flex-col">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteNav theme={theme} onThemeChange={onThemeChange} />
      <main
        id="main-content"
        className="mx-auto w-[min(100%-2.25rem,1200px)] flex-1 sm:w-[min(100%-4rem,1200px)]"
      >
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

function SiteNav({ theme, onThemeChange }: SiteNavProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const currentPath = location.pathname.replace(/\/$/, "") || "/";

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const { layers, targets } = useMemo(() => {
    const targetMap = new Map<string, SearchActionTarget>();

    const pageItems: GlassSearchItem[] = navigationItems.map((item) => {
      const id = `page:${item.href}`;
      targetMap.set(id, { kind: "route", to: item.href });
      return {
        value: id,
        label: item.label,
        description: item.href === "/" ? "Overview & highlights" : item.href,
      };
    });
    pageItems.push({
      value: "page:resume",
      label: "Résumé (PDF)",
      description: "Open midhun-prahash-resume-aiml.pdf",
      keywords: ["cv", "resume", "pdf"],
    });
    targetMap.set("page:resume", { kind: "external", href: resumeHref });

    const projectItems: GlassSearchItem[] = projects.map((project) => {
      const id = `project:${project.id}`;
      targetMap.set(
        id,
        project.href
          ? { kind: "external", href: project.href }
          : { kind: "route", to: "/projects" },
      );
      return {
        value: id,
        label: project.name,
        description: `${project.type} · ${project.stack}`,
        keywords: [project.type, ...project.stack.split(" / ")],
      };
    });

    const experienceItems: GlassSearchItem[] = experiences.map((exp) => {
      const id = `exp:${exp.id}`;
      targetMap.set(id, { kind: "route", to: "/#applied-ai" });
      return {
        value: id,
        label: exp.company,
        description: `${exp.role} · ${exp.period}`,
        keywords: [exp.role, exp.period],
      };
    });

    const researchItems: GlassSearchItem[] = [
      ...articles.map((article) => {
        const id = `article:${article.slug}`;
        targetMap.set(id, { kind: "route", to: `/articles/${article.slug}` });
        return {
          value: id,
          label: article.title,
          description: `${article.topic} · ${article.date}`,
          keywords: ["neuromorphic", "spikes", "nlp", "article"],
        };
      }),
      {
        value: "research:ieee-2026",
        label: publicationDetails.title,
        description: `${publicationDetails.venue} ${publicationDetails.year} · Publication`,
        keywords: ["ieee", "suicidal intent", "transformer", "paper"],
      },
      {
        value: "research:patent",
        label: patentDetails.title,
        description: `Patent ${patentDetails.applicationNumber}`,
        keywords: ["patent", patentDetails.applicationNumber, "agentic"],
      },
    ];
    targetMap.set("research:ieee-2026", {
      kind: "route",
      to: "/publications",
    });
    targetMap.set("research:patent", { kind: "route", to: "/patents" });

    const builtLayers: GlassSearchLayer[] = [
      {
        value: "pages",
        label: "Pages",
        icon: <HugeiconsIcon icon={Layers01Icon} />,
        items: pageItems,
      },
      {
        value: "projects",
        label: "Projects",
        icon: <HugeiconsIcon icon={Folder01Icon} />,
        items: projectItems,
      },
      {
        value: "experience",
        label: "Experience",
        icon: <HugeiconsIcon icon={Briefcase01Icon} />,
        items: experienceItems,
      },
      {
        value: "research",
        label: "Research",
        icon: <HugeiconsIcon icon={BookOpen01Icon} />,
        items: researchItems,
      },
    ];

    return { layers: builtLayers, targets: targetMap };
  }, []);

  const isRouteActive = (href: string) =>
    href === "/"
      ? currentPath === "/"
      : currentPath === href || currentPath.startsWith(`${href}/`);

  const handleSearchAction = (item: GlassSearchItem) => {
    const target = targets.get(item.value);
    setSearchOpen(false);
    if (!target) return;
    if (target.kind === "external") {
      window.open(target.href, "_blank", "noopener,noreferrer");
      return;
    }
    navigate(target.to);
  };

  return (
    <header className="sticky top-3 z-40 mx-auto w-[min(100%-2.25rem,1200px)] pt-3 sm:w-[min(100%-4rem,1200px)]">
      <nav
        aria-label="Primary navigation"
        className="flex items-center justify-between gap-2"
      >
        <GlassButton
          asChild
          size="md"
          material="clear"
          className="px-4 font-semibold tracking-tight"
        >
          <Link to="/">
            <span className="inline-flex items-baseline">
              <span>Midhun Prahash SR</span>
              <span className="text-[var(--accent)]" aria-hidden="true">
                .
              </span>
            </span>
          </Link>
        </GlassButton>

        <div className="hidden lg:flex">
          <GlassButtonGroup
            aria-label="Primary routes"
            size="md"
            material="clear"
          >
            {navigationItems.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <GlassButtonGroupItem
                  key={item.href}
                  asChild
                  className={
                    active
                      ? "bg-black/[0.08] font-semibold dark:bg-white/[0.14]"
                      : "opacity-80 hover:opacity-100"
                  }
                >
                  <Link
                    to={item.href}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </GlassButtonGroupItem>
              );
            })}
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem asChild>
              <a
                href={resumeHref}
                target="_blank"
                rel="noreferrer"
                className="gap-1.5"
              >
                <span>Résumé</span>
                <HugeiconsIcon icon={ArrowUpRight01Icon} />
              </a>
            </GlassButtonGroupItem>
          </GlassButtonGroup>
        </div>

        <div className="flex items-center gap-2">
          <GlassDialog open={searchOpen} onOpenChange={setSearchOpen}>
            <GlassDialogTrigger
              size="md"
              material="clear"
              icon={<HugeiconsIcon icon={Search01Icon} />}
              className="w-10 !px-0"
              aria-label="Search portfolio"
              title="Search portfolio (⌘K)"
            />
            <GlassDialogContent className="!w-[min(34rem,calc(100%-2rem))]">
              <GlassDialogTitle>Search portfolio</GlassDialogTitle>
              <GlassDialogDescription>
                Jump across pages, AI/ML projects, internships, publications, and
                research notes. Wait briefly in the empty field to reveal layer
                droplets.
              </GlassDialogDescription>
              <GlassSearch
                arrive
                label="Search portfolio"
                placeholder="Search projects, experience, research…"
                layers={layers}
                limit={8}
                className="w-full"
                onAction={handleSearchAction}
              />
            </GlassDialogContent>
          </GlassDialog>

          <div className="flex h-10 items-center px-1.5">
            <Switch
              size="sm"
              label={theme === "dark" ? "Dark" : "Light"}
              checked={theme === "dark"}
              onChange={(checked) => onThemeChange(checked ? "dark" : "light")}
              color="#ad422c"
            />
          </div>

          <div className="lg:hidden">
            <GlassDropdownMenu>
              <GlassDropdownMenuTrigger
                aria-label="Open navigation menu"
                className="!px-3.5"
              >
                <HugeiconsIcon icon={Menu01Icon} />
                <span className="hidden sm:inline">Menu</span>
              </GlassDropdownMenuTrigger>
              <GlassDropdownMenuContent align="end">
                {navigationItems.map((item) => (
                  <GlassDropdownMenuItem
                    key={item.href}
                    onSelect={() => navigate(item.href)}
                  >
                    <span>{item.label}</span>
                    {isRouteActive(item.href) && (
                      <span className="ml-auto text-xs opacity-60">Current</span>
                    )}
                  </GlassDropdownMenuItem>
                ))}
                <GlassDropdownMenuSeparator />
                <GlassDropdownMenuItem
                  onSelect={() => {
                    window.open(resumeHref, "_blank", "noopener,noreferrer");
                  }}
                >
                  <HugeiconsIcon icon={File02Icon} />
                  <span>Open résumé PDF</span>
                </GlassDropdownMenuItem>
              </GlassDropdownMenuContent>
            </GlassDropdownMenu>
          </div>
        </div>
      </nav>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="mx-auto mt-20 flex w-[min(100%-2.25rem,1200px)] flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] py-8 text-sm text-[var(--muted)] sm:w-[min(100%-4rem,1200px)]">
      <div className="flex flex-col gap-1">
        <Link
          to="/"
          className="font-semibold text-[var(--text)] transition-colors hover:text-[var(--accent)]"
        >
          Midhun Prahash SR<span className="text-[var(--accent)]">.</span>
        </Link>
        <p className="m-0 text-xs text-[var(--muted)]">
          AI, language, and useful systems · {contactEmail}
        </p>
      </div>

      <GlassButtonGroup
        aria-label="Footer links"
        size="sm"
        material="clear"
        className="flex-wrap"
      >
        {navigationItems.slice(1).map((item) => (
          <GlassButtonGroupItem key={item.href} asChild>
            <Link to={item.href}>{item.label}</Link>
          </GlassButtonGroupItem>
        ))}
        <GlassButtonGroupSeparator />
        {contactLinks.slice(0, 3).map((link) => (
          <GlassButtonGroupItem key={link.label} asChild>
            <a href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          </GlassButtonGroupItem>
        ))}
      </GlassButtonGroup>
    </footer>
  );
}
