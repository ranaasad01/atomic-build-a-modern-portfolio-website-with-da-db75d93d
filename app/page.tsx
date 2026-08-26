"use client";

import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { ArrowRight, Code2 as Github, Star, Sparkles, Code2, Layers, Zap, Globe, Terminal, Heart } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

const FEATURED_PROJECTS = [
  {
    id: "luminary",
    title: "Luminary Design System",
    description:
      "A comprehensive component library powering 12 production apps. Built with React, TypeScript, and Storybook. Reduced design-to-code time by 60%.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/08b5bfcbada74c8983a8c938f98c7728.png",
    tags: ["React", "TypeScript", "Storybook", "Figma"],
    href: "/projects",
    accent: "from-violet-500/20 to-indigo-500/10",
  },
  {
    id: "pulse",
    title: "Pulse Analytics Platform",
    description:
      "Real-time data visualization for e-commerce teams. Processes 2M+ events per day with sub-second latency using WebSockets and D3.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/77e1e29364b84036a65e9c219cc28f59.png",
    tags: ["Next.js", "D3.js", "WebSockets", "PostgreSQL"],
    href: "/projects",
    accent: "from-emerald-500/20 to-teal-500/10",
  },
  {
    id: "orbit",
    title: "Orbit Collaboration App",
    description:
      "Async-first workspace for distributed teams. Features AI-powered meeting summaries, threaded discussions, and deep integrations with 30+ tools.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/4f2d258e7c9a4bc28c190ccc76e3e1b3.jpg",
    tags: ["Next.js", "OpenAI", "Prisma", "Redis"],
    href: "/projects",
    accent: "from-amber-500/20 to-orange-500/10",
  },
];

const SERVICES = [
  {
    icon: Code2,
    title: "Full-Stack Engineering",
    description:
      "End-to-end product development from database schema to polished UI. Specializing in React, Next.js, Node.js, and cloud-native architectures.",
  },
  {
    icon: Layers,
    title: "Design Systems",
    description:
      "Scalable component libraries that bridge design and engineering. Consistent tokens, accessible primitives, and thorough documentation.",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description:
      "Diagnosing and eliminating bottlenecks across the stack. Core Web Vitals, bundle analysis, query optimization, and caching strategies.",
  },
  {
    icon: Globe,
    title: "API Architecture",
    description:
      "Designing robust REST and GraphQL APIs with thoughtful versioning, rate limiting, and developer-friendly documentation.",
  },
  {
    icon: Terminal,
    title: "DevOps & CI/CD",
    description:
      "Automated pipelines, containerized deployments, and infrastructure-as-code. Shipping with confidence using GitHub Actions and Terraform.",
  },
  {
    icon: Heart,
    title: "Technical Consulting",
    description:
      "Architecture reviews, technology selection, and team mentorship. Helping startups and scale-ups make decisions that age well.",
  },
];

const STATS = [
  { value: "8+", label: "Years building" },
  { value: "40+", label: "Projects shipped" },
  { value: "12", label: "Open-source repos" },
  { value: "3", label: "Startups advised" },
];

const TESTIMONIALS = [
  {
    id: "t1",
    quote:
      "Alex rewrote our entire frontend in six weeks without a single regression. The codebase is now something the whole team is proud of.",
    author: "Priya Nair",
    role: "CTO, Fieldwork Labs",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Startups%20advised",
  },
  {
    id: "t2",
    quote:
      "Rare to find someone who can hold a design conversation in the morning and a systems-architecture conversation in the afternoon. Alex does both.",
    author: "Marcus Chen",
    role: "Product Lead, Driftwood",
    avatar: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/30d3d0e5860c49e3bff2d80b4427c2a9.jpg",
  },
  {
    id: "t3",
    quote:
      "Our Lighthouse scores went from the 40s to consistent 98s after Alex's performance audit. The impact on conversion was immediate.",
    author: "Sofia Reyes",
    role: "Founder, Cartago Studio",
    avatar: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/a86411b0c26c4396b18b6fd23ec61305.jpg",
  },
];

const heroTextVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut", delay: i * 0.12 },
  }),
};

const glowVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.2, ease: "easeOut" },
  },
};

export default function HomePage() {
  const t = useTranslations();

  return (
    <main className="relative overflow-hidden">
      {/* HERO */}
      <section
        id="home"
        className="relative min-h-[92vh] flex items-center pt-24 pb-20 md:pt-32 md:pb-28"
      >
        <motion.div
          className="pointer-events-none absolute inset-0 -z-10"
          variants={glowVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-[var(--primary)]/10 blur-[120px]" />
          <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-violet-500/5 blur-[100px]" />
        </motion.div>

        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div
                custom={0}
                variants={heroTextVariants}
                initial="hidden"
                animate="visible"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--primary)]/30 bg-[var(--primary)]/10 text-[var(--primary)] text-sm font-medium mb-6"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {t("hero.badge")}
              </motion.div>

              <motion.h1
                custom={1}
                variants={heroTextVariants}
                initial="hidden"
                animate="visible"
                className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-[1.05] mb-6"
              >
                {t("hero.headline1")}
                <span className="block text-[var(--primary)]">
                  {t("hero.headline2")}
                </span>
              </motion.h1>

              <motion.p
                custom={2}
                variants={heroTextVariants}
                initial="hidden"
                animate="visible"
                className="text-lg text-[var(--muted-foreground)] leading-relaxed max-w-lg mb-10 text-pretty"
              >
                {t("hero.subheadline")}
              </motion.p>

              <motion.div
                custom={3}
                variants={heroTextVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-wrap gap-4"
              >
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--primary)] text-white font-semibold text-sm hover:opacity-90 transition-all duration-300 shadow-[0_0_24px_-4px_rgba(168,85,247,0.5)] hover:shadow-[0_0_32px_-2px_rgba(168,85,247,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                >
                  {t("hero.cta.primary")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 bg-white/5 text-[var(--foreground)] font-semibold text-sm hover:bg-white/10 hover:border-white/20 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                >
                  {t("hero.cta.secondary")}
                </Link>
              </motion.div>

              <motion.div
                custom={4}
                variants={heroTextVariants}
                initial="hidden"
                animate="visible"
                className="flex items-center gap-6 mt-12 pt-8 border-t border-white/10"
              >
                {STATS.slice(0, 3).map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-bold text-[var(--foreground)]">
                      {stat.value}
                    </p>
                    <p className="text-xs text-[var(--muted-foreground)] mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div
              custom={2}
              variants={heroTextVariants}
              initial="hidden"
              animate="visible"
              className="relative hidden lg:block"
            >
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_8px_64px_-16px_rgba(0,0,0,0.6)]">
                <img
                  src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/6e136badcf1c4470987eb07ce5ca1d76.jpg"
                  alt="Alex Rivera's development workspace"
                  className="w-full h-[480px] object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.5)]" />
                    <p className="text-sm text-white/90 font-medium">
                      {t("hero.statusCard.available")}
                    </p>
                  </div>
                  <p className="text-xs text-white/50 mt-1 ml-5">
                    {t("hero.statusCard.location")}
                  </p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 rounded-xl bg-[var(--primary)] px-3 py-2 shadow-lg">
                <div className="flex items-center gap-1.5">
                  <Star className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                  <span className="text-xs font-bold text-white">
                    {t("hero.badge.topRated")}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <Reveal>
        <section id="projects" className="py-24 md:py-32">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="flex items-end justify-between mb-14">
              <div>
                <p className="text-[var(--primary)] text-sm font-semibold uppercase tracking-widest mb-3">
                  {t("projects.eyebrow")}
                </p>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--foreground)]">
                  {t("projects.heading")}
                </h2>
              </div>
              <Link
                href="/projects"
                className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors duration-200"
              >
                {t("projects.viewAll")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid md:grid-cols-3 gap-6"
            >
              {FEATURED_PROJECTS.map((project, i) => (
                <motion.div
                  key={project.id}
                  variants={scaleIn}
                  custom={i}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="group relative rounded-2xl border border-white/10 bg-white/3 overflow-hidden hover:border-white/20 transition-all duration-300 shadow-[0_1px_2px_rgba(0,0,0,0.2),0_8px_32px_-8px_rgba(0,0,0,0.4)] hover:shadow-[0_4px_48px_-8px_rgba(0,0,0,0.6)]"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className={"absolute inset-0 bg-gradient-to-br " + project.accent} />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-[var(--foreground)] mb-2 group-hover:text-[var(--primary)] transition-colors duration-200">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[var(--muted-foreground)] leading-relaxed mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full text-xs font-medium bg-white/5 text-[var(--muted-foreground)] border border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Link
                    href={project.href}
                    className="absolute inset-0"
                    aria-label={"View " + project.title}
                  />
                </motion.div>
              ))}
            </motion.div>

            <div className="mt-8 text-center md:hidden">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors duration-200"
              >
                {t("projects.viewAll")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </Reveal>

      {/* SERVICES */}
      <Reveal>
        <section
          id="about"
          className="py-24 md:py-32 bg-white/2 border-y border-white/10"
        >
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="max-w-2xl mb-16">
              <p className="text-[var(--primary)] text-sm font-semibold uppercase tracking-widest mb-3">
                {t("services.eyebrow")}
              </p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--foreground)] mb-4">
                {t("services.heading")}
              </h2>
              <p className="text-[var(--muted-foreground)] leading-relaxed text-lg text-pretty">
                {t("services.subheading")}
              </p>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {SERVICES.map((service, i) => {
                const Icon = service.icon;
                return (
                  <motion.div
                    key={service.title}
                    variants={fadeInUp}
                    custom={i}
                    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                    className="rounded-2xl border border-white/10 bg-white/3 p-6 hover:border-[var(--primary)]/30 hover:bg-[var(--primary)]/5 transition-all duration-300 shadow-[0_1px_2px_rgba(0,0,0,0.1),0_4px_16px_-4px_rgba(0,0,0,0.3)]"
                  >
                    <div className="inline-flex items-center justify-center h-11 w-11 rounded-xl bg-[var(--primary)]/15 border border-[var(--primary)]/20 mb-4">
                      <Icon
                        className="h-5 w-5 text-[var(--primary)]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-base font-bold text-[var(--foreground)] mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                      {service.description}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* TESTIMONIALS */}
      <Reveal>
        <section className="py-24 md:py-32">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="text-center max-w-xl mx-auto mb-16">
              <p className="text-[var(--primary)] text-sm font-semibold uppercase tracking-widest mb-3">
                {t("testimonials.eyebrow")}
              </p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--foreground)]">
                {t("testimonials.heading")}
              </h2>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid md:grid-cols-3 gap-6"
            >
              {TESTIMONIALS.map((item, i) => (
                <motion.figure
                  key={item.id}
                  variants={fadeInUp}
                  custom={i}
                  className="rounded-2xl border border-white/10 bg-white/3 p-7 shadow-[0_1px_2px_rgba(0,0,0,0.1),0_8px_24px_-8px_rgba(0,0,0,0.3)]"
                >
                  <blockquote className="text-[var(--foreground)]/85 text-sm leading-relaxed mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <figcaption className="flex items-center gap-3">
                    <img
                      src={item.avatar}
                      alt={item.author}
                      className="h-10 w-10 rounded-full object-cover border border-white/10"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[var(--foreground)]">
                        {item.author}
                      </p>
                      <p className="text-xs text-[var(--muted-foreground)]">
                        {item.role}
                      </p>
                    </div>
                  </figcaption>
                </motion.figure>
              ))}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* STATS BAND */}
      <Reveal>
        <section className="py-16 border-y border-white/10 bg-[var(--primary)]/8">
          <div className="container mx-auto px-6 max-w-5xl">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
            >
              {STATS.map((stat) => (
                <motion.div key={stat.label} variants={scaleIn}>
                  <p className="text-4xl md:text-5xl font-bold text-[var(--primary)] tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-sm text-[var(--foreground)]/70 mt-2 font-medium">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* CTA */}
      <Reveal>
        <section id="contact" className="py-24 md:py-32">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <div className="relative rounded-3xl border border-white/10 bg-white/3 px-8 py-16 md:px-16 overflow-hidden shadow-[0_8px_64px_-16px_rgba(0,0,0,0.5)]">
              <div className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/10 via-transparent to-violet-500/5" />
              </div>

              <p className="text-[var(--primary)] text-sm font-semibold uppercase tracking-widest mb-4">
                {t("cta.eyebrow")}
              </p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--foreground)] mb-5 text-balance">
                {t("cta.heading")}
              </h2>
              <p className="text-[var(--muted-foreground)] leading-relaxed text-lg max-w-xl mx-auto mb-10 text-pretty">
                {t("cta.body")}
              </p>

              <div className="flex flex-wrap justify-center gap-4 mb-12">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[var(--primary)] text-white font-semibold text-sm hover:opacity-90 transition-all duration-300 shadow-[0_0_28px_-4px_rgba(168,85,247,0.5)] hover:shadow-[0_0_40px_-2px_rgba(168,85,247,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                >
                  {t("cta.button.primary")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="mailto:alex@example.com"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/10 bg-white/5 text-[var(--foreground)] font-semibold text-sm hover:bg-white/10 hover:border-white/20 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                >
                  {t("cta.button.email")}
                </a>
              </div>

              <div className="flex justify-center gap-5">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors duration-200"
                >
                  <Github className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors duration-200"
                >
                  <Globe className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
