import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from './ui';
import { useLayout } from './AppLayout';

const ROLE_LABEL = {
  maintainer: 'Maintainer', coordinator: 'Coordinator', supervisor: 'Supervisor',
  student: 'Student', external: 'External Examiner', profile: 'Profile',
};

const SECTION_LABEL = {
  users: 'User Management', departments: 'Departments', bachelor: 'Bachelor Projects',
  master: "Master's Thesis", theses: 'Theses', projects: 'Projects', groups: 'Groups',
  submissions: 'Submissions', evaluations: 'Evaluations', supervisors: 'Supervisors',
  examiners: 'Examiners', 'audit-log': 'Audit Log', 'files-audit': 'File Activity',
  announcements: 'Announcements', notifications: 'Notifications', project: 'Project',
  thesis: 'Thesis', forms: 'Thesis Forms', evaluate: 'Evaluate', staff: 'Staff',
};

function resolvePageIcon(pathname, title, explicitIcon) {
  if (explicitIcon) return explicitIcon;
  const p = (pathname || '').toLowerCase();
  const t = typeof title === 'string' ? title.toLowerCase() : '';
  if (t.includes('dashboard') || p === '/coordinator' || p === '/maintainer' || p === '/supervisor' || p === '/student' || p === '/external') return 'dashboard';
  if (p.includes('bachelor') || p.includes('/projects')) return 'school';
  if (p.includes('master') || p.includes('theses') || p.includes('/thesis')) return 'library_books';
  if (p.includes('evaluation') || p.includes('evaluate')) return 'grading';
  if (p.includes('supervisor')) return 'supervisor_account';
  if (p.includes('examiner')) return 'person';
  if (p.includes('users')) return 'groups';
  if (p.includes('department')) return 'account_balance';
  if (p.includes('announcement')) return 'campaign';
  if (p.includes('files-audit')) return 'folder_open';
  if (p.includes('audit-log')) return 'history';
  if (p.includes('submission')) return 'upload_file';
  if (p.includes('group')) return 'group_add';
  if (p.includes('form')) return 'description';
  if (p.includes('notification')) return 'notifications';
  if (p.includes('profile')) return 'badge';
  return 'folder';
}

function buildCrumbs(pathname, pageTitle) {
  const segs = pathname.split('/').filter(Boolean);
  if (segs.length === 0) return [{ label: 'Home', to: '/' }];
  const crumbs = [{ label: ROLE_LABEL[segs[0]] || 'Home', to: '/' + segs[0] }];
  for (let i = 1; i < segs.length; i++) {
    const isLast = i === segs.length - 1;
    const label = isLast
      ? (pageTitle || SECTION_LABEL[segs[i]] || decodeURIComponent(segs[i]).replace(/%20/g, ' '))
      : (SECTION_LABEL[segs[i]] || decodeURIComponent(segs[i]).replace(/%20/g, ' '));
    crumbs.push({ label, to: isLast ? pathname : '/' + segs.slice(0, i + 1).join('/') });
  }
  return crumbs;
}

function PageLayout({ children, title, subtitle, actions, headerActions, icon }) {
  const { pathname } = useLocation();
  const { setActions } = useLayout();

  useEffect(() => {
    setActions(actions || null);
    return () => setActions(null);
  }, [actions, setActions]);

  const crumbs = title ? buildCrumbs(pathname, title) : [];
  const headerIcon = resolvePageIcon(pathname, title, icon);

  return (
    <main className="page-content">
      {crumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="breadcrumb-nav">
          {crumbs.map((c, i) => (
            <React.Fragment key={c.to + i}>
              {i > 0 && (
                <Icon name="chevron_right" className="material-symbols-outlined breadcrumb-sep" />
              )}
              {i === crumbs.length - 1 ? (
                <span className="breadcrumb-current">{c.label}</span>
              ) : (
                <Link to={c.to} className="breadcrumb-link">
                  {i === 0 && <Icon name="home" className="material-symbols-outlined" style={{ fontSize: 13 }} />}
                  {c.label}
                </Link>
              )}
            </React.Fragment>
          ))}
        </nav>
      )}
      {(title || subtitle || headerActions) && (
        <div className="page-header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <div className="page-header" style={{ marginBottom: 0 }}>
            <h1>
              <Icon name={headerIcon} className="material-symbols-outlined" />
              {title}
            </h1>
            {subtitle && <p>{subtitle}</p>}
          </div>
          {headerActions && <div>{headerActions}</div>}
        </div>
      )}
      {children}
    </main>
  );
}

export default PageLayout;
