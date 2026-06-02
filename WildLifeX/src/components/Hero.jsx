import React, { useState } from 'react'
import heroBg from '../assets/backgrounds/Herobg.jpg'


const ARTICLES = [
  {
    id: 1,
    image: '/assets/articles/article1.jpg',
    title: "The surprising hidden glow of one of Earth's largest birds",
    description: 'Scientists were surprised to discover cassowaries glow under ultraviolet light. It may help the birds distinguish between different species.',
    author: 'Taylor Mitchell Brown',
    date: 'April 14, 2026',
  },
  {
    id: 2,
    image: '/assets/articles/article2.jpg',
    title: 'Deep ocean creatures found thriving near volcanic vents',
    description: 'A new expedition reveals extraordinary life forms adapted to extreme heat and pressure on the ocean floor.',
    author: 'Sarah Lennox',
    date: 'April 10, 2026',
  },
  {
    id: 3,
    image: '/assets/articles/article3.jpg',
    title: 'Rainforest canopy holds 50% of all known species',
    description: 'Researchers mapping the Amazon canopy layer have uncovered thousands of previously undocumented plant and insect species.',
    author: 'Marco Reyes',
    date: 'April 6, 2026',
  },
]

// ─── COMPONENT ───────────────────────────────────────────────────────────────
export default function Hero() {

  // useState: current = which article index we're on (starts at 0)
  // setCurrent: function that updates it and triggers a re-render
  const [current, setCurrent] = useState(0)

  // Picks the article at the current index from the array
  const article = ARTICLES[current]

  // prev/next: wrap around when reaching the ends
  const prev = () => setCurrent((c) => (c === 0 ? ARTICLES.length - 1 : c - 1))
  const next = () => setCurrent((c) => (c === ARTICLES.length - 1 ? 0 : c + 1))

  return (
    // Full-screen section. relative so absolute children (bg, overlay)
    // are positioned relative to this, not the whole page.
    <section className="relative w-screen h-screen overflow-hidden">

      {/* ── BACKGROUND IMAGE ─────────────────────────────────────────────────
          absolute + inset-0 = stretch to fill the parent section.
          This renders first so it sits behind everything else.                 */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
        // Note: backgroundImage must stay inline — Tailwind can't process
        // dynamic JS values like template literals at build time.
      />

      {/* ── DARK OVERLAY ─────────────────────────────────────────────────────
          bg-black/45 = black at 45% opacity. Makes text readable.             */}
      <div className="absolute inset-0 bg-black/55" />

      {/* ── MAIN CONTENT ─────────────────────────────────────────────────────
          relative z-10 lifts this above the bg and overlay layers.
          px-28 = 7rem left/right padding from screen edges.                   */}
      <div className="relative z-10 h-full flex items-center justify-between px-38 gap-12 mt-[30px]">

        {/* ── LEFT: title + subtitle + button ────────────────────────────── */}
        <div className="flex-1 flex flex-col gap-5">

          {/* Giant heading — WILD LIFE in Poppins, X in Protest Guerrilla.
              leading-none = line-height: 1 so lines sit tight together.       */}
          <h1 className="leading-none m-0">
            <span className="block font-heading font-extrabold uppercase text-[#F2EDC2] text-[clamp(4.5rem,11vw,8.5rem)]">
              WILD
            </span>
            <span className="block font-heading font-extrabold uppercase text-[#F2EDC2] text-[clamp(4.5rem,11vw,8.5rem)]">
              LIFE{' '}
              {/* {' '} = space in JSX. font-display switches to Protest Guerrilla */}
              <span className="font-display font-normal">X</span>
            </span>
          </h1>

          {/* Subtitle — wide tracking gives an editorial/spaced-out feel */}
          <p className="font-heading font-boald text-[1rem] tracking-[0.22em] text-[#F7F8F0] opacity-85 leading-loose m-0 tracking-[8px]">
            Discover Wildlife<br />Across Ocean and Land
          </p>

          {/* Explore button — outline pill style.
              group + group-hover lets child elements respond to parent hover. */}
          <button className="inline-flex items-center gap-2 w-fit px-10 py-[0.7rem] rounded-full border-2 border-[#F2EDC2] bg-transparent text-[#F2EDC2] font-heading font-semibold text-base cursor-pointer transition-all duration-300 hover:bg-[#F2EDC2]/15">
            Explore
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

        </div>

        {/* ── RIGHT: arrows + glass card ──────────────────────────────────── */}
        {/* flex + items-center lines up the arrows with the card vertically   */}
        <div className="flex items-center gap-3 shrink-0">

          {/* LEFT ARROW — outside the card */}
          <button
            onClick={prev}
            className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xl bg-white/15 border border-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-200 cursor-pointer shrink-0"
          >
            ‹
          </button>

          {/* GLASS CARD ───────────────────────────────────────────────────────
              backdrop-blur-md blurs whatever is behind this element.
              bg-white/12 = white at 12% opacity for the frosted look.         */}
          <div className="w-[340px] rounded-[1.25rem] overflow-hidden backdrop-blur-md bg-white/12 border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.3)] flex flex-col">

            {/* Article image — changes when current changes */}
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-[190px] object-cover block"
            />

            {/* Card body */}
            <div className="p-[1.1rem] flex flex-col gap-[0.65rem]">

              {/* article.title comes from ARTICLES[current] */}
              <h3 className="font-heading font-bold text-[1rem] text-[#F7F8F0] leading-snug m-0">
                {article.title}
              </h3>

              <p className="font-body text-[0.78rem] text-[#F7F8F0]/75 leading-relaxed m-0">
                {article.description}
              </p>

              {/* Author + Read More row */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-body text-[0.7rem] text-[#F7F8F0]/60 m-0">
                    By <strong className="text-[#F7F8F0]">{article.author}</strong>
                  </p>
                  <p className="font-body text-[0.7rem] text-[#F7F8F0]/50 m-0">
                    Published {article.date}
                  </p>
                </div>
                <button className="inline-flex items-center gap-1 bg-[#346739] hover:bg-[#79AE6F] border-none rounded-full px-[14px] py-[6px] text-[#F2EDC2] font-heading text-[0.72rem] font-semibold cursor-pointer transition-colors duration-200">
                  Read More ›
                </button>
              </div>

              {/* DOT PAGINATION ───────────────────────────────────────────────
                  ARTICLES.map returns one dot per article.
                  Active dot (i === current) is wider + brighter.              */}
              <div className="flex justify-center gap-[6px] mt-1">
                {ARTICLES.map((_, i) => (
                  // _ = we don't need the item value, just the index i
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className="h-2 rounded-full border-none cursor-pointer transition-all duration-300 p-0"
                    style={{
                      // Width and color must stay inline — they depend on JS state
                      width: i === current ? '20px' : '8px',
                      backgroundColor: i === current ? '#F2EDC2' : 'rgba(247,248,240,0.35)',
                    }}
                  />
                ))}
              </div>

            </div>
          </div>

          {/* RIGHT ARROW — outside the card */}
          <button
            onClick={next}
            className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xl bg-white/15 border border-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-200 cursor-pointer shrink-0"
          >
            ›
          </button>

        </div>

      </div>
    </section>
  )
}