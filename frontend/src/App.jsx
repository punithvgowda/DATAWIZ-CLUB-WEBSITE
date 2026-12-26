import { useEffect, useRef, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Events from "./pages/Events/Events";
import Team from "./pages/Team/Team";
import Gallery from "./pages/Gallery/Gallery";
import Seniors from "./pages/Seniors/Seniors";
import Contact from "./pages/Contact/Contact";

const SPACE_ORDER = [
  "/",
  "/about",
  "/events",
  "/team",
  "/gallery",
  "/seniors",
  "/contact",
];
const SPACE_DURATION_MS = 380;

function renderSpacePage(path, skipHomeLoader = false) {
  switch (path) {
    case "/":
      return <Home skipLoader={skipHomeLoader} />;
    case "/about":
      return <About />;
    case "/events":
      return <Events />;
    case "/team":
      return <Team />;
    case "/gallery":
      return <Gallery />;
    case "/seniors":
      return <Seniors />;
    case "/contact":
      return <Contact />;
    default:
      return null;
  }
}

function App() {
  const location = useLocation();
  const prevPathRef = useRef(location.pathname);
  const skipHomeLoaderRef = useRef(false);
  const [spaceTransition, setSpaceTransition] = useState(null);

  useEffect(() => {
    const prevPath = prevPathRef.current;
    const nextPath = location.pathname;
    if (prevPath === nextPath) return undefined;

    prevPathRef.current = nextPath;

    const prevIdx = SPACE_ORDER.indexOf(prevPath);
    const nextIdx = SPACE_ORDER.indexOf(nextPath);

    if (prevIdx !== -1 && nextIdx !== -1) {
      const direction = nextIdx > prevIdx ? "forward" : "backward";
      skipHomeLoaderRef.current = nextPath === "/";
      setSpaceTransition({ from: prevPath, to: nextPath, direction });
      window.scrollTo({ top: 0, behavior: "instant" });

      const timer = setTimeout(() => {
        setSpaceTransition(null);
      }, SPACE_DURATION_MS);

      return () => clearTimeout(timer);
    }

    skipHomeLoaderRef.current = nextPath === "/" && prevPath !== "/";
    setSpaceTransition(null);
    return undefined;
  }, [location.pathname]);

  const returningToHome = skipHomeLoaderRef.current;

  return (
    <div className="flex min-h-screen flex-col">
      <style>{`
        @keyframes dw-space-out-left {
          from { transform: translate3d(0, 0, 0); opacity: 1; }
          to { transform: translate3d(-100%, 0, 0); opacity: 0.92; }
        }
        @keyframes dw-space-in-right {
          from { transform: translate3d(100%, 0, 0); opacity: 0.92; }
          to { transform: translate3d(0, 0, 0); opacity: 1; }
        }
        @keyframes dw-space-out-right {
          from { transform: translate3d(0, 0, 0); opacity: 1; }
          to { transform: translate3d(100%, 0, 0); opacity: 0.92; }
        }
        @keyframes dw-space-in-left {
          from { transform: translate3d(-100%, 0, 0); opacity: 0.92; }
          to { transform: translate3d(0, 0, 0); opacity: 1; }
        }
        .dw-space-out-left {
          animation: dw-space-out-left ${SPACE_DURATION_MS}ms cubic-bezier(0.32, 0.72, 0, 1) forwards;
        }
        .dw-space-in-right {
          animation: dw-space-in-right ${SPACE_DURATION_MS}ms cubic-bezier(0.32, 0.72, 0, 1) forwards;
        }
        .dw-space-out-right {
          animation: dw-space-out-right ${SPACE_DURATION_MS}ms cubic-bezier(0.32, 0.72, 0, 1) forwards;
        }
        .dw-space-in-left {
          animation: dw-space-in-left ${SPACE_DURATION_MS}ms cubic-bezier(0.32, 0.72, 0, 1) forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .dw-space-out-left,
          .dw-space-in-right,
          .dw-space-out-right,
          .dw-space-in-left {
            animation: none;
          }
        }
      `}</style>

      <Navbar />

      <main className="relative flex-1 overflow-x-clip">
        {spaceTransition ? (
          <div className="relative overflow-x-clip">
            {/* Outgoing Space */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 z-10 overflow-hidden will-change-transform ${
                spaceTransition.direction === "forward"
                  ? "dw-space-out-left border-r border-line"
                  : "dw-space-out-right border-l border-line"
              }`}
            >
              {renderSpacePage(spaceTransition.from, true)}
            </div>

            {/* Incoming Space */}
            <div
              className={`relative z-20 will-change-transform ${
                spaceTransition.direction === "forward"
                  ? "dw-space-in-right border-l border-line"
                  : "dw-space-in-left border-r border-line"
              }`}
            >
              {renderSpacePage(spaceTransition.to, true)}
            </div>
          </div>
        ) : (
          <Routes>
            <Route path="/" element={<Home skipLoader={returningToHome} />} />
            <Route path="/about" element={<About />} />
            <Route path="/events" element={<Events />} />
            <Route path="/team" element={<Team />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/seniors" element={<Seniors />} />
            <Route path="/contact" element={<Contact />} />
            <Route
              path="*"
              element={
                <h1 className="py-20 text-center text-3xl">
                  Page not found
                </h1>
              }
            />
          </Routes>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;