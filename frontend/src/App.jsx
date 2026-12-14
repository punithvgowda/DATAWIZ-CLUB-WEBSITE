import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Events from "./pages/Events/Events";
import Team from "./pages/Team/Team";
import Gallery from "./pages/Gallery/Gallery";
import Seniors from "./pages/Seniors/Seniors";
import Contact from "./pages/Contact/Contact";

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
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
      </main>

      <Footer />
    </div>
  );
}

export default App;