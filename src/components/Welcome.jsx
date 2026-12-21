import React, { useState } from 'react';
import { Brand } from './Header.jsx';
import { useDemoUser } from '../hooks/useDemoUser.js';
import ForgeHero from './ForgeHero.jsx';
import '../styles/forge-hero.css';

const FORGE_PROJECTS = [
  {
    id: 'induction',
    label: 'Induction Repair',
    title: ['Master the bench.', 'Repair appliances.', 'Build your business.']
  },
  {
    id: 'power',
    label: 'Power Circuits',
    title: ['Diagnose faults.', 'Trace schematics.', 'Restore power.']
  },
  {
    id: 'fundamentals',
    label: 'Electronics Basics',
    title: ['Learn the core.', 'Use proper tools.', 'Start from zero.']
  }
];

export default function Welcome() {
  const [user, signIn] = useDemoUser();
  const [tab, setTab] = useState('signin');
  const [role, setRole] = useState('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState(null);

  const submit = e => {
    e.preventDefault();
    signIn({ name: name || (role === 'instructor' ? 'Pabon Maker' : 'Guest Student'), role, email });
    setStatus('ok');
    setTimeout(() => { location.hash = role === 'student' ? '/dashboard' : '/instructor'; }, 900);
  };

  const skip = r => {
    signIn({ name: r === 'instructor' ? 'Pabon Maker' : 'Guest Student', role: r, email: 'guest@example.com' });
    location.hash = r === 'student' ? '#/dashboard' : '#/instructor';
  };

  return (
    <main className="welcome-forge">
      {/* Creative Hero adapted from 21st.dev Forge Hardware Hero */}
      <ForgeHero
        projects={FORGE_PROJECTS}
        boardImage={{
          large: '/images/workshop.webp',
          alt: 'Electronics repair workbench with tools'
        }}
      />

      {/* Editorial Split Auth Section (inspired by 21st.dev Hirael Split Login) */}
      <section className="hirael-auth" id="welcome-sign">
        <div className="hirael-container">
          <div className="hirael-left">
            <div className="hirael-quote">
              <span className="hirael-tag">Pabon Maker Academy</span>
              <h2>"Repair work is learned at the bench, not from slides."</h2>
              <p lang="bn" className="hirael-bn">হাতে-কলমে ইলেকট্রনিক্স রিপেয়ারিং শিখে নিজের ক্যারিয়ার গড়ুন।</p>
            </div>
            <div className="hirael-stats">
              <div>
                <strong>37+</strong>
                <span>Lessons</span>
              </div>
              <div>
                <strong>15</strong>
                <span>Lab Topics</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Practical</span>
              </div>
            </div>
          </div>

          <div className="hirael-right">
            <div className="hirael-form-box">
              <div className="hirael-tabs">
                <button
                  type="button"
                  className={tab === 'signin' ? 'active' : ''}
                  onClick={() => { setTab('signin'); setStatus(null); }}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  className={tab === 'signup' ? 'active' : ''}
                  onClick={() => { setTab('signup'); setStatus(null); }}
                >
                  Join Academy
                </button>
              </div>

              <div className="hirael-roles">
                <button
                  type="button"
                  className={`role-btn ${role === 'student' ? 'active' : ''}`}
                  onClick={() => setRole('student')}
                >
                  <strong>Student</strong>
                  <span>Learning Portal</span>
                </button>
                <button
                  type="button"
                  className={`role-btn ${role === 'instructor' ? 'active' : ''}`}
                  onClick={() => setRole('instructor')}
                >
                  <strong>Instructor</strong>
                  <span>Teaching Studio</span>
                </button>
              </div>

              <form onSubmit={submit} className="hirael-form">
                {tab === 'signup' && (
                  <div className="hirael-field">
                    <label>Name</label>
                    <input
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="e.g. Arif Hossain"
                      required
                    />
                  </div>
                )}
                <div className="hirael-field">
                  <label>Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    required
                  />
                </div>
                <div className="hirael-field">
                  <label>Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                  />
                </div>

                <button type="submit" className="hirael-submit">
                  {status === 'ok' ? 'Opening portal…' : (tab === 'signin' ? 'Sign in' : 'Create account')}
                </button>
              </form>

              <div className="hirael-alt">
                <button type="button" onClick={() => skip(role)}>
                  Continue as {role} without an account
                </button>
              </div>

              <p className="hirael-footer-note">
                Local preview mode. No real account required to explore.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="forge-tail">
        <div className="container">
          <p>© {new Date().getFullYear()} Pabon Maker Academy · Practical electronics repair education in Bangladesh.</p>
        </div>
      </footer>
    </main>
  );
}
