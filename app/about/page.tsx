"use client";

import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { MapPin, Mail, Calendar, ArrowRight, Code2, Server, Wrench, Palette } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
type BRAND = any;
const BRAND: any = [];
import { fadeInUp, staggerContainer, fadeInLeft as slideInLeft, fadeInRight as slideInRight } from "@/lib/motion";
import { cn } from "@/lib/utils";

const EXPERIENCES = [
  {
    id: "exp1",
    role: "Senior Full-Stack Engineer",
    company: "Luminary Labs",
    period: "2022 — Present",
    description:
      "Lead development of a real-time collaboration platform serving 80k+ monthly active users. Architected a microservices backend with Node.js and Kubernetes, and drove a 40% reduction in page load times through aggressive performance optimization.",
  },
  {
    id: "exp2",
    role: "Frontend Engineer",
    company: "Prism Digital",
    period: "2020 — 2022",
    description:
      "Built and maintained a design system used across 12 product teams. Delivered pixel-perfect React interfaces from Figma specs and introduced automated visual regression testing that cut UI bugs by 60%.",
  },
  {
    id: "exp3",
    role: "Software Developer",
    company: "Wavefront Studio",
    period: "2018 — 2020",
    description:
      "Developed interactive data-visualization dashboards for media clients using D3.js and Vue. Collaborated closely with designers to ship polished, accessible experiences on tight broadcast deadlines.",
  },
  {
    id: "exp4",
    role: "Junior Developer",
    company: "Codebase Co.",
    period: "2016 — 2018",
    description:
      "Contributed to e-commerce builds on Shopify and WordPress, wrote REST API integrations, and gained a solid foundation in agile workflows and code review culture.",
  },
];

const SKILL_GROUPS = [
  {
    id: "frontend",
    label: "Frontend",
    icon: Code2,
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 92 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Framer Motion", level: 82 },
      { name: "Vue / Nuxt", level: 75 },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    icon: Server,
    skills: [
      { name: "Node.js / Express", level: 90 },
      { name: "PostgreSQL", level: 85 },
      { name: "GraphQL", level: 80 },
      { name: "Redis", level: 72 },
      { name: "Python / FastAPI", level: 68 },
    ],
  },
  {
    id: "tools",
    label: "Tools & Infra",
    icon: Wrench,
    skills: [
      { name: "Docker / Kubernetes", level: 78 },
      { name: "AWS / Vercel", level: 85 },
      { name: "Git / GitHub Actions", level: 92 },
      { name: "Figma", level: 80 },
      { name: "Playwright / Vitest", level: 75 },
    ],
  },
  {
    id: "design",
    label: "Design",
    icon: Palette,
    skills: [
      { name: "UI / UX Design", level: 78 },
      { name: "Design Systems", level: 85 },
      { name: "Motion Design", level: 72 },
      { name: "Accessibility (WCAG)", level: 88 },
      { name: "Brand Identity", level: 65 },
    ],
  },
];

const barVariant: Variants = {
  hidden: { scaleX: 0 },
  visible: (level: number) => ({
    scaleX: level / 100,
    transition: { duration: 0.8, ease: "easeOut", delay: 0.1 },
  }),
};

const lineVariant: Variants = {
  hidden: { scaleY: 0 },
  visible: {
    scaleY: 1,
    transition: { duration: 1.2, ease: "easeOut" },
  },
};

export default function AboutPage() {
  const t = useTranslations();

  return (
    <main className="min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden border-b border-[hsl(var(--border))] px-6 py-24 md:py-32">
        {/* Decorative mesh glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 80% 40%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 70%)",
          }}
        />

        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Left — heading */}
          <Reveal>
            <motion.div variants={slideInLeft} initial="hidden" animate="visible">
              <span className="mb-4 inline-block rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                {t("about.eyebrow")}
              </span>
              <h1 className="mt-4 text-5xl font-extrabold leading-[1.08] tracking-tight text-balance md:text-6xl lg:text-7xl">
                {t("about.heroHeading")}
              </h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
                {t("about.heroSub")}
              </p>
              <div className="mt-8 flex flex-wrap gap-4 text-sm text-[hsl(var(--muted-foreground))]">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  {BRAND.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  {BRAND.email}
                </span>
              </div>
            </motion.div>
          </Reveal>

          {/* Right — decorative avatar block */}
          <Reveal delay={0.15}>
            <motion.div
              variants={slideInRight}
              initial="hidden"
              animate="visible"
              className="flex justify-center lg:justify-end"
            >
              <div className="relative">
                {/* Outer ring */}
                <div className="absolute -inset-4 rounded-full border border-[var(--accent)]/20 opacity-60" />
                <div className="absolute -inset-8 rounded-full border border-[var(--accent)]/10 opacity-40" />
                {/* Avatar */}
                <div className="relative h-56 w-56 overflow-hidden rounded-full border-2 border-[var(--accent)]/40 shadow-[0_0_60px_-10px_var(--accent)]">
                  <img
                    src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/563f772b85ed466aaeccf9b00f37b393.jpg"
                    alt={t("about.avatarAlt")}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      const el = e.currentTarget as HTMLImageElement;
                      el.style.display = "none";
                    }}
                  />
                  {/* Fallback gradient */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center text-5xl font-black text-[var(--accent)]"
                    style={{
                      background:
                        "linear-gradient(135deg, hsl(var(--card)) 0%, hsl(var(--background)) 100%)",
                    }}
                  >
                    AR
                  </div>
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-3 -right-3 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-2 shadow-lg">
                  <p className="text-xs font-semibold text-[hsl(var(--foreground))]">8+ {t("about.yearsBadge")}</p>
                  <p className="text-[10px] text-[hsl(var(--muted-foreground))]">{t("about.yearsBadgeSub")}</p>
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </section>

      {/* ── Bio ── */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
            </div>
          </Reveal>
        </div>
      </section>

    </main>
  );
}
