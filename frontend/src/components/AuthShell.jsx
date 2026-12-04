import React, { useState } from 'react';
import { Icon } from './ui';

/**
 * Shared split-screen institutional shell for Login and ResetPassword pages.
 */
function AuthShell({ children }) {
  const [dark, setDark] = useState(() => localStorage.getItem('tpms-theme') === 'dark');

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    try {
      localStorage.setItem('tpms-theme', next ? 'dark' : 'light');
      document.body.classList.toggle('dark', next);
    } catch (_) { /* ignore */ }
  };

  return (
    <div className="login-page">
      <div className="academic-mesh" style={{ position: 'fixed', inset: 0, pointerEvents: 'none' }} />

      <button
        type="button"
        className="auth-theme-toggle"
        onClick={toggleTheme}
        aria-label="Toggle theme"
      >
        <Icon name={dark ? 'light_mode' : 'dark_mode'} className="material-symbols-outlined" style={{ fontSize: 16 }} />
        <span>{dark ? 'Light Mode' : 'Dark Mode'}</span>
      </button>

      <div className="login-wrapper">
        {/* Left: Institutional Showcase */}
        <div className="login-brand">
          <div className="login-institution-row">
            <img
              src="/ioe_logo.png"
              onError={(e) => { e.currentTarget.src = 'https://ioe.tu.edu.np/assets/logo.png'; }}
              alt="IOE Emblem"
              className="login-crest"
            />
            <div className="login-institution-meta">
              <span className="login-institution-title">Tribhuvan University · Institute of Engineering</span>
              <span className="login-institution-sub">Pulchowk Campus · Dept. of Electronics &amp; Computer Engineering</span>
            </div>
          </div>

          <div className="login-brand-badge">
            <Icon name="verified" className="material-symbols-outlined" style={{ fontSize: 15 }} />
            SECURE INSTITUTIONAL PORTAL
          </div>

          <h1>Thesis &amp; Project Management System</h1>
          <p style={{ marginBottom: 24 }}>
            An integrated academic platform for managing Bachelor projects, Master&apos;s theses, supervisor allocations, defense evaluations, and official examination sheets.
          </p>

          <div className="login-pillars">
            <span className="login-pillar-chip">
              <Icon name="route" className="material-symbols-outlined" style={{ fontSize: 15 }} />
              Proposal to Final Defense
            </span>
            <span className="login-pillar-chip">
              <Icon name="calendar_month" className="material-symbols-outlined" style={{ fontSize: 15 }} />
              Dual BS / AD Dates
            </span>
            <span className="login-pillar-chip">
              <Icon name="picture_as_pdf" className="material-symbols-outlined" style={{ fontSize: 15 }} />
              Evaluation Reports
            </span>
          </div>

          <div className="login-features">
            <div className="login-feature-card">
              <div className="feature-icon">
                <Icon name="groups" className="material-symbols-outlined" />
              </div>
              <h3>Unified Academic Lifecycle</h3>
              <p>Track project groups, thesis topics, submissions, and multi-stage defense marks in one place.</p>
            </div>
            <div className="login-feature-card">
              <div className="feature-icon">
                <Icon name="shield" className="material-symbols-outlined" />
              </div>
              <h3>Role-Based Governance</h3>
              <p>Dedicated workflows for coordinators, supervisors, external examiners, students, and admins.</p>
            </div>
          </div>
        </div>

        {/* Right: Auth Card */}
        <div className="login-card animate-fade-in-up">
          <div className="login-card-brand-mobile">
            <img
              src="/ioe_logo.png"
              onError={(e) => { e.currentTarget.src = 'https://ioe.tu.edu.np/assets/logo.png'; }}
              alt="IOE Emblem"
              style={{ width: 36, height: 36, objectFit: 'contain', borderRadius: 8 }}
            />
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--color-primary)', lineHeight: 1.2 }}>TPMS · IOE Pulchowk</div>
              <div style={{ fontSize: 11, color: 'var(--color-on-surface-variant)' }}>Thesis &amp; Project Portal</div>
            </div>
          </div>

          {children}

          <div className="login-footer">
            <p>Institute of Engineering · Pulchowk Campus &copy; 2026</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthShell;
