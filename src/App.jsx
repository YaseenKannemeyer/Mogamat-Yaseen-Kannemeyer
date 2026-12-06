import { Suspense, lazy, useEffect, useRef, useState } from "react";

import Navbar from "./sections/Navbar.jsx";
import Hero from "./sections/Hero.jsx";
import About from "./sections/About.jsx";
import Projects from "./sections/Projects.jsx";
import Footer from "./sections/Footer.jsx";
import Loader from "./components/Loader";

// Pulls the tiptap/ProseMirror editor, emailjs and the WebGL galaxy out of the
// initial bundle. The placeholder matches the section's min-h-screen so CLS stays 0.
const Contact = lazy(() => import("./sections/Contact.jsx"));

// React.lazy alone still fetches the chunk right after first render, where it
// competes with the hero for bandwidth. Hold the import until the visitor is
// within one viewport of the section. The placeholder keeps id="contact" and
// the section's height, so nav links and #contact deep links land correctly.
const ContactSlot = () => {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (near) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near]);

  const placeholder = <section id="contact" ref={ref} className="min-h-screen" />;
  if (!near) return placeholder;
  return (
    <Suspense fallback={placeholder}>
      <Contact />
    </Suspense>
  );
};

// Everything painted above the fold. The loader lifts once these have decoded.
const CRITICAL_ASSETS = [
  "/assets/parallax/sky",
  "/assets/parallax/mountain-3",
  "/assets/parallax/planets",
  "/assets/parallax/mountain-2",
  "/assets/parallax/mountain-1",
  "/assets/profilepictures/my-avatar",
];

const MIN_VISIBLE_MS = 500; // floor, so the loader never flashes
const MAX_WAIT_MS = 2000; // ceiling, so a slow network can never stall the page

// Tries AVIF (what the CSS prefers) and falls back to WebP. Never rejects —
// a failed decode must not hold the page hostage.
const preload = (base) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = resolve;
    img.onerror = () => {
      const fallback = new Image();
      fallback.onload = fallback.onerror = resolve;
      fallback.src = `${base}.webp`;
    };
    img.src = `${base}.avif`;
  });

const App = () => {
  const [loading, setLoading] = useState(true);
  const [showLoader, setShowLoader] = useState(true); // stays mounted during fade
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let settled = 0;

    const ready = Promise.all(
      CRITICAL_ASSETS.map((base) =>
        preload(base).then(() => {
          settled += 1;
          if (!cancelled) setProgress(settled / CRITICAL_ASSETS.length);
        }),
      ),
    );

    const after = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    Promise.all([
      Promise.race([ready, after(MAX_WAIT_MS)]),
      after(MIN_VISIBLE_MS),
    ]).then(() => {
      if (cancelled) return;
      setProgress(1);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!loading) {
      // The browser's own jump to a #section in the URL happens before React
      // has rendered the page, so it never lands. Do it once layout is ready.
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (id) document.getElementById(id)?.scrollIntoView();

      // remove Loader from DOM only after its fade-out transition finishes
      const t = setTimeout(() => setShowLoader(false), 500); // match CSS duration
      return () => clearTimeout(t);
    }
  }, [loading]);

  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <ContactSlot />
      </main>
      <Footer />

      {showLoader && <Loader fadeOut={!loading} progress={progress} />}
    </div>
  );
};

export default App;
