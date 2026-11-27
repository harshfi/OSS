import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { modules } from "@/components/learn/ModuleData";

interface RouteSeoConfig {
  title: string;
  description: string;
  canonicalPath?: string;
  robots?: string;
}

const DEFAULT_SEO: RouteSeoConfig = {
  title: "FirstPR — Make Your First Open-Source Contribution & Merged PR",
  description:
    "A guided, animated, hands-on path from 'what is a fork?' to your first merged Pull Request. Practice Git safely, find Good First Issues, and prepare for GSoC & LFX.",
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
    title: "Google Summer of Code (GSoC) Guide & Insights — FirstPR",
    description:
      "Everything you need to prepare for Google Summer of Code: selection rubric, communication matrix, trust ladder, proposal guide, and readiness audit.",
  },
  "/gsoc/orgs": {
    title: "GSoC Organizations Directory — FirstPR",
    description:
      "Browse and filter Google Summer of Code organizations by tech stack, category, and participation history.",
  },
  "/lfx": {
    title: "LFX Mentorship Guide & Insights — FirstPR",
    description:
      "Learn how Linux Foundation (LFX) Mentorship works, application timelines, stipends, and how to stand out as a mentee.",
  },
  "/programs": {
    title: "Open-Source Programs & Deadline Planner — FirstPR",
    description:
      "Track open-source mentorship programs like GSoC, LFX, Outreachy, and Season of Docs with timelines, stipends, and calendar exports.",
  },
  "/plan": {
    title: "Open-Source Programs & Deadline Planner — FirstPR",
    description:
      "Track open-source mentorship programs like GSoC, LFX, Outreachy, and Season of Docs with timelines, stipends, and calendar exports.",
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
