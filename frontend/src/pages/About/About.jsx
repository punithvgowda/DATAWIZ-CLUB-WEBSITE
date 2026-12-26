import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink, Mail, Moon, Sun } from "lucide-react";
import {
  aboutContent,
  clubIdentity,
  quickNavSections,
  socialHandles,
} from "../../data/homeAboutData";
import "./About.css";

function SocialIcon({ id, className }) {
  if (id === "instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  if (id === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  if (id === "email") {
    return <Mail className={className} aria-hidden="true" />;
  }
  return <ExternalLink className={className} aria-hidden="true" />;
}

export default function About() {
  const [isLightMode, setIsLightMode] = useState(() => {
    try {
      return localStorage.getItem("dw_temp_theme") === "light";
    } catch {
      return false;
    }
  });

  const toggleTheme = () => {
    const next = !isLightMode;
    setIsLightMode(next);
    try {
      localStorage.setItem("dw_temp_theme", next ? "light" : "dark");
      window.dispatchEvent(new Event("dw-theme-change"));
    } catch {
      // ignore storage errors
    }
  };

  const exploreLinks = [
    {
      id: "home",
      title: "Home",
      description: "Overview, flagship events, and live club focus console.",
      path: "/",
    },
    ...quickNavSections.filter((s) => s.path !== "/about"),
  ];

  const dossierRows = [
    { label: "Chapter", value: `${clubIdentity.name} NMIT` },
    { label: "Established", value: clubIdentity.established, accent: true },
    { label: "Core Domains", value: "DS • ML • Analytics" },
    { label: "Location", value: clubIdentity.location },
  ];

  const logoSrc = isLightMode
    ? "/images/branding/datawiz-logo-3d-light.png"
    : "/images/branding/datawiz-logo-3d.png";

  return (
    <div className={`relative isolate overflow-clip bg-page text-content ${isLightMode ? "dw-about-light" : ""}`}>
      {/* Static Frosted-Glass 3D Logo Watermark (Strictly Clipped Inside Page) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-clip select-none"
      >
        <div className="sticky top-0 flex h-screen items-center justify-center">
          <div className="flex h-[min(72vw,520px)] w-[min(72vw,520px)] items-center justify-center rounded-full border border-line/30 bg-surface/15 p-10 backdrop-blur-md">
            <img
              src={logoSrc}
              alt=""
              draggable="false"
              className="h-full w-full object-contain opacity-[0.12] blur-[1.5px]"
            />
          </div>
        </div>
      </div>

      {/* Temporary Light/Dark Preview Toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isLightMode ? "Switch to Dark mode" : "Switch to Light mode"}
        className="dw-about-focus fixed right-5 bottom-5 z-40 inline-flex min-h-[38px] items-center gap-2 rounded-[4px] border border-line/70 bg-surface/90 px-3 py-1.5 font-mono text-[11px] tracking-wider text-muted uppercase backdrop-blur-sm hover:border-brand-light hover:text-content"
      >
        {isLightMode ? (
          <Moon className="h-3.5 w-3.5 text-brand-light" aria-hidden="true" />
        ) : (
          <Sun className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
        )}
        <span>{isLightMode ? "Dark" : "Light"}</span>
      </button>
      {/* Content Layer (Guaranteed Above Watermark) */}
      <div className="relative z-10">
      {/* Header + Ledger-Style Club Profile Dossier */}
      <section className="dw-about-hero-mesh border-b border-line/60">
        <div className="mx-auto max-w-7xl px-6 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="dw-about-kicker font-mono text-brand-accent uppercase">
              About Us / {clubIdentity.institution}
            </p>
            <h1 className="dw-about-display mt-4 font-bold text-content">
              Who We Are at{" "}
              <span className="text-brand-light">{clubIdentity.name}</span>
            </h1>
            <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              {aboutContent.introParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border-t border-b border-line/60">
              <div className="flex items-center justify-between border-b border-line/60 py-3">
                <div className="flex items-center gap-3">
                  <img
                    src={logoSrc}
                    alt="DATAWIZ official logo"
                    width="32"
                    height="32"
                    className="h-8 w-8 object-contain"
                  />
                  <span className="dw-about-kicker font-mono text-muted uppercase">
                    Club Profile
                  </span>
                </div>
                <span className="font-mono text-[11px] text-brand-accent/90">
                  NMIT_CH_01
                </span>
              </div>
              <dl className="divide-y divide-line/60">
                {dossierRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between py-3.5 text-sm"
                  >
                    <dt className="dw-about-kicker font-mono text-muted uppercase">
                      {row.label}
                    </dt>
                    <dd
                      className={`font-mono font-semibold tabular-nums ${
                        row.accent ? "text-brand-light" : "text-content"
                      }`}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Vision & Mission Columns with Vertical Accent Rails */}
      <section>
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
          <div className="grid gap-12 md:grid-cols-2">
            <article className="border-l-2 border-l-brand-light pl-6 sm:pl-8">
              <p className="dw-about-kicker font-mono text-brand-light uppercase">
                01 / Direction
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-content sm:text-3xl">
                {aboutContent.vision.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                {aboutContent.vision.statement}
              </p>
            </article>

            <article className="border-l-2 border-l-brand-accent pl-6 sm:pl-8">
              <p className="dw-about-kicker font-mono text-brand-accent uppercase">
                02 / Execution
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-content sm:text-3xl">
                {aboutContent.mission.title}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted sm:text-base">
                {aboutContent.mission.points.map((point) => (
                  <li key={point.slice(0, 24)} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* The Story of DataWiz */}
      <section className="border-t border-line/60">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="dw-about-kicker font-mono text-brand-accent uppercase">
                Origin Story
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-content sm:text-4xl">
                {aboutContent.story.title}
              </h2>
            </div>

            <div className="max-w-3xl space-y-5 text-base leading-relaxed text-muted sm:text-lg lg:col-span-8">
              {aboutContent.story.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 28)}>{paragraph}</p>
              ))}

              <blockquote className="mt-8 border-l-2 border-l-brand-light pl-6">
                <p className="text-lg font-semibold leading-snug text-content sm:text-xl">
                  {aboutContent.story.quote}
                </p>
                <p className="mt-3 text-base text-muted">
                  {aboutContent.story.closing}
                </p>
                <footer className="dw-about-kicker mt-4 font-mono text-brand-accent uppercase">
                  {aboutContent.story.signoff}
                </footer>
              </blockquote>

              {aboutContent.story.inauguration && (
                <div className="mt-10 border-t border-line/60 pt-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="dw-about-kicker font-mono text-brand-light uppercase">
                      {aboutContent.story.inauguration.label}
                    </span>
                    <span className="font-mono text-xs text-muted">
                      {aboutContent.story.inauguration.date}
                    </span>
                  </div>

                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
                    {aboutContent.story.inauguration.paragraphs.map((text) => (
                      <p key={text.slice(0, 24)}>{text}</p>
                    ))}
                  </div>

                  <a
                    href={aboutContent.story.inauguration.reelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dw-about-focus group mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-brand-accent uppercase hover:underline"
                  >
                    Watch Inauguration Reel
                    <ArrowUpRight
                      className="dw-about-arrow-diag h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Connected Club History Timeline (2021 -> Present) */}
      <section className="border-t border-line/60">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
          <div className="max-w-2xl">
            <p className="dw-about-kicker font-mono text-brand-accent uppercase">
              Since {clubIdentity.established}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              {aboutContent.history.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {aboutContent.history.summary}
            </p>
          </div>

          <div className="relative mt-14">
            {/* Desktop Horizontal Spine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[5px] right-0 left-0 hidden h-px bg-line/60 lg:block"
            />
            {/* Mobile Vertical Spine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-2 bottom-2 left-[5px] w-px bg-line lg:hidden"
            />

            <div className="grid gap-10 lg:grid-cols-4 lg:gap-8">
              {aboutContent.history.milestones.map((milestone, idx) => (
                <div key={milestone.year} className="relative pl-8 lg:pl-0">
                  <div className="flex items-center gap-3 lg:flex-col lg:items-start lg:gap-4">
                    <span
                      aria-hidden="true"
                      className={`absolute top-1.5 left-0 h-[11px] w-[11px] rounded-[2px] lg:static ${
                        idx === aboutContent.history.milestones.length - 1
                          ? "bg-brand-accent"
                          : "bg-brand-light"
                      }`}
                    />
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-sm font-bold tabular-nums text-brand-light">
                        {milestone.year}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-muted">
                        / 0{idx + 1}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 lg:mt-4">
                    <h3 className="text-lg font-bold text-content">
                      {milestone.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {milestone.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Objectives (3x2 Hairline-Divided Ledger) */}
      <section className="border-t border-line/60">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
          <div className="max-w-2xl">
            <p className="dw-about-kicker font-mono text-brand-accent uppercase">
              What Drives Us
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Core Objectives
            </h2>
            <p className="mt-3 text-sm text-muted sm:text-base">
              The pillars that guide our workshops, projects, and student
              community at NMIT.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px border border-line/60 bg-line/60 sm:grid-cols-2 lg:grid-cols-3">
            {aboutContent.objectives.map((objective, idx) => (
              <div
                key={objective.id}
                className="dw-about-cell bg-page p-6 sm:p-8"
              >
                <span className="font-mono text-2xl font-bold tabular-nums tracking-tight text-brand-light/45">
                  0{idx + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-content">
                  {objective.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {objective.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Navigation: Swiss Index Grid */}
      <section className="border-t border-line/60">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
          <p className="dw-about-kicker font-mono text-brand-accent uppercase">
            Keep Exploring
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            Quick Navigation
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-px border border-line/60 bg-line/60 sm:grid-cols-2 lg:grid-cols-3">
            {exploreLinks.map((section, idx) => (
              <Link
                key={section.id}
                to={section.path}
                className="dw-about-cell dw-about-focus group flex min-h-[44px] flex-col justify-between bg-page p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tabular-nums text-muted">
                    0{idx + 1}
                  </span>
                  <ArrowUpRight
                    className="dw-about-arrow-diag h-4 w-4 text-muted group-hover:text-brand-light"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-8">
                  <h3 className="text-base font-semibold text-content group-hover:text-brand-light sm:text-lg">
                    {section.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {section.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Official Social Media: Full-Width 4-Column Last Row Above Footer */}
      <section className="border-t border-line/60">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <p className="dw-about-kicker font-mono text-brand-accent uppercase">
            Connect With Us
          </p>
          <h2 className="mt-1.5 text-xl font-bold tracking-tight sm:text-2xl">
            Official Social Media
          </h2>

          <div className="mt-6 grid grid-cols-1 divide-y divide-line/60 border-y border-line/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {socialHandles.map((social) => {
              const isExternal = social.url.startsWith("http");
              return (
                <a
                  key={social.id}
                  href={social.url}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="dw-about-cell dw-about-focus group flex min-h-[44px] items-center justify-between gap-3 px-4 py-5"
                >
                  <div className="flex items-center gap-3">
                    <SocialIcon id={social.id} className="h-4 w-4 text-brand-light" />
                    <div>
                      <p className="text-sm font-semibold text-content group-hover:text-brand-light">
                        {social.label}
                      </p>
                      <p className="font-mono text-xs text-brand-accent">
                        {social.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="dw-about-arrow-diag h-4 w-4 shrink-0 text-muted group-hover:text-brand-accent"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}
