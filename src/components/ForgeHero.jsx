import React, { useState } from 'react'
import { motion } from 'motion/react'

const EASE_OUT = [0.22, 1, 0.36, 1]

// The Hardware Hero component from 21st.dev (id 46925)
// Adapted for Pabon Maker Academy
export default function ForgeHero({
  brand = { name: 'Pabon Maker ACADEMY', href: '#/home' },
  projects = [],
  boardImage,
  className = ""
}) {
  const [activeProject, setActiveProject] = useState(projects[0]?.id || 'all')

  const currentProject = projects.find(p => p.id === activeProject) || projects[0]

  return (
    <div className={`forge-hero ${className}`}>
      <div className="forge-container">
        <header className="forge-nav">
          <div className="forge-brand">
            <img src="/images/logo/pabon-logo.svg" alt="Pabon logo" className="forge-logo" />
            <span>{brand.name}</span>
          </div>
          <nav className="forge-menu">
            <a href="#/courses">Courses</a>
            <a href="#/about">About</a>
            <button className="forge-cta">Get started</button>
          </nav>
        </header>

        <main className="forge-main">
          <div className="forge-content">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="forge-copy"
            >
              <h1 className="forge-title">
                {currentProject?.title[0]} <br />
                {currentProject?.title[1]} <br />
                {currentProject?.title[2]}
              </h1>
              <p className="forge-subtext">
                Hands-on training on the real faults you'll meet at the bench,
                from induction cookers to power supplies.
              </p>

              <div className="forge-actions">
                <a href="#/courses" className="forge-button primary">
                  Start learning
                </a>
                <a href="#/about" className="forge-button secondary">
                  View workshop
                </a>
              </div>

              <p className="forge-trust">Certified training, industry-standard tools, and job support.</p>
            </motion.div>

            <div className="forge-picker">
              <label>Choose your path</label>
              <div className="forge-tabs">
                {projects.map(p => (
                  <button
                    key={p.id}
                    className={`forge-tab ${activeProject === p.id ? 'active' : ''}`}
                    onClick={() => setActiveProject(p.id)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="forge-board-frame">
            <div className="forge-board">
              <img
                src={boardImage?.large}
                alt={boardImage?.alt}
                className="forge-board-img"
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
