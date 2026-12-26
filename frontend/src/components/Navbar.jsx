import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Events", path: "/events" },
  { name: "Team", path: "/team" },
  { name: "Gallery", path: "/gallery" },
  { name: "Seniors", path: "/seniors" },
  { name: "Contact", path: "/contact" },
];

const lightThemeVars = {
  "--color-page": "#f8f7fc",
  "--color-surface": "#ffffff",
  "--color-content": "#110d1b",
  "--color-muted": "#4b4463",
  "--color-line": "#c4b5fd",
  "--color-brand-light": "#7e22ce",
};

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navRef = useRef(null);
  const linkRefs = useRef({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });
  const [isLightMode, setIsLightMode] = useState(() => {
    try {
      return localStorage.getItem("dw_temp_theme") === "light";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const syncTheme = () => {
      try {
        setIsLightMode(localStorage.getItem("dw_temp_theme") === "light");
      } catch {
        setIsLightMode(false);
      }
    };
    window.addEventListener("dw-theme-change", syncTheme);
    window.addEventListener("storage", syncTheme);
    return () => {
      window.removeEventListener("dw-theme-change", syncTheme);
      window.removeEventListener("storage", syncTheme);
    };
  }, []);

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const container = navRef.current;
      const activeEl = linkRefs.current[location.pathname];
      if (!container || !activeEl) {
        setIndicator((prev) => ({ ...prev, visible: false }));
        return;
      }
      const cRect = container.getBoundingClientRect();
      const aRect = activeEl.getBoundingClientRect();
      setIndicator({
        left: aRect.left - cRect.left + 12,
        width: Math.max(aRect.width - 24, 0),
        visible: true,
      });
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [location.pathname, menuOpen]);

  return (
    <header
      style={isLightMode ? lightThemeVars : undefined}
      className="sticky top-0 z-50 border-b border-line/70 bg-page/90 text-content backdrop-blur-md transition-colors duration-200"
    >
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-6 py-[17px]">
        <NavLink
          to="/"
          className="inline-flex items-center gap-3 text-[25px] font-bold tracking-wider transition-transform duration-150 ease-out active:scale-[0.97]"
        >
          <img
            src={
              isLightMode
                ? "/images/branding/datawiz-logo-3d-light.png"
                : "/images/branding/datawiz-logo-3d.png"
            }
            alt="DATAWIZ logo"
            width="38"
            height="38"
            className="h-9.5 w-9.5 object-contain"
          />
          <span>
            DATA<span className="text-brand-light">WIZ</span>
          </span>
        </NavLink>

        <button
          type="button"
          className="rounded-[6px] border border-line px-4 py-2 text-sm font-medium transition-[background-color,border-color,transform] duration-150 ease-out hover:border-brand-light hover:bg-surface active:scale-[0.96] md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="navigation-links"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <div
          ref={navRef}
          id="navigation-links"
          className={`${
            menuOpen ? "flex" : "hidden"
          } relative w-full flex-col gap-1.5 pt-4 md:flex md:w-auto md:flex-row md:items-center md:gap-2.5 md:pt-0`}
        >
          {links.map((link) => (
            <NavLink
              key={link.path}
              ref={(el) => {
                linkRefs.current[link.path] = el;
              }}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-[6px] px-3.5 py-2 text-[15px] transition-[color,background-color,transform] duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent active:scale-[0.96] ${
                  isActive
                    ? "font-semibold text-brand-light md:bg-surface/60"
                    : "font-medium text-muted hover:bg-surface/70 hover:text-content"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          {/* Sliding Gradient Active Indicator (Desktop) */}
          <span
            aria-hidden="true"
            style={{
              transform: `translateX(${indicator.left}px)`,
              width: `${indicator.width}px`,
              opacity: indicator.visible ? 1 : 0,
              transition:
                "transform 260ms cubic-bezier(0.23, 1, 0.32, 1), width 260ms cubic-bezier(0.23, 1, 0.32, 1), opacity 180ms ease",
              background:
                "linear-gradient(90deg, var(--color-brand-primary), var(--color-brand-accent))",
            }}
            className="pointer-events-none absolute bottom-0 left-0 hidden h-[2px] rounded-full md:block"
          />
        </div>
      </nav>
    </header>
  );
}

export default Navbar;