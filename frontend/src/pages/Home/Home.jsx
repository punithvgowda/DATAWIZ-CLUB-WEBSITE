import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Mail,
  Moon,
  Sun,
} from "lucide-react";
import {
  achievementHighlights,
  clubIdentity,
  impactStats,
  majorEvents,
  quickNavSections,
  socialHandles,
} from "../../data/homeAboutData";
import "./Home.css";

const focusTracks = [
  {
    id: "ml",
    shortLabel: "ML & DL",
    label: "ML & Deep Learning",
    pipeline: ["Dataset Curation", "Feature Engineering", "Model Training", "Evaluation"],
    stack: ["Python", "Scikit-Learn", "PyTorch", "XGBoost"],
    note: "Supervised, unsupervised, and neural architectures built through Kaggle & datathon sprints.",
  },
  {
    id: "analytics",
    shortLabel: "Analytics",
    label: "BI & Analytics",
    pipeline: ["SQL Querying", "Data Cleaning", "EDA & Metrics", "Dashboards"],
    stack: ["SQL", "Pandas", "Power BI", "Plotly"],
    note: "Turning messy tabular records into executive-ready visual stories and measurable decisions.",
  },
  {
    id: "genai",
    shortLabel: "GenAI",
    label: "NLP & GenAI",
    pipeline: ["Text Chunking", "Embeddings", "Vector Retrieval", "Prompt Eval"],
    stack: ["Transformers", "LangChain", "RAG", "FastAPI"],
    note: "Practical retrieval-augmented systems, semantic search, and responsible LLM evaluation.",
  },
];

const achievementAccentBorders = [
  "border-t-brand-light",
  "border-t-brand-accent",
  "border-t-brand-primary",
];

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

function BootLoader({ progress, isExiting, onInstantReveal, logoSrc }) {
  const ringRadius = 172;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - progress / 100);

  return (
    <div
      onDoubleClick={onInstantReveal}
      role="status"
      aria-live="polite"
      aria-label="Loading DATAWIZ homepage. Double-click to skip."
      className={`dw-home-loader flex cursor-pointer select-none flex-col items-center justify-between overflow-hidden px-6 py-10 ${
        isExiting ? "dw-home-loader-exiting" : ""
      }`}
    >
      <div aria-hidden="true" className="h-4" />

      {/* Center Stage: Sharp 3D Logo + Minimal Circular Progress Ring */}
      <div className="flex flex-col items-center text-center">
        <div className="dw-portal-stage">
          <svg
            viewBox="0 0 368 368"
            className="dw-portal-ring h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="dwRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--color-brand-primary)" />
                <stop offset="100%" stopColor="var(--color-brand-accent)" />
              </linearGradient>
            </defs>
            <circle
              cx="184"
              cy="184"
              r={ringRadius}
              fill="none"
              stroke="var(--color-line)"
              strokeWidth="1.25"
            />
            <circle
              cx="184"
              cy="184"
              r={ringRadius}
              fill="none"
              stroke="url(#dwRingGrad)"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringOffset}
            />
          </svg>

          <div className="dw-portal-emblem">
            <div className="dw-portal-emblem-alive">
              <img
                src={logoSrc}
                alt="DATAWIZ 3D logo"
                width="296"
                height="296"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>

        <div className="dw-portal-chrome mt-7 flex items-baseline gap-3">
          <p className="text-lg font-semibold tracking-widest text-content uppercase">
            DATA<span className="text-brand-light">WIZ</span>
          </p>
          <span className="font-mono text-xs tabular-nums text-muted">
            {String(progress).padStart(2, "0")}%
          </span>
        </div>
      </div>

      <p className="dw-portal-chrome font-mono text-[11px] tracking-[0.14em] text-muted/75 uppercase">
        Double-click to skip
      </p>
    </div>
  );
}

function ClubFocusConsole() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);
  const activeTrack = focusTracks[activeIndex];

  const handleKeyDown = (e) => {
    let nextIndex = activeIndex;
    if (e.key === "ArrowRight") {
      nextIndex = (activeIndex + 1) % focusTracks.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (activeIndex - 1 + focusTracks.length) % focusTracks.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = focusTracks.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div className="dw-home-surface-panel p-6 sm:p-7">
      <div className="flex items-center justify-between border-b border-line/60 pb-3.5">
        <span className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
          Focus Tracks
        </span>
        <span className="font-mono text-[11px] text-brand-accent/90">
          0{activeIndex + 1} / 0{focusTracks.length}
        </span>
      </div>

      {/* Horizontal Tab Bar with Animated Bottom Indicator */}
      <div
        className="relative mt-2 grid grid-cols-3 border-b border-line/60"
        role="tablist"
        aria-label="DATAWIZ focus tracks"
        onKeyDown={handleKeyDown}
      >
        <div
          aria-hidden="true"
          className="dw-home-tab-underline pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-1/3 bg-brand-accent"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        />

        {focusTracks.map((track, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={track.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${track.id}`}
              aria-selected={isSelected}
              aria-controls={`panel-${track.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveIndex(idx)}
              className={`dw-home-focus min-h-[42px] px-2 py-2.5 font-mono text-xs font-medium transition-colors ${
                isSelected ? "text-content" : "text-muted hover:text-content"
              }`}
            >
              {track.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Fixed-Height Tab Panel (Zero CLS) */}
      <div
        key={activeTrack.id}
        id={`panel-${activeTrack.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTrack.id}`}
        className="dw-home-panel-fade mt-5 flex min-h-[268px] flex-col justify-between"
      >
        <div>
          <p className="font-mono text-[11px] tracking-[0.14em] text-brand-light uppercase">
            {activeTrack.label}
          </p>

          <ol className="mt-4 divide-y divide-line/50 border-y border-line/50">
            {activeTrack.pipeline.map((step, i) => (
              <li
                key={step}
                className="flex items-center justify-between py-2.5 text-xs"
              >
                <span className="inline-flex items-center gap-2.5 font-mono tabular-nums text-muted">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      i === activeTrack.pipeline.length - 1
                        ? "bg-brand-accent"
                        : "bg-brand-light/70"
                    }`}
                    aria-hidden="true"
                  />
                  0{i + 1}
                </span>
                <span className="font-medium text-content">{step}</span>
              </li>
            ))}
          </ol>

          <p className="mt-3.5 min-h-[38px] text-xs leading-relaxed text-muted">
            {activeTrack.note}
          </p>
        </div>

        <div className="mt-3 flex flex-wrap gap-2 pt-1">
          {activeTrack.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-[3px] border border-line/60 bg-page px-2 py-0.5 font-mono text-[11px] text-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Home({ skipLoader = false }) {
  const [isLoading, setIsLoading] = useState(!skipLoader);
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(0);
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

  const [featuredEvent, ...secondaryEvents] = majorEvents;

  useEffect(() => {
    if (!isLoading) return undefined;

    const durationMs = 2100;
    const startTime = performance.now();
    let rafId;
    let exitTimer;
    let doneTimer;

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / durationMs, 1);
      // Expo ease-out curve for smooth deceleration into 100%
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        exitTimer = setTimeout(() => setIsExiting(true), 120);
        doneTimer = setTimeout(() => setIsLoading(false), 640);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [isLoading]);

  const handleInstantReveal = () => {
    setProgress(100);
    setIsExiting(false);
    setIsLoading(false);
  };

  const logoSrc = isLightMode
    ? "/images/branding/datawiz-logo-3d-light.png"
    : "/images/branding/datawiz-logo-3d.png";

  return (
    <div className={`relative isolate overflow-clip bg-page text-content ${isLightMode ? "dw-home-light" : ""}`}>
      {isLoading && (
        <BootLoader
          progress={progress}
          isExiting={isExiting}
          onInstantReveal={handleInstantReveal}
          logoSrc={logoSrc}
        />
      )}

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
        className="dw-home-btn dw-home-focus fixed right-5 bottom-5 z-70 inline-flex min-h-[38px] items-center gap-2 border border-line/70 bg-surface/90 px-3 py-1.5 font-mono text-[11px] tracking-wider text-muted uppercase backdrop-blur-sm hover:border-brand-light hover:text-content"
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
      {/* Hero: Asymmetric 7/5 Blueprint Spread */}
      <section className="dw-home-hero-mesh border-b border-line/60">
        <div className="mx-auto max-w-7xl px-6 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                <img
                  src={logoSrc}
                  alt="DATAWIZ official logo"
                  width="32"
                  height="32"
                  className="h-8 w-8 object-contain"
                />
                <span className="h-3 w-px bg-line" aria-hidden="true" />
                <span>NMIT / EST. {clubIdentity.established}</span>
              </div>

              <h1 className="dw-home-display mt-6 font-bold text-content">
                {clubIdentity.name}
              </h1>

              <p className="mt-4 max-w-xl text-xl font-semibold tracking-tight text-brand-light sm:text-2xl">
                {clubIdentity.tagline}
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
                {clubIdentity.subTagline}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/events"
                  className="dw-home-btn dw-home-focus inline-flex min-h-[44px] items-center gap-2 bg-brand-primary px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark"
                >
                  Explore Events
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/about"
                  className="dw-home-btn dw-home-focus inline-flex min-h-[44px] items-center gap-2 border border-line/80 bg-page px-6 py-3 text-sm font-semibold text-content hover:border-brand-light"
                >
                  About DATAWIZ
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ClubFocusConsole />
            </div>
          </div>
        </div>
      </section>

      {/* Open Impact Telemetry Strip */}
      <section aria-label="Club impact metrics" className="border-b border-line/60">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-line/60 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {impactStats.map((stat, idx) => (
            <div key={stat.label} className="dw-home-metric-cell px-6 py-9 lg:py-11">
              <div className="flex items-baseline justify-between">
                <p className="font-mono text-3xl font-bold tabular-nums text-content sm:text-4xl">
                  {stat.value}
                </p>
                <span className="font-mono text-[11px] tabular-nums text-muted/70">
                  0{idx + 1}
                </span>
              </div>
              <p className="dw-home-kicker mt-2 font-mono text-muted uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Major Events & Programs (Editorial 7/5 Split) */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <div className="flex flex-col justify-between gap-4 border-b border-line/60 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="dw-home-kicker font-mono text-brand-accent uppercase">
              Flagship Initiatives
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Major Events &amp; Programs
            </h2>
          </div>

          <Link
            to="/events"
            className="dw-home-focus group inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-brand-light uppercase hover:text-brand-accent"
          >
            View all events
            <ArrowRight className="dw-home-arrow-right h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid items-stretch gap-10 lg:grid-cols-12">
          {/* Flagship Showcase Panel (7 cols) */}
          {featuredEvent && (
            <article className="dw-home-surface-panel flex flex-col justify-between p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-brand-light uppercase">
                    {featuredEvent.badge}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {featuredEvent.date}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold tracking-tight text-content sm:text-3xl">
                  {featuredEvent.title}
                </h3>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                  {featuredEvent.description}
                </p>

                {featuredEvent.specs && (
                  <dl className="mt-8 grid grid-cols-1 divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                    {featuredEvent.specs.map((spec) => (
                      <div key={spec.label} className="py-4 sm:px-4 sm:first:pl-0">
                        <dt className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                          {spec.label}
                        </dt>
                        <dd className="mt-1 text-sm font-semibold text-content">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="font-mono text-xs text-muted">
                  {featuredEvent.highlights.join(" • ")}
                </p>

                <Link
                  to="/events"
                  className="dw-home-focus group inline-flex items-center gap-1 font-mono text-xs font-semibold tracking-wider text-brand-accent uppercase hover:underline"
                >
                  Event Details
                  <ArrowUpRight className="dw-home-arrow-diag h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          )}

          {/* Hairline-Separated Companion Events (5 cols) */}
          <div className="flex flex-col justify-between divide-y divide-line/60 border-y border-line/60 lg:col-span-5">
            {secondaryEvents.map((event, idx) => (
              <article
                key={event.id}
                className="dw-home-event-row flex flex-1 flex-col justify-between py-6 first:pt-5 last:pb-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-brand-accent uppercase">
                      0{idx + 2} / {event.badge}
                    </span>
                    <span className="font-mono text-xs text-muted">
                      {event.date}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-content">
                    {event.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {event.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-muted">
                    {event.highlights[0]} • {event.highlights[1]}
                  </span>
                  <Link
                    to="/events"
                    className="dw-home-focus group inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-brand-light hover:text-brand-accent"
                  >
                    Explore
                    <ArrowUpRight className="dw-home-arrow-diag h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Open 3-Column Achievement Highlights */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
          <div className="max-w-2xl">
            <p className="dw-home-kicker font-mono text-brand-accent uppercase">
              Milestones &amp; Impact
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Achievement Highlights
            </h2>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {achievementHighlights.map((item, idx) => (
              <div
                key={item.id}
                className={`border-t pt-6 ${achievementAccentBorders[idx % achievementAccentBorders.length]}`}
              >
                <div className="flex items-baseline justify-between">
                  <p className="font-mono text-4xl font-bold tabular-nums text-content">
                    {item.figure}
                  </p>
                  <span className="font-mono text-xs tabular-nums text-muted">
                    0{idx + 1}
                  </span>
                </div>
                <p className="dw-home-kicker mt-1 font-mono text-brand-light uppercase">
                  {item.unit}
                </p>

                <h3 className="mt-5 text-lg font-bold text-content">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Navigation: Swiss Index Grid */}
      <section className="border-t border-line/60">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
          <p className="dw-home-kicker font-mono text-brand-accent uppercase">
            Site Directory
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            Quick Navigation
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-px border border-line/60 bg-line/60 sm:grid-cols-2 lg:grid-cols-3">
            {quickNavSections.map((section, idx) => (
              <Link
                key={section.id}
                to={section.path}
                className="dw-home-cell dw-home-focus group flex min-h-[44px] flex-col justify-between bg-page p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tabular-nums text-muted">
                    0{idx + 1}
                  </span>
                  <ArrowUpRight
                    className="dw-home-arrow-diag h-4 w-4 text-muted group-hover:text-brand-light"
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
          <p className="dw-home-kicker font-mono text-brand-accent uppercase">
            Official Channels
          </p>
          <h2 className="mt-1.5 text-xl font-bold tracking-tight sm:text-2xl">
            Social Handles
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
                  className="dw-home-cell dw-home-focus group flex min-h-[44px] items-center justify-between gap-3 px-4 py-5"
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
                    className="dw-home-arrow-diag h-4 w-4 shrink-0 text-muted group-hover:text-brand-accent"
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

export default Home;
