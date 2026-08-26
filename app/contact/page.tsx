"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Code2 as Github, Briefcase as Linkedin, MessageCircle as Twitter, Send, CheckCircle, MapPin, Clock, ArrowRight } from 'lucide-react';
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/Reveal";
type BRAND = any;
const BRAND: any = [];
type socialLinks = any;
const socialLinks: any = [];
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

const CONTACT_METHODS = [
  {
    key: "github",
    icon: Github,
    label: "GitHub",
    handle: "github.com/alexmorgan",
    href: "https://github.com/alexmorgan",
    color: "hover:text-white hover:shadow-[0_0_20px_rgba(255,255,255,0.15)]",
    border: "hover:border-white/30",
  },
  {
    key: "linkedin",
    icon: Linkedin,
    label: "LinkedIn",
    handle: "linkedin.com/in/alexmorgandev",
    href: "https://linkedin.com/in/alexmorgandev",
    color: "hover:text-[var(--accent)] hover:shadow-[0_0_20px_rgba(139,92,246,0.25)]",
    border: "hover:border-[var(--accent)]/40",
  },
  {
    key: "twitter",
    icon: Twitter,
    label: "Twitter / X",
    handle: "@alexmorgandev",
    href: "https://twitter.com/alexmorgandev",
    color: "hover:text-[var(--accent)] hover:shadow-[0_0_20px_rgba(139,92,246,0.25)]",
    border: "hover:border-[var(--accent)]/40",
  },
  {
    key: "email",
    icon: Mail,
    label: "Email",
    handle: BRAND.email,
    href: `mailto:${BRAND.email}`,
    color: "hover:text-[var(--accent)] hover:shadow-[0_0_20px_rgba(139,92,246,0.25)]",
    border: "hover:border-[var(--accent)]/40",
  },
];

export default function ContactPage() {
  const t = useTranslations();

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function validate() {
    const next: typeof errors = {};
    if (!form.name.trim()) next.name = t("contact.form.errorName");
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = t("contact.form.errorEmail");
    if (!form.message.trim() || form.message.trim().length < 10)
      next.message = t("contact.form.errorMessage");
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1400));
    setSubmitting(false);
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  }

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[520px] rounded-full bg-[var(--accent)]/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[320px] w-[320px] rounded-full bg-[var(--accent)]/6 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-24 md:py-32">

        {/* Hero */}
        <Reveal className="mb-16 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-1.5 text-xs font-medium tracking-widest text-[var(--accent)] uppercase mb-6">
            {t("contact.badge")}
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--foreground)] text-balance leading-[1.1] mb-5">
            {t("contact.hero.title")}
          </h1>
          <p className="mx-auto max-w-xl text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed text-pretty">
            {t("contact.hero.subtitle")}
          </p>
        </Reveal>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">

          {/* Contact form — left / wider */}
          <Reveal className="lg:col-span-3">
            <div className="relative rounded-2xl border border-white/8 bg-white/4 backdrop-blur-sm p-8 shadow-[0_1px_2px_rgba(0,0,0,0.12),0_16px_48px_-12px_rgba(0,0,0,0.4)]">
              {/* Success toast */}
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-x-6 top-6 z-20 flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/15 px-5 py-4 text-emerald-300 shadow-lg"
                >
                  <CheckCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-medium">{t("contact.form.success")}</span>
                </motion.div>
              )}

              <h2 className="text-xl font-semibold text-[var(--foreground)] mb-6">
                {t("contact.form.heading")}
              </h2>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-[var(--foreground)] mb-1.5"
                  >
                    {t("contact.form.labelName")}
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder={t("contact.form.placeholderName")}
                    className={`w-full rounded-xl border bg-white/5 px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--accent)]/60 focus:border-[var(--accent)]/50 ${
                      errors.name ? "border-red-500/60" : "border-white/10"
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-[var(--foreground)] mb-1.5"
                  >
                    {t("contact.form.labelEmail")}
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder={t("contact.form.placeholderEmail")}
                    className={`w-full rounded-xl border bg-white/5 px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--accent)]/60 focus:border-[var(--accent)]/50 ${
                      errors.email ? "border-red-500/60" : "border-white/10"
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-[var(--foreground)] mb-1.5"
                  >
                    {t("contact.form.labelMessage")}
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    placeholder={t("contact.form.placeholderMessage")}
                    className={`w-full resize-none rounded-xl border bg-white/5 px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--accent)]/60 focus:border-[var(--accent)]/50 ${
                      errors.message ? "border-red-500/60" : "border-white/10"
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                  )}
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={{ scale: submitting ? 1 : 1.02 }}
                  whileTap={{ scale: submitting ? 1 : 0.98 }}
                  className="group relative w-full flex items-center justify-center gap-2.5 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.35)] transition-all duration-300 hover:shadow-[0_0_32px_rgba(139,92,246,0.55)] disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
                >
                  {submitting ? (
                    <>
                      <svg
                        className="h-4 w-4 animate-spin"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"
                        />
                      </svg>
                      {t("contact.form.sending")}
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      {t("contact.form.submit")}
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </Reveal>

          {/* Right panel */}
          <div className="lg:col-span-2 flex flex-col gap-6">

            {/* Availability card */}
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-white/8 bg-white/4 backdrop-blur-sm p-6 shadow-[0_1px_2px_rgba(0,0,0,0.1),0_8px_24px_-8px_rgba(0,0,0,0.3)]">
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-emerald-500/25 bg-emerald-500/10">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-emerald-300 mb-1">
                      {t("contact.availability.status")}
                    </p>
                    <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">
                      {t("contact.availability.detail")}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-3 border-t border-white/6 pt-5">
                  <div className="flex items-center gap-3 text-xs text-[var(--muted-foreground)]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <span>{BRAND.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[var(--muted-foreground)]">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <span>{t("contact.availability.responseTime")}</span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Social links */}
            <Reveal delay={0.14}>
              <div className="rounded-2xl border border-white/8 bg-white/4 backdrop-blur-sm p-6 shadow-[0_1px_2px_rgba(0,0,0,0.1),0_8px_24px_-8px_rgba(0,0,0,0.3)]">
                <h2 className="text-sm font-semibold text-[var(--foreground)] mb-4 tracking-wide uppercase text-xs">
                  {t("contact.social.heading")}
                </h2>
                <ul className="space-y-3" role="list">
                  {CONTACT_METHODS.map((method) => {
                    const Icon = method.icon;
                    return (
                      <li key={method.key}>
                        <motion.a
                          href={method.href}
                          target={method.key !== "email" ? "_blank" : undefined}
                          rel={method.key !== "email" ? "noopener noreferrer" : undefined}
                          whileHover={{ x: 4 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className={`group flex items-center gap-4 rounded-xl border border-white/6 bg-white/3 px-4 py-3.5 transition-all duration-300 ${method.color} ${method.border} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--background)]`}
                        >
                          <Icon
                            className="h-5 w-5 shrink-0 text-[var(--muted-foreground)] transition-colors duration-200 group-hover:text-current"
                            aria-hidden="true"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-[var(--foreground)] mb-0.5">
                              {method.label}
                            </p>
                            <p className="truncate text-xs text-[var(--muted-foreground)]">
                              {method.handle}
                            </p>
                          </div>
                          <ArrowRight
                            className="h-3.5 w-3.5 shrink-0 text-[var(--muted-foreground)] opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </motion.a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>

            {/* Quick note */}
            <Reveal delay={0.2}>
              <div className="rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent)]/6 p-6">
                <p className="text-sm text-[var(--foreground)] font-medium mb-1.5">
                  {t("contact.note.heading")}
                </p>
                <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">
                  {t("contact.note.body")}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </main>
  );
}