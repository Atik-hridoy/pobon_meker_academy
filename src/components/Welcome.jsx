import React, { useState } from 'react';
import { useDemoUser } from '../hooks/useDemoUser.js';
import ForgeHero from './ForgeHero.jsx';
import '../styles/forge-hero.css';

const FORGE_PROJECTS = [
  {
    id: 'induction',
    label: 'Induction Repair',
    title: ['Master the bench.', 'Repair appliances.']
  },
  {
    id: 'power',
    label: 'Power Circuits',
    title: ['Diagnose faults.', 'Restore power.']
  },
  {
    id: 'fundamentals',
    label: 'Electronics Basics',
    title: ['Learn the core.', 'Start from zero.']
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
    setTimeout(() => { location.hash = role === 'student' ? '#/dashboard' : '#/instructor'; }, 900);
  };

  const skip = r => {
    signIn({ name: r === 'instructor' ? 'Pabon Maker' : 'Guest Student', role: r, email: 'guest@example.com' });
    location.hash = r === 'student' ? '#/dashboard' : '#/instructor';
  };

  return (
    <main className="kaggle-welcome">
      <ForgeHero projects={FORGE_PROJECTS} />

      <section className="kaggle-auth" id="welcome-sign">
        <div className="kaggle-container">
          <div className="kaggle-auth-card">
            <div className="kaggle-auth-header">
              <h2>Welcome to Pabon Maker Academy</h2>
              <p>Sign in or join to start your practical electronics journey.</p>
            </div>

            <div className="kaggle-tabs" role="tablist" aria-label="Account access">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'signin'}
                className={tab === 'signin' ? 'active' : ''}
                onClick={() => { setTab('signin'); setStatus(null); }}
              >
                Sign in
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'signup'}
                className={tab === 'signup' ? 'active' : ''}
                onClick={() => { setTab('signup'); setStatus(null); }}
              >
                Join Academy
              </button>
            </div>

            <div className="kaggle-roles" role="group" aria-label="Choose a role">
              <button
                type="button"
                aria-pressed={role === 'student'}
                className={`role-btn ${role === 'student' ? 'active' : ''}`}
                onClick={() => setRole('student')}
              >
                <strong>Student</strong>
                <span>Learning Portal</span>
              </button>
              <button
                type="button"
                aria-pressed={role === 'instructor'}
                className={`role-btn ${role === 'instructor' ? 'active' : ''}`}
                onClick={() => setRole('instructor')}
              >
                <strong>Instructor</strong>
                <span>Teaching Studio</span>
              </button>
            </div>

            <form onSubmit={submit} className="kaggle-form" aria-busy={status === 'ok'}>
              {tab === 'signup' && (
                <div className="kaggle-field">
                  <label htmlFor="kaggle-name">Name</label>
                  <input
                    id="kaggle-name"
                    name="name"
                    autoComplete="name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Arif Hossain"
                    required
                  />
                </div>
              )}
              <div className="kaggle-field">
                <label htmlFor="kaggle-email">Email</label>
                <input
                  id="kaggle-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  required
                />
              </div>
              <div className="kaggle-field">
                <label htmlFor="kaggle-password">Password</label>
                <input
                  id="kaggle-password"
                  name={tab === 'signup' ? 'new-password' : 'current-password'}
                  type="password"
                  autoComplete={tab === 'signup' ? 'new-password' : 'current-password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Your password"
                  required
                />
              </div>

              <button type="submit" className="kaggle-submit" disabled={status === 'ok'}>
                {status === 'ok' ? 'Opening portal…' : (tab === 'signin' ? 'Sign in' : 'Create account')}
              </button>
            </form>

            <div className="kaggle-alt">
              <button type="button" onClick={() => skip(role)}>
                Continue as {role} without an account
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="kaggle-tail">
        <div className="kaggle-container">
          <p>© {new Date().getFullYear()} Pabon Maker Academy · Practical electronics repair education in Bangladesh.</p>
        </div>
      </footer>
    </main>
  );
}
