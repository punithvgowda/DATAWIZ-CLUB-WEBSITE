import { useState } from "react";
import { NavLink } from "react-router-dom";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Events", path: "/events" },
  { name: "Team", path: "/team" },
  { name: "Gallery", path: "/gallery" },
  { name: "Seniors", path: "/seniors" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-6 py-5">
        <NavLink
          to="/"
          className="text-2xl font-bold tracking-wider"
        >
          DATA<span className="text-brand-light">WIZ</span>
        </NavLink>

        <button
          type="button"
          className="rounded-lg border border-line px-4 py-2 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="navigation-links"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <div
          id="navigation-links"
          className={`${
            menuOpen ? "flex" : "hidden"
          } w-full flex-col gap-5 pt-5 md:flex md:w-auto md:flex-row md:pt-0`}
        >
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? "font-semibold text-brand-light"
                  : "text-muted transition-colors hover:text-content"
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;