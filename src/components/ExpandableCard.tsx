"use client";
// Adapted from Aceternity UI's Expandable Card (https://ui.aceternity.com); licence: https://ui.aceternity.com/licence

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useOutsideClick } from "../hooks/use-outside-click";
import { projects as cards, type Project as Card } from "../data/projects";

/** "/a/b.webp" -> "/a/b.avif" */
const toAvif = (src: string) => src.replace(/\.[^.]+$/, ".avif");

/**
 * List thumbnails come in 160w and 600w variants next to the 1000w original
 * (made by scripts/make-thumbs.sh). "/a/b.webp", "avif" ->
 * "/a/b-160w.avif 160w, /a/b-600w.avif 600w, /a/b.avif 1000w"
 */
const thumbSrcSet = (src: string, ext: "avif" | "webp") => {
  const base = src.replace(/\.[^.]+$/, "");
  return `${base}-160w.${ext} 160w, ${base}-600w.${ext} 600w, ${base}.${ext} 1000w`;
};
// Measured: viewport minus 144px on phones, topping out near 350px, then a
// 56px square from md up.
const THUMB_SIZES =
  "(min-width: 768px) 56px, (min-width: 494px) 350px, calc(100vw - 144px)";

const CloseIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);


export function ExpandableCard({
  search = "",
  activeTag = "All",
}: {
  search?: string;
  activeTag?: string;
}) {
  const [active, setActive] = useState<Card | null>(null);
  const [showAll, setShowAll] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();

  const filtered = cards.filter((card) => {
    const matchesSearch =
      card.title.toLowerCase().includes(search.toLowerCase()) ||
      card.description.toLowerCase().includes(search.toLowerCase());
    const matchesTag = activeTag === "All" || card.tags.includes(activeTag);
    return matchesSearch && matchesTag;
  });

  const visibleCards = showAll ? filtered : filtered.slice(0, 5);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    if (active) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  useOutsideClick(ref, () => setActive(null));

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 h-full w-full z-10"
          />
        )}
      </AnimatePresence>

      {/* Expanded Card */}
      <AnimatePresence>
        {active && (
          <div className="fixed inset-0 grid place-items-center z-100">
            <motion.div
              layoutId={`card-${active.title}-${id}`}
              ref={ref}
              className="relative w-full max-w-[500px] h-[100dvh] md:h-fit md:max-h-[90vh] flex flex-col bg-white dark:bg-neutral-900 sm:rounded-3xl overflow-y-auto"
            >
              <motion.button
                key={`close-${active.title}-${id}`}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.05 } }}
                className="fixed top-16 right-4 z-200 md:absolute md:top-2 md:right-2 md:z-10 flex items-center justify-center bg-white dark:bg-neutral-700 rounded-full h-8 w-8 shadow-md"
                onClick={() => setActive(null)}
              >
                <CloseIcon />
              </motion.button>

              <motion.div layoutId={`image-${active.title}-${id}`}>
                <picture>
                  <source srcSet={toAvif(active.src)} type="image/avif" />
                  <img
                    width={200}
                    height={200}
                    src={active.src}
                    alt={active.title}
                    decoding="async"
                    className="w-full h-56 sm:h-80 sm:rounded-tr-lg sm:rounded-tl-lg object-contain bg-neutral-100 dark:bg-neutral-800"
                  />
                </picture>
              </motion.div>

              <div>
                <div className="flex justify-between items-start p-4">
                  <div>
                    <motion.h3
                      layoutId={`title-${active.title}-${id}`}
                      className="font-bold text-neutral-700 dark:text-neutral-200"
                    >
                      {active.title}
                    </motion.h3>
                    <motion.p
                      layoutId={`description-${active.description}-${id}`}
                      className="text-neutral-600 dark:text-neutral-400"
                    >
                      {active.description}
                    </motion.p>
                  </div>

                  <div className="flex flex-col gap-2 items-end">
                    {active.ctaLink && (
                      <a
                        href={active.ctaLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 text-sm rounded-full font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center justify-center text-center"
                      >
                        {active.ctaText}
                      </a>
                    )}
                    {active.githubLink && (
                      <a
                        href={active.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 text-sm rounded-full font-bold bg-neutral-800 border border-neutral-600 text-neutral-300 hover:border-neutral-400 hover:text-white transition-colors flex items-center justify-center text-center"
                      >
                        {active.githubText}
                      </a>
                    )}
                  </div>
                </div>

                <div className="pt-4 relative px-4">
                  <motion.div
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-neutral-600 text-xs md:text-sm lg:text-base h-40 md:h-fit pb-10 flex flex-col items-start gap-4 overflow-auto dark:text-neutral-400 [scrollbar-width:none] [-ms-overflow-style:none] [-webkit-overflow-scrolling:touch]"
                  >
                    {typeof active.content === "function"
                      ? active.content()
                      : active.content}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Card List */}
      <ul className="max-w-2xl mx-auto w-full gap-4">
        {filtered.length === 0 ? (
          <li className="text-neutral-500 font-mono text-sm text-center py-10 list-none">
            No projects match your search.
          </li>
        ) : (
          <>
            <AnimatePresence>
              {visibleCards.map((card) => (
                <motion.li
                  layout
                  key={`card-${card.title}-${id}`}
                  onClick={() => setActive(card)}
                  className="p-4 flex flex-col md:flex-row justify-between items-center hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-xl cursor-pointer"
                >
                  <div className="flex gap-4 flex-col md:flex-row">
                    <motion.div layoutId={`image-${card.title}-${id}`}>
                      <picture>
                        <source
                          srcSet={thumbSrcSet(card.src, "avif")}
                          sizes={THUMB_SIZES}
                          type="image/avif"
                        />
                        <img
                          width={100}
                          height={100}
                          src={card.src}
                          srcSet={thumbSrcSet(card.src, "webp")}
                          sizes={THUMB_SIZES}
                          alt={card.title}
                          loading="lazy"
                          decoding="async"
                          className="h-40 w-full md:h-14 md:w-14 rounded-lg object-cover object-top"
                        />
                      </picture>
                    </motion.div>
                    <div>
                      <motion.h3
                        layoutId={`title-${card.title}-${id}`}
                        className="font-medium text-neutral-800 dark:text-neutral-200 text-center md:text-left"
                      >
                        {card.title}
                      </motion.h3>
                      <motion.p
                        layoutId={`description-${card.description}-${id}`}
                        className="text-neutral-600 dark:text-neutral-400 text-center md:text-left"
                      >
                        {card.description}
                      </motion.p>
                    </div>
                  </div>


                  <div
                    className="flex gap-2 mt-4 md:mt-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {card.ctaLink && (
                      <a
                        href={card.ctaLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 text-sm rounded-full font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                      >
                        {card.ctaText}
                      </a>
                    )}
                    {card.githubLink && (
                      <a
                        href={card.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 text-sm rounded-full font-bold bg-neutral-800 border border-neutral-600 text-neutral-300 hover:border-neutral-400 hover:text-white transition-colors"
                      >
                        {card.githubText}
                      </a>
                    )}
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
            {/* View All Button */}
            {filtered.length > 5 && !showAll && (
              <li className="flex justify-center mt-4 list-none">
                <motion.button
                  layout
                  className="px-6 py-2 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-700 transition-colors"
                  onClick={() => setShowAll(true)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View All
                </motion.button>
              </li>
            )}
          </>
        )}
      </ul>

      {/* The same write-ups the modal shows, rendered into the DOM so search
          engines can read them. Collapsed like an accordion — identical content,
          revealed by opening a card. Iterates every project (not the filtered or
          sliced list) so what is crawlable never depends on UI state. */}
      <div className="hidden">
        {cards.map((card) => (
          <article key={`seo-${card.title}`}>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
            <p>Built with: {card.tags.join(", ")}</p>
            {typeof card.content === "function" ? card.content() : card.content}
          </article>
        ))}
      </div>
    </>
  );
}
