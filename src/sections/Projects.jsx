import { useEffect, useRef, useState } from "react";
import { ExpandableCard } from "../components/ExpandableCard";
import { BackgroundWrapper } from "../components/ProjectBackground";
import { motion, AnimatePresence } from "motion/react";
import { onProjectFilter } from "../lib/project-filter";

const allTags = [
  "All",
  "TypeScript",
  "React",
  "GSAP",
  "Vite",
  "Next.js",
  "Tailwind CSS",
  "Java",
  "Spring Boot",
  "Vue",
  "Supabase",
  "React Native",
  "GitHub Actions",
  "Claude Code",
  "Java Swing",
  "Apache Derby",
  "Figma",
  "Three.js",
];

const Projects = () => {
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState("All");
  const [searchOpen, setSearchOpen] = useState(false);
  const headingRef = useRef(null);

  // A hero tech icon was clicked: show its projects and bring the list into view.
  useEffect(
    () =>
      onProjectFilter((tag) => {
        setActiveTag(tag);
        setSearch("");
        setSearchOpen(false);

        const section = document.getElementById("projects");
        if (!section) return;
        // Same offset as the navbar links: only the fixed top bar's height.
        const bar = document.querySelector(".mobile-glow-bar div.flex");
        const top =
          section.getBoundingClientRect().top +
          window.scrollY -
          (bar?.offsetHeight ?? 0);
        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
        // Keyboard and screen-reader users land on the section, not back in the hero.
        headingRef.current?.focus({ preventScroll: true });
      }),
    [],
  );

  // A tag picked from the hero may not be one of the curated pills; show it anyway.
  const tags = allTags.includes(activeTag) ? allTags : [...allTags, activeTag];

  return (
    <BackgroundWrapper>
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="container mx-auto max-w-4xl px-4 py-16 flex flex-col gap-10 self-start w-full"
      >
        {/* Header Row */}
        <div className="flex items-end justify-between gap-4">
          {/* Left: Heading */}
          <div className="flex flex-col gap-1">
            <h2
              id="projects-heading"
              ref={headingRef}
              tabIndex={-1}
              className="text-4xl md:text-5xl font-bold text-white leading-tight"
            >
              Projects
            </h2>
            <p className="text-neutral-500 text-sm max-w-xs mt-1 hidden md:block">
              Click any project to learn more.
            </p>
          </div>

          {/* Right: Expanding Search */}
          <div className="flex items-center gap-2">
            <AnimatePresence>
              {searchOpen && (
                <motion.input
                  key="search-input"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 220, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  autoFocus
                  type="text"
                  placeholder="Search projects..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-neutral-900 border border-neutral-700 text-white placeholder-neutral-500 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-blue-500 transition-colors font-mono overflow-hidden"
                />
              )}
            </AnimatePresence>

            <button
              onClick={() => {
                setSearchOpen((prev) => !prev);
                if (searchOpen) setSearch("");
              }}
              aria-label={searchOpen ? "Close project search" : "Search projects"}
              aria-expanded={searchOpen}
              className={`p-2 rounded-xl border transition-colors ${
                searchOpen
                  ? "bg-blue-600 border-blue-600 text-white"
                  : "bg-neutral-900 border-neutral-700 text-neutral-400 hover:border-blue-500 hover:text-blue-400"
              }`}
            >
              {searchOpen ? (
                // X icon
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6l-12 12" />
                  <path d="M6 6l12 12" />
                </svg>
              ) : (
                // Search icon
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Filter Tags */}
        <div className="flex items-center justify-center flex-wrap gap-2">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              aria-pressed={activeTag === tag}
              className={`px-3 py-1 rounded-full text-xs font-mono border transition-all duration-200 ${
                activeTag === tag
                  ? "bg-blue-600 border-blue-600 text-white shadow-[0_0_12px_rgba(59,130,246,0.5)]"
                  : "bg-transparent border-neutral-700 text-neutral-400 hover:border-blue-500 hover:text-blue-400"
              }`}
            >
              {activeTag === tag && (
                <span className="mr-1 text-blue-200">▸</span>
              )}
              {tag}
            </button>
          ))}
        </div>

        {/* Cards */}
        <ExpandableCard search={search} activeTag={activeTag} />
      </section>
    </BackgroundWrapper>
  );
};

export default Projects;
