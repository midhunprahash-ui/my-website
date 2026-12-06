import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  useParams,
} from "react-router-dom";

import { GlassToaster } from "@/components/liquid-glass/glass-toast";
import type { Theme } from "./components/SiteChrome";
import { articles, navigationItems } from "./data/portfolio";
import { HomePage } from "./pages/HomePage";
import { ProjectsPage } from "./pages/ProjectsPage";
import {
  ArticlePage,
  ArticlesPage,
  NotFoundPage,
  PatentsPage,
  PublicationsPage,
} from "./pages/ResearchPages";

const THEME_STORAGE_KEY = "portfolio-theme";

function isTheme(value: string | null): value is Theme {
  return value === "light" || value === "dark";
}

function getSystemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function getInitialTheme(): Theme {
  try {
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (isTheme(storedTheme)) {
      return storedTheme;
    }
  } catch {
    return getSystemTheme();
  }
  return getSystemTheme();
}

function storeTheme(theme: Theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable in private browsing or restricted contexts.
  }
}

function ArticleRoute({
  theme,
  onThemeChange,
}: {
  theme: Theme;
  onThemeChange: (nextTheme: Theme) => void;
}) {
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find((item) => item.slug === slug);
  if (!article) {
    return <NotFoundPage theme={theme} onThemeChange={onThemeChange} />;
  }
  return (
    <ArticlePage
      article={article}
      theme={theme}
      onThemeChange={onThemeChange}
    />
  );
}

function AppShell({
  theme,
  onThemeChange,
}: {
  theme: Theme;
  onThemeChange: (nextTheme: Theme) => void;
}) {
  const location = useLocation();
  const pathname = location.pathname.replace(/\/$/, "") || "/";

  useEffect(() => {
    const article = articles.find(
      (item) => pathname === `/articles/${item.slug}`,
    );
    const navMatch = navigationItems.find((item) => item.href === pathname);
    const title = article
      ? `${article.title} | Midhun Prahash SR`
      : pathname === "/"
        ? "Midhun Prahash SR | AI/ML Portfolio"
        : navMatch
          ? `${navMatch.label} | Midhun Prahash SR`
          : "Page not found | Midhun Prahash SR";

    const descriptions: Record<string, string> = {
      "/projects":
        "AI and machine learning projects by Midhun Prahash SR, including Paperflow, CYPHER, UniChat, StudentAI, Proof Shield, and Indic TTS.",
      "/publications":
        "Publications by Midhun Prahash SR on transformer-based language understanding and psycholinguistic modeling, with IEEE Xplore and Google Scholar links.",
      "/patents":
        "Patent application by Midhun Prahash SR for personalized, inclusive, and adaptive learning support using agentic strategies.",
      "/articles":
        "Research notes on AI, retrieval systems, and neuromorphic language processing by Midhun Prahash SR.",
    };

    const description =
      article?.description ??
      descriptions[pathname] ??
      "AI engineering portfolio of Midhun Prahash SR: retrieval systems, voice AI, applied machine learning, and research.";
    document.title = title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
  }, [pathname]);

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname, location.hash]);

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={<HomePage theme={theme} onThemeChange={onThemeChange} />}
        />
        <Route
          path="/projects"
          element={<ProjectsPage theme={theme} onThemeChange={onThemeChange} />}
        />
        <Route
          path="/publications"
          element={
            <PublicationsPage theme={theme} onThemeChange={onThemeChange} />
          }
        />
        <Route
          path="/patents"
          element={<PatentsPage theme={theme} onThemeChange={onThemeChange} />}
        />
        <Route
          path="/articles"
          element={<ArticlesPage theme={theme} onThemeChange={onThemeChange} />}
        />
        <Route
          path="/articles/:slug"
          element={<ArticleRoute theme={theme} onThemeChange={onThemeChange} />}
        />
        <Route
          path="*"
          element={<NotFoundPage theme={theme} onThemeChange={onThemeChange} />}
        />
      </Routes>
      <GlassToaster title="Portfolio" />
    </>
  );
}

function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  function handleThemeChange(nextTheme: Theme) {
    setTheme(nextTheme);
    storeTheme(nextTheme);
  }

  return (
    <BrowserRouter>
      <AppShell theme={theme} onThemeChange={handleThemeChange} />
    </BrowserRouter>
  );
}

export default App;
