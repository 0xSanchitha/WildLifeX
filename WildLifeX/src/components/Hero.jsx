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

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const article = ARTICLES[current]

  const prev = () => setCurrent((c) => (c === 0 ? ARTICLES.length - 1 : c - 1))
  const next = () => setCurrent((c) => (c === ARTICLES.length - 1 ? 0 : c + 1))

  return (
    <section
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
      }}
    >
      {/* ── Background image ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      {/* ── Dark overlay ── */}
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.45)' }} />

      {/* ── Content ── */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 4rem',
          gap: '1rem',
        }}
      >

        {/* ─── LEFT ─── */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

          {/* Title: WILD LIFE in Poppins, X in Protest Guerrilla */}
          <h1 style={{ margin: 0, lineHeight: 0.88 }}>
            <span
              style={{
                display: 'block',
                fontFamily: "'Poppins', sans-serif",
                fontSize: 'clamp(4.5rem, 11vw, 8.5rem)',
                fontWeight: 800,
                textTransform: 'uppercase',
                color: '#F2EDC2',
                letterSpacing: '-0.01em',
              }}
            >
              WILD
            </span>
            <span
              style={{
                display: 'block',
                fontFamily: "'Poppins', sans-serif",
                fontSize: 'clamp(4.5rem, 11vw, 8.5rem)',
                fontWeight: 800,
                textTransform: 'uppercase',
                color: '#F2EDC2',
                letterSpacing: '-0.01em',
              }}
            >
              LIFE{' '}
              <span
                style={{
                  fontFamily: "'Protest Guerrilla', serif",
                  fontWeight: 400,
                }}
              >
                X
              </span>
            </span>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: '0.95rem',
              fontWeight: 400,
              letterSpacing: '0.22em',
              color: '#F7F8F0',
              opacity: 0.85,
              lineHeight: 1.9,
              margin: 0,
            }}
          >
            Discover Wildlife<br />Across Ocean and Land
          </p>

          {/* Explore button */}
          <button
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.7rem 1.6rem',
              borderRadius: '9999px',
              border: '2px solid #F2EDC2',
              backgroundColor: 'transparent',
              color: '#F2EDC2',
              fontFamily: "'Poppins', sans-serif",
              fontSize: '1rem',
              fontWeight: 600,
              cursor: 'pointer',
              width: 'fit-content',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(242,237,194,0.15)'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            Explore
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

        </div>

        {/* ─── RIGHT: News card ─── */}
        <div
          style={{
            width: '340px',
            flexShrink: 0,
            borderRadius: '1.25rem',
            overflow: 'hidden',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            backgroundColor: 'rgba(255,255,255,0.12)',
            border: '1px solid rgba(255,255,255,0.2)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Article image */}
          <div style={{ position: 'relative', height: '190px' }}>
            <img
              src={article.image}
              alt={article.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <button onClick={prev} style={arrowBtn('left')}>‹</button>
            <button onClick={next} style={arrowBtn('right')}>›</button>
          </div>

          {/* Card body */}
          <div style={{ padding: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>

            <h3 style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: '1rem',
              fontWeight: 700,
              color: '#F7F8F0',
              lineHeight: 1.3,
              margin: 0,
            }}>
              {article.title}
            </h3>

            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.78rem',
              color: 'rgba(247,248,240,0.75)',
              lineHeight: 1.6,
              margin: 0,
            }}>
              {article.description}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.7rem', color: 'rgba(247,248,240,0.6)', margin: 0 }}>
                  By <strong style={{ color: '#F7F8F0' }}>{article.author}</strong>
                </p>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.7rem', color: 'rgba(247,248,240,0.5)', margin: 0 }}>
                  Published {article.date}
                </p>
              </div>
              <button
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '4px',
                  background: '#346739', border: 'none', borderRadius: '9999px',
                  padding: '6px 14px', color: '#F2EDC2',
                  fontFamily: "'Poppins', sans-serif", fontSize: '0.72rem', fontWeight: 600,
                  cursor: 'pointer', transition: 'background 0.2s ease',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#79AE6F'}
                onMouseLeave={e => e.currentTarget.style.background = '#346739'}
              >
                Read More ›
              </button>
            </div>

            {/* Dots */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', marginTop: '0.1rem' }}>
              {ARTICLES.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)} style={{
                  width: i === current ? '20px' : '8px',
                  height: '8px',
                  borderRadius: '9999px',
                  border: 'none',
                  backgroundColor: i === current ? '#F2EDC2' : 'rgba(247,248,240,0.35)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  padding: 0,
                }} />
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

const arrowBtn = (side) => ({
  position: 'absolute',
  [side]: '0.75rem',
  top: '50%',
  transform: 'translateY(-50%)',
  background: 'rgba(0,0,0,0.4)',
  border: 'none',
  borderRadius: '50%',
  width: '28px',
  height: '28px',
  color: '#fff',
  fontSize: '1.1rem',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
})