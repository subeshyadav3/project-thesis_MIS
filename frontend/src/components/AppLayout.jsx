import React, { createContext, useContext, useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Suspense } from 'react';
import { Icon } from './ui';
import Sidebar from './Sidebar';
import NotificationBell from './NotificationBell';
import CommandPalette from './CommandPalette';

const LayoutContext = createContext({ actions: null, setActions: () => {} });
export const useLayout = () => useContext(LayoutContext);

const contentFallback = (
  <div className="route-loading">
    <div className="route-loading-bar" />
    <div className="route-loading-text">
      <Icon name="progress_activity" className="material-symbols-outlined" />
      Loading…
    </div>
  </div>
);

function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [actions, setActions] = useState(null);
  const [dark, setDark] = useState(() => localStorage.getItem('tpms-theme') === 'dark');
  const { pathname } = useLocation();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    setActions(null);
    setSidebarOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('sidebar-open', sidebarOpen);
    return () => document.body.classList.remove('sidebar-open');
  }, [sidebarOpen]);

  useEffect(() => {
    if (!sidebarOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sidebarOpen]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    try {
      localStorage.setItem('tpms-theme', next ? 'dark' : 'light');
      document.body.classList.toggle('dark', next);
    } catch (_) { /* ignore */ }
  };

  const initials = `${user?.firstName?.[0] || 'U'}${user?.lastName?.[0] || ''}`;
  const fullName = `${user?.firstName || ''} ${user?.lastName || ''}`.trim() || 'Profile';
  const roleLabel = user?.role === 'EXTERNAL_EXAMINER'
    ? 'Examiner'
    : user?.role
      ? user.role.charAt(0) + user.role.slice(1).toLowerCase()
      : '';

  return (
    <LayoutContext.Provider value={{ actions, setActions }}>
      <div className="app-layout">
        <Sidebar user={user} isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <CommandPalette isOpen={commandPaletteOpen} onClose={() => setCommandPaletteOpen(false)} user={user} />

        <div className="main-content">
          <header className="top-bar">
            <div className="top-bar-left">
              <button
                className="hamburger-btn"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open menu"
              >
                <Icon name="menu" className="material-symbols-outlined" />
              </button>

              <button
                type="button"
                className="topbar-search-btn"
                onClick={() => setCommandPaletteOpen(true)}
                aria-label="Quick search"
              >
                <Icon name="search" className="material-symbols-outlined" style={{ fontSize: 17 }} />
                <span className="topbar-search-text">Search projects, theses, users…</span>
                <kbd className="topbar-search-kbd">Ctrl K</kbd>
              </button>
            </div>
            {actions && <div className="topbar-page-actions">{actions}</div>}
            <div className="top-bar-actions">
              <button
                type="button"
                className="theme-toggle-btn"
                onClick={toggleTheme}
                title={dark ? 'Switch to light theme' : 'Switch to dark theme'}
                aria-label="Toggle dark mode"
              >
                <Icon name={dark ? 'light_mode' : 'dark_mode'} className="material-symbols-outlined" />
              </button>
              <NotificationBell />
              <Link to="/profile" className="topbar-user-pill" title="Account & Profile">
                <span className="topbar-user-avatar">{initials}</span>
                <span className="topbar-user-meta">
                  <span className="topbar-user-name">{fullName}</span>
                  {roleLabel && <span className="topbar-user-role">{roleLabel}</span>}
                </span>
              </Link>
            </div>
          </header>

          <Suspense fallback={contentFallback}>
            <Outlet />
          </Suspense>
        </div>
      </div>
    </LayoutContext.Provider>
  );
}

export default AppLayout;
