import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'motion/react';

const EASE_OUT = [0.22, 1, 0.36, 1];

const CYCLE_ITEMS = [
  { id: 'soldering', title: 'Soldering', desc: 'Precision hand-soldering techniques for modern PCBs.' },
  { id: 'diagnostics', title: 'Diagnostics', desc: 'Using multimeters and oscilloscopes to trace faults.' },
  { id: 'power', title: 'Power', desc: 'Restoring power supplies and inverter circuits.' }
];

export default function ForgeHero({
  brand = { name: 'Pabon Maker ACADEMY', href: '#/home' },
  projects = [],
  className = ''
}) {
  const [cycleIndex, setCycleIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const interval = setInterval(() => {
      setCycleIndex(prev => (prev + 1) % CYCLE_ITEMS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [reduceMotion]);

  const currentItem = CYCLE_ITEMS[cycleIndex];

  return (
    <div className={`kaggle-hero ${className}`}>
      <header className="kaggle-nav">
        <div className="kaggle-container kaggle-nav-inner">
          <div className="kaggle-brand">
            <img src="/images/logo/pabon-logo.svg" alt="Pabon Maker Academy logo" className="kaggle-logo" width="28" height="28" />
            <span>{brand.name}</span>
          </div>
          <nav className="kaggle-menu" aria-label="Main">
            <a href="#/courses">Courses</a>
            <a href="#/about">About</a>
            <a href="#/welcome" className="kaggle-signin">Sign in</a>
            <button type="button" className="kaggle-cta">Get started</button>
          </nav>
        </div>
      </header>

      <main className="kaggle-main">
        <div className="kaggle-container">
          <motion.div
            className="kaggle-hero-copy"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            <p className="kaggle-eyebrow">PABON MAKER · 2026</p>
            <h1 className="kaggle-title">
              {projects[0]?.title[0] || 'Master the bench.'} <br />
              {projects[0]?.title[1] || 'Repair appliances.'}
            </h1>
            <p className="kaggle-desc">
              Hands-on training in practical electronics repair. Learn from certified instructors at a real workshop in Bangladesh.
            </p>
            <div className="kaggle-actions">
              <a href="#/welcome" className="kaggle-btn-pill">Join a class</a>
              <a href="#/courses" className="kaggle-btn-ghost">Explore courses</a>
            </div>
          </motion.div>

          <div className="kaggle-visual-strip">
            <div className="kaggle-illustration">
              {/* Adapted SVG Illustration of a repair bench */}
              <svg viewBox="0 0 1200 400" aria-hidden="true" focusable="false">
                <defs>
                  <linearGradient id="warm-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fef3cd" />
                    <stop offset="100%" stopColor="#fde68a" />
                  </linearGradient>
                </defs>
                <rect width="1200" height="400" fill="url(#warm-grad)" rx="24" />
                {/* Schematic background lines */}
                <path d="M100 300 L400 100 L700 300 L1100 100" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="8 8" opacity="0.4" />
                {/* Bench Table */}
                <rect x="350" y="220" width="500" height="20" fill="#d97706" opacity="0.8" rx="4" />
                <rect x="370" y="240" width="20" height="120" fill="#b45309" rx="4" />
                <rect x="810" y="240" width="20" height="120" fill="#b45309" rx="4" />
                {/* Soldering Iron */}
                <path d="M600 180 L750 150 L755 160 L610 190 Z" fill="#374151" />
                <rect x="750" y="145" width="10" height="20" fill="#9ca3af" rx="2" />
                {/* Multimeter */}
                <rect x="400" y="150" width="140" height="100" rx="8" fill="#fff" stroke="#d1d5db" />
                <rect x="420" y="170" width="100" height="40" fill="#1f2937" rx="4" />
                <text x="440" y="198" fill="#4ade80" fontFamily="monospace" fontSize="24">12.5V</text>
                <circle cx="420" cy="230" r="8" fill="#374151" />
                <circle cx="460" cy="230" r="8" fill="#374151" />
                {/* Schematic Card */}
                <rect x="720" y="120" width="180" height="220" rx="12" fill="#fff" stroke="#e5e7eb" />
                <rect x="740" y="140" width="140" height="8" rx="4" fill="#f3f4f6" />
                <rect x="740" y="160" width="100" height="8" rx="4" fill="#f3f4f6" />
                <path d="M750 200 L790 200 L790 240 L830 240" fill="none" stroke="#f59e0b" strokeWidth="2" />
                <circle cx="750" cy="200" r="4" fill="#f59e0b" />
                <circle cx="830" cy="240" r="4" fill="#f59e0b" />
              </svg>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentItem.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? {} : { opacity: 0, y: -20, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: EASE_OUT }}
                  className="kaggle-floating-card"
                >
                  <div className="kaggle-card-icon">
                    <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none">
                      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.7-3.7a1 1 0 0 0 0-1.4l-1.6-1.6a1 1 0 0 0-1.4 0l-3.7 3.7Z" />
                      <path d="M21 16v-2a3 3 0 0 0-3-3h-2.3a7 7 0 1 0-13.4 4A2 2 0 0 0 4 16h2" />
                    </svg>
                  </div>
                  <strong>{currentItem.title}</strong>
                  <span>{currentItem.desc}</span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
