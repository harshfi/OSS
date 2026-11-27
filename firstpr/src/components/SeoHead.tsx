import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { modules } from "@/components/learn/ModuleData";

interface RouteSeoConfig {
  title: string;
  description: string;
  keywords?: string;
  canonicalPath?: string;
  robots?: string;
}

const DEFAULT_KEYWORDS =
  "FirstPR, open source, open source contribution, first pull request, first PR, good first issue, git tutorial, github fork, pull request workflow, GSoC, Google Summer of Code, LFX, Linux Foundation Mentorship, LFX Mentorship, Outreachy, GSoD, Google Season of Docs, Hacktoberfest";

const DEFAULT_SEO: RouteSeoConfig = {
  title: "FirstPR — Open Source, First Pull Request, GSoC & LFX Guide",
  description:
    "A guided, interactive path from 'what is a fork?' to your first merged Pull Request. Practice Git in a safe Terminal Lab, find Good First Issues, and prepare for Google Summer of Code (GSoC), Linux Foundation Mentorship (LFX), and Outreachy.",
  keywords: DEFAULT_KEYWORDS,
};

const ROUTE_SEO: Record<string, RouteSeoConfig> = {
  "/": DEFAULT_SEO,
  "/learn": {
    title: "Learn Open Source & Git (12 Modules) — FirstPR",
    description:
      "Step-by-step 12-module curriculum covering open-source basics, Git setup, forking, upstream remotes, branching, commit messages, Pull Requests, and code reviews.",
  },
  "/workflow": {
    title: "Interactive Fork-to-PR Workflow Visualizer — FirstPR",
    description:
      "See how GitHub forks, upstream remotes, local branches, commits, and Pull Requests work together in an interactive 9-step animated diagram.",
  },
  "/lab": {
    title: "Git Terminal Lab & Cheat Sheet — FirstPR",
    description:
      "Practice Git commands in a safe, browser-based virtual repository without fear of breaking anything, plus a quick Git cheat sheet.",
  },
  "/rescue": {
    title: "Git Rescue Guides ('I Messed Up') — FirstPR",
    description:
      "Step-by-step recovery guides for common Git mistakes: committed to main, merge conflicts, wrong branch, force push, and detached HEAD.",
  },
  "/issues": {
    title: "Find Good First Issues on GitHub — FirstPR",
    description:
      "Search live beginner-friendly 'good first issue' tickets across open-source GitHub repositories filtered by language and topic.",
  },
  "/gsoc": {
    title: "Google Summer of Code (GSoC) Guide, Proposal & Readiness — FirstPR",
    description:
      "Complete Google Summer of Code (GSoC) preparation guide: selection rubric, communication matrix, contributor trust ladder, proposal guide, and readiness audit.",
    keywords:
      "GSoC, Google Summer of Code, GSoC guide, GSoC proposal, GSoC readiness, GSoC selection rubric, open source mentorship, FirstPR",
  },
  "/gsoc/orgs": {
    title: "Google Summer of Code (GSoC) Organizations Directory — FirstPR",
    description:
      "Browse and filter Google Summer of Code (GSoC) mentoring organizations by tech stack, programming language, category, and participation history.",
    keywords:
      "GSoC organizations, Google Summer of Code organizations, GSoC org list, GSoC projects, open source organizations, FirstPR",
  },
  "/lfx": {
    title: "LFX Mentorship (Linux Foundation Mentorship) Guide — FirstPR",
    description:
      "Learn how Linux Foundation Mentorship (LFX Mentorship) works, application timelines, stipends, CNCF/Linux projects, and how to stand out as an LFX mentee.",
    keywords:
      "LFX, LFX Mentorship, Linux Foundation Mentorship, LFX stipend, LFX projects, CNCF mentorship, open source mentorship, FirstPR",
  },
  "/programs": {
    title: "Open-Source Programs Planner (GSoC, LFX, Outreachy, GSoD) — FirstPR",
    description:
      "Track open-source mentorship programs including Google Summer of Code (GSoC), Linux Foundation Mentorship (LFX), Outreachy, Google Season of Docs (GSoD), and Hacktoberfest with deadlines and stipends.",
    keywords:
      "GSoC, Google Summer of Code, LFX, Linux Foundation Mentorship, Outreachy, GSoD, Google Season of Docs, Hacktoberfest, open source programs, open source stipends, FirstPR",
  },
  "/plan": {
    title: "Open-Source Programs Planner (GSoC, LFX, Outreachy, GSoD) — FirstPR",
    description:
      "Track open-source mentorship programs including Google Summer of Code (GSoC), Linux Foundation Mentorship (LFX), Outreachy, and Google Season of Docs (GSoD) with timelines and stipends.",
    keywords:
      "GSoC, Google Summer of Code, LFX, Linux Foundation Mentorship, Outreachy, GSoD, Google Season of Docs, open source programs, FirstPR",
    canonicalPath: "/programs",
  },
  "/ai-policy": {
    title: "AI Policy in Open Source Contributions — FirstPR",
    description:
      "Understand maintainer expectations and best practices around using AI coding assistants in open-source Pull Requests and proposals.",
  },
  "/progress": {
    title: "My Progress — FirstPR",
    description: "Track your open-source learning progress on FirstPR.",
    robots: "noindex, follow",
  },
};

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function resolveSeo(pathname: string): RouteSeoConfig {
  if (pathname.startsWith("/learn/")) {
    const id = pathname.replace("/learn/", "").split("/")[0];
    const mod = modules.find((m) => m.id === id);
    if (mod) {
      return {
        title: `Module ${mod.id}: ${mod.title} — FirstPR`,
        description: `${mod.description} Interactive open-source contribution lesson on FirstPR.`,
      };
    }
  }
  return ROUTE_SEO[pathname] ?? DEFAULT_SEO;
}

export function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = resolveSeo(pathname);
    const baseUrl = (
      import.meta.env.VITE_SITE_URL || "https://firstpr.in"
    ).replace(/\/$/, "");
    const canonicalUrl = `${baseUrl}${seo.canonicalPath ?? pathname}`;

    document.title = seo.title;
    upsertMeta("name", "description", seo.description);
    upsertMeta("name", "keywords", seo.keywords ?? DEFAULT_KEYWORDS);
    upsertMeta("name", "robots", seo.robots ?? "index, follow");
    upsertCanonical(canonicalUrl);

    upsertMeta("property", "og:title", seo.title);
    upsertMeta("property", "og:description", seo.description);
    upsertMeta("property", "og:url", canonicalUrl);

    upsertMeta("name", "twitter:title", seo.title);
    upsertMeta("name", "twitter:description", seo.description);
  }, [pathname]);

  return null;
}
