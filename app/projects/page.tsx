"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowRight, ExternalLink, Code2 as Github, Star } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { staggerContainer } from "@/lib/motion";
import { cn } from "@/lib/utils";

const PROJECTS = [
  {
    id: "1",
    title: "Luminary AI",
    description:
      "A conversational AI platform with real-time streaming responses, semantic search, and a custom fine-tuned model pipeline. Built for enterprise teams that need private, on-premise LLM deployments.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/af67550b8ebc4eda89d95deeb23b197b.png",
    tags: ["Next.js", "Python", "LangChain", "Postgres"],
    category: "AI/ML",
    href: "https://github.com/alexmorgan",
    liveHref: "https://luminary.ai",
    featured: true,
    stars: 1240,
  },
  {
    id: "2",
    title: "Forma Design System",
    description:
      "An open-source component library and design token system used by 30+ teams. Ships with Figma variables, Storybook docs, and full accessibility compliance out of the box.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/765331f791b440a094ef97bf0b26ffb6.png",
    tags: ["React", "TypeScript", "Storybook", "Figma"],
    category: "Design",
    href: "https://github.com/alexmorgan",
    liveHref: "https://forma.design",
    featured: true,
    stars: 892,
  },
  {
    id: "3",
    title: "Meridian",
    description:
      "A full-stack SaaS analytics dashboard with multi-tenant architecture, real-time WebSocket charts, and a custom query builder. Handles 2M+ events per day.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/485cb645046b4c799414adf9168b25de.jpg",
    tags: ["Next.js", "Supabase", "Recharts", "Redis"],
    category: "Web Dev",
    href: "https://github.com/alexmorgan",
    liveHref: "https://meridian.app",
    featured: true,
    stars: 543,
  },
  {
    id: "4",
    title: "Patchwork CMS",
    description:
      "A headless CMS with a block-based visual editor, live preview, and a GraphQL API. Designed for editorial teams who need flexibility without sacrificing developer experience.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/0e7c66bae95c4c0c9b594d4e1b3f2185.png",
    tags: ["Remix", "GraphQL", "Prisma", "S3"],
    category: "Web Dev",
    href: "https://github.com/alexmorgan",
    liveHref: "https://patchwork.dev",
    featured: false,
    stars: 317,
  },
  {
    id: "5",
    title: "Spectra",
    description:
      "An open-source color palette generator powered by perceptual color science. Exports to CSS variables, Tailwind config, Figma tokens, and Swift/Kotlin color assets.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/f825363b50bf41d6bdbc6b136d0baa71.jpg",
    tags: ["Svelte", "OKLCH", "Canvas API"],
    category: "Open Source",
    href: "https://github.com/alexmorgan",
    liveHref: "https://spectra.tools",
    featured: false,
    stars: 2100,
  },
  {
    id: "6",
    title: "Motif",
    description:
      "A motion design toolkit for React. Provides composable animation primitives, a timeline editor, and export to Lottie JSON. Inspired by the gap between code and After Effects.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/71f7fe56357043a8bcb216d64aa24258.jpg",
    tags: ["React", "WebGL", "Framer Motion", "Lottie"],
    category: "Open Source",
    href: "https://github.com/alexmorgan",
    liveHref: "https://motif.dev",
    featured: false,
    stars: 1580,
  },
  {
    id: "7",
    title: "Cartographer",
    description:
      "A geospatial data visualization platform for urban planners. Renders millions of data points via WebGL, supports custom layer composition, and exports publication-ready maps.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/df337e14d1b8432dae967d6bfab339b3.jpg",
    tags: ["Deck.gl", "MapLibre", "Python", "FastAPI"],
    category: "AI/ML",
    href: "https://github.com/alexmorgan",
    liveHref: "https://cartographer.io",
    featured: false,
    stars: 428,
  },
  {
    id: "8",
    title: "Baseline UI",
    description:
      "A minimal, zero-dependency UI kit for rapid prototyping. Ships as a single CSS file with a utility-first approach and a curated set of layout primitives.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/bb3bf2c732bc4d69b932d026d4451586.png",
    tags: ["CSS", "PostCSS", "Design Tokens"],
    category: "Design",
    href: "https://github.com/alexmorgan",
    liveHref: "https://baseline.style",
    featured: false,
    stars: 760,
  },
  {
    id: "9",
    title: "Relay",
    description:
      "A real-time collaborative whiteboard built on CRDTs. Supports infinite canvas, multiplayer cursors, sticky notes, and shape drawing with sub-10ms sync latency.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/28d83135c7f2418abeacd7fe2e5bac1f.jpg",
    tags: ["Next.js", "Yjs", "WebSockets", "Canvas"],
    category: "Web Dev",
    href: "https://github.com/alexmorgan",
    liveHref: "https://relay.so",
    featured: false,
    stars: 695,
  },
];

const CATEGORIES = [
  "All",
  "Web Dev",
  "Design",
  "AI/ML",
  "Open Source",
] as const;
type Category = (typeof CATEGORIES)[number];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.25, ease: "easeIn" },
  },
};

function formatStars(n: number): string {
  if (n >= 1000) {
    return (n / 1000).toFixed(1) + "k";
  }
  return String(n);
}

interface ProjectCardProps {
  project: (typeof PROJECTS)[number];
  t: ReturnType<typeof useTranslations>;
}

function ProjectCard({ project, t }: ProjectCardProps) {
  return (
    <motion.article
      layout
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/4 backdrop-blur-sm shadow-[0_1px_2px_rgba(0,0,0,0.2),0_8px_32px_-8px_rgba(0,0,0,0.4)] transition-shadow duration-300 hover:shadow-[0_2px_4px_rgba(0,0,0,0.3),0_16px_48px_-8px_rgba(0,0,0,0.5)]"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-white/5">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {project.featured && (
          <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-xs font-semibold text-white">
            <Star className="h-3 w-3" aria-hidden="true" />
            {t("projects.featured")}
          </span>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {/* Hover links overlay */}
        <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 transition-all duration-300 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0">
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("projects.viewOnGithub")}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur-sm transition-colors hover:bg-[var(--accent)] hover:text-white"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={project.liveHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("projects.viewLive")}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur-sm transition-colors hover:bg-[var(--accent)] hover:text-white"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-base font-semibold leading-snug text-[var(--foreground)]">
            {project.title}
          </h2>
          {project.stars > 0 && (
            <span className="flex shrink-0 items-center gap-1 text-xs text-white/40">
              <Star className="h-3 w-3" aria-hidden="true" />
              {formatStars(project.stars)}
            </span>
          )}
        </div>
        <p className="flex-1 text-sm leading-relaxed text-[var(--muted-foreground)]">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/10 px-2.5 py-0.5 text-xs text-[var(--muted-foreground)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsPage() {
  const t = useTranslations();
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered = useMemo(
    () =>
      activeCategory === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === activeCategory),
    [activeCategory],
  );

  const totalByCategory = useMemo(() => {
    const counts: Record<string, number> = { All: PROJECTS.length };
    for (const cat of CATEGORIES.slice(1)) {
      counts[cat] = PROJECTS.filter((p) => p.category === cat).length;
    }
    return counts;
  }, []);

  return (
    <main className="min-h-screen bg-[var(--background)]">
      {/* Hero */}
      <Reveal>
        <section className="relative overflow-hidden px-6 pb-16 pt-28 md:pt-36">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 -translate-y-1/4 rounded-full bg-[var(--accent)] opacity-[0.06] blur-[120px]"
          />
          <div className="relative mx-auto max-w-5xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mb-4 text-sm font-medium uppercase tracking-widest text-[var(--accent)]"
            >
              {t("projects.eyebrow")}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.08 }}
              className="text-balance text-5xl font-bold tracking-tight text-[var(--foreground)] md:text-7xl"
            >
              {t("projects.heroTitle")}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.18 }}
              className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-[var(--muted-foreground)] md:text-xl"
            >
              {t("projects.heroSubtitle")}
            </motion.p>
          </div>
        </section>
      </Reveal>

      {/* Filter Pills */}
      <Reveal delay={0.05}>
        <section className="sticky top-16 z-20 border-b border-white/10 bg-[var(--background)]/80 px-6 py-4 backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl items-center gap-2 overflow-x-auto pb-0.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "relative shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                  activeCategory === cat
                    ? "bg-[var(--primary)] text-white"
                    : "border border-white/10 bg-white/5 text-[var(--muted-foreground)] hover:border-white/20 hover:text-[var(--foreground)]",
                )}
                aria-pressed={activeCategory === cat}
              >
                {cat}
                <span
                  className={cn(
                    "ml-1.5 rounded-full px-1.5 py-0.5 text-xs",
                    activeCategory === cat
                      ? "bg-white/20 text-white/80"
                      : "bg-white/10 text-[var(--muted-foreground)]",
                  )}
                >
                  {totalByCategory[cat]}
                </span>
              </button>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Project Grid */}
      <section className="px-6 py-14">
        <div className="mx-auto max-w-5xl">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={activeCategory}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((project) => (
                <ProjectCard key={project.id} project={project} t={t} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-24 text-center text-[var(--muted-foreground)]"
            >
              {t("projects.empty")}
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Strip */}
      <Reveal>
        <section className="px-6 pb-24 pt-4">
          <div className="mx-auto max-w-5xl">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/4 px-8 py-12 text-center shadow-[0_1px_2px_rgba(0,0,0,0.2),0_8px_32px_-8px_rgba(0,0,0,0.4)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[var(--primary)]/10 via-transparent to-transparent"
              />
              <p className="mb-2 text-sm font-medium uppercase tracking-widest text-[var(--primary)]">
                {t("projects.ctaEyebrow")}
              </p>
              <h2 className="mb-3 text-2xl font-bold tracking-tight text-[var(--foreground)] md:text-3xl">
                {t("projects.ctaTitle")}
              </h2>
              <p className="mx-auto mb-8 max-w-md text-base leading-relaxed text-[var(--muted-foreground)]">
                {t("projects.ctaSubtitle")}
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 hover:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                {t("projects.ctaButton")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
