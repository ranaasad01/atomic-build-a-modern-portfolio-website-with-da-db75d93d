# AGENTS.md

Project conventions for AI agents and humans editing this codebase.

## Original request
Build a modern portfolio website with dark mode

## Goal
Build a modern dark-mode portfolio website with animated hero, projects showcase, about, and contact pages using Next.js 14 App Router and TypeScript.

## Project type
portfolio

## Design system — match this exactly
- Color tokens: `--background: #0F0F0F`, `--card: #1A1A1A`, `--foreground: #F5F5F5`, `--muted-foreground: #A1A1AA`, `--border: #2E2E2E`, `--primary: #A855F7`, `--accent: #D946EF`

## Existing components — reuse these, don't create near-duplicates
- Footer (components/Footer.tsx)
- LanguageToggle (components/LanguageToggle.tsx)
- LocaleProvider (components/LocaleProvider.tsx)
- Navbar (components/Navbar.tsx)

## Existing i18n namespaces
Every translation key must be namespaced (`hero.title`, never a bare `title`) so two components never collide on the same catalog slot. Reuse one of these, or pick a new, distinct name:
`about`, `contact`, `cta`, `footer`, `hero`, `home`, `nav`, `projects`, `services`, `testimonials`

When editing or adding pages: preserve the design system above, reuse existing components and the shared nav data file, and keep the established structure and tone.
