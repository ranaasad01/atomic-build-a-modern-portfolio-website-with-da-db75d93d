"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { navLinks, APP_NAME, APP_EMAIL } from "@/lib/data";
import { Code2 as Github, Briefcase as Linkedin, MessageCircle as Twitter, Mail, Heart } from 'lucide-react';

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/alexmorgan",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: "https://linkedin.com/in/alexmorgandev",
    label: "LinkedIn",
  },
  {
    icon: Twitter,
    href: "https://twitter.com/alexmorgandev",
    label: "Twitter / X",
  },
  {
    icon: Mail,
    href: `mailto:${APP_EMAIL}`,
    label: "Email",
  },
];

export default function Footer() {
  const pathname = usePathname();
  const t = useTranslations();
  const navT = t.raw("nav") as Record<string, string>;

  function handleNavClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    if (href.startsWith("#") && pathname === "/") {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  }

  function getHref(href: string) {
    if (href.startsWith("#") && pathname !== "/") {
      return "/" + href;
    }
    return href;
  }

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--card)]/40">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-block text-xl font-bold text-[var(--foreground)] hover:text-[var(--primary)] transition-colors duration-200"
            >
              <span className="text-[var(--primary)]">A</span>lex Rivera
            </Link>
            <p className="text-sm text-[var(--muted-foreground)] leading-relaxed max-w-xs">
              {t("footer.tagline")}
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 rounded-lg text-[var(--muted-foreground)] hover:text-[var(--primary)] hover:bg-[var(--primary)]/10 transition-colors duration-200"
                >
                  <social.icon className="h-4 w-4" aria-hidden="true" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-[var(--foreground)] uppercase tracking-wider">
              {t("footer.navigation")}
            </h3>
            <nav className="flex flex-col gap-2" aria-label="Footer navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.key}
                  href={getHref(link.href)}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors duration-200 w-fit"
                >
                  {navT[link.key] ?? link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-[var(--foreground)] uppercase tracking-wider">
              {t("footer.contact")}
            </h3>
            <div className="space-y-2">
              <a
                href={`mailto:${APP_EMAIL}`}
                className="block text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors duration-200"
              >
                {APP_EMAIL}
              </a>
              <p className="text-sm text-[var(--muted-foreground)]">
                {t("footer.location")}
              </p>
              <p className="text-sm text-[var(--muted-foreground)]">
                {t("footer.availability")}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--muted-foreground)]">
            {t("footer.copyright", { name: APP_NAME })}
          </p>
          <p className="text-xs text-[var(--muted-foreground)] flex items-center gap-1">
            {t("footer.madeWith")}
            <Heart className="h-3 w-3 text-[var(--primary)] fill-[var(--primary)]" aria-hidden="true" />
            {t("footer.madeWithSuffix")}
          </p>
        </div>
      </div>
    </footer>
  );
}