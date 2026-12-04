import React from 'react';
import { Icon } from '../components/ui';
import { useNavigate } from 'react-router-dom';

function NotFound() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const homePath = user?.role
    ? '/' + (user.role === 'EXTERNAL_EXAMINER' ? 'external' : user.role.toLowerCase())
    : '/login';

  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      minHeight: '100vh', padding: 24, background: 'var(--color-background)',
    }}>
      <div className="card animate-fade-in-up" style={{
        maxWidth: 460, width: '100%', textAlign: 'center', padding: '44px 32px', marginBottom: 0,
      }}>
        <div style={{
          width: 68, height: 68, borderRadius: 18, margin: '0 auto 20px',
          background: 'var(--color-error-container)', color: 'var(--color-error)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name="error" className="material-symbols-outlined" style={{ fontSize: 34 }} />
        </div>
        <h1 style={{ margin: 0, fontSize: 56, fontWeight: 800, color: 'var(--color-primary)', letterSpacing: '-0.04em', lineHeight: 1 }}>
          404
        </h1>
        <h2 style={{ margin: '10px 0 6px', fontSize: 18, fontWeight: 700, color: 'var(--color-on-surface)' }}>
          {user?.role === 'COORDINATOR' ? 'Section Unavailable' : 'Page Not Found'}
        </h2>
        <p style={{ fontSize: 14, color: 'var(--color-on-surface-variant)', margin: '0 0 24px', lineHeight: 1.55 }}>
          {user?.role === 'COORDINATOR'
            ? 'This section is not enabled for your assigned academic program.'
            : 'The page you requested does not exist or may have been moved.'}
        </p>
        <button className="btn btn-primary" onClick={() => navigate(homePath)}>
          <Icon name="arrow_back" className="material-symbols-outlined" />
          {user?.role ? 'Back to Dashboard' : 'Go to Sign In'}
        </button>
      </div>
    </div>
  );
}

export default NotFound;
