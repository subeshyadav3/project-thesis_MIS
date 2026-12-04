import React, { useState } from 'react';
import { Icon } from './ui';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import api from '../services/api';

function Sidebar({ user, isOpen, onClose }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogout = async () => {
    await api.post('/auth/logout').catch(() => {});
    localStorage.removeItem('user');
    navigate('/login'); 
  };

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/') ? 'active' : '';

  const maintainerSections = [
    {
      label: 'Overview',
      items: [{ path: '/maintainer', label: 'Dashboard', icon: 'dashboard' }],
    },
    {
      label: 'Administration',
      items: [
        { path: '/maintainer/users', label: 'User Management', icon: 'groups' },
        { path: '/maintainer/departments', label: 'Departments', icon: 'account_balance' },
      ],
    },
    {
      label: 'Monitoring',
      items: [
        { path: '/maintainer/audit-log', label: 'Audit Logs', icon: 'history' },
        { path: '/maintainer/files-audit', label: 'File Activity', icon: 'folder_open' },
      ],
    },
  ];

  const degreeType = user?.program?.degreeType;
  const isBachelor = degreeType === 'BACHELOR';
  const isMaster = degreeType === 'MASTER';

  const coordinatorSections = [
    {
      label: 'Overview',
      items: [{ path: '/coordinator', label: 'Dashboard', icon: 'dashboard' }],
    },
    {
      label: 'Academic Programs',
      items: [
        ...(!isMaster ? [{ path: '/coordinator/bachelor', label: 'Bachelor Projects', icon: 'school' }] : []),
        ...(!isBachelor ? [{ path: '/coordinator/master', label: "Master's Thesis", icon: 'library_books' }] : []),
        { path: '/coordinator/evaluations', label: 'Evaluations', icon: 'grading' },
      ],
    },
    {
      label: 'People & Faculty',
      items: [
        { path: '/coordinator/supervisors', label: 'Supervisors', icon: 'supervisor_account' },
        { path: '/coordinator/examiners', label: 'Examiners', icon: 'person' },
        { path: '/coordinator/users', label: 'Users', icon: 'groups' },
      ],
    },
    {
      label: 'My Supervision & Review',
      items: [
        { path: '/supervisor/master', label: 'Supervised Theses', icon: 'task_alt' },
        { path: '/supervisor/bachelor', label: 'Supervised Projects', icon: 'task_alt' },
        { path: '/external/evaluations', label: 'Examinations', icon: 'rate_review' },
      ],
    },
    {
      label: 'Communications & Logs',
      items: [
        { path: '/coordinator/announcements', label: 'Announcements', icon: 'campaign' },
        { path: '/coordinator/audit-log', label: 'Audit Log', icon: 'history' },
        { path: '/coordinator/notifications', label: 'Notifications', icon: 'notifications' },
      ],
    },
  ];

  const supervisorSections = [
    {
      label: 'Overview',
      items: [{ path: '/supervisor', label: 'Dashboard', icon: 'dashboard' }],
    },
    {
      label: 'Supervision',
      items: [
        ...(!isMaster ? [{ path: '/supervisor/bachelor', label: 'Bachelor Projects', icon: 'school' }] : []),
        ...(!isBachelor ? [{ path: '/supervisor/master', label: "Master's Thesis", icon: 'library_books' }] : []),
      ],
    },
    {
      label: 'Evaluation',
      items: [
        { path: '/external/evaluations', label: 'Examinations', icon: 'rate_review' },
        { path: '/supervisor/notifications', label: 'Notifications', icon: 'notifications' },
      ],
    },
  ];

  const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
  const sType = storedUser?.degreeType === 'BACHELOR' ? 'bachelor' : storedUser?.degreeType === 'MASTER' ? 'master' : storedUser?.studentType;

  const studentSections = [
    {
      label: 'Overview',
      items: [{ path: '/student', label: 'Dashboard', icon: 'dashboard' }],
    },
    {
      label: 'Academic Work',
      items: [
        ...(sType === 'bachelor'
          ? [
              { path: '/student/projects', label: 'Projects', icon: 'school' },
              { path: '/student/groups', label: 'Groups', icon: 'group_add' },
            ]
          : sType === 'master'
            ? [
                { path: '/student/theses', label: 'Theses', icon: 'library_books' },
                { path: '/student/forms', label: 'Thesis Forms', icon: 'description' },
              ]
            : [
                { path: '/student/projects', label: 'Projects', icon: 'school' },
                { path: '/student/theses', label: 'Theses', icon: 'library_books' },
                { path: '/student/groups', label: 'Groups', icon: 'group_add' },
                { path: '/student/forms', label: 'Forms', icon: 'description' },
              ]
        ),
        { path: '/student/submissions', label: 'Project Submission', icon: 'upload_file' },
      ],
    },
    {
      label: 'Updates',
      items: [{ path: '/student/notifications', label: 'Notifications', icon: 'notifications' }],
    },
  ];

  const externalSections = [
    {
      label: 'Examiner Portal',
      items: [
        { path: '/external', label: 'Dashboard', icon: 'dashboard' },
        { path: '/external/evaluations', label: 'Evaluations', icon: 'grading' },
        { path: '/external/notifications', label: 'Notifications', icon: 'notifications' },
      ],
    },
  ];

  const sections = user?.role === 'MAINTAINER' ? maintainerSections
    : user?.role === 'COORDINATOR' ? coordinatorSections
    : user?.role === 'SUPERVISOR' ? supervisorSections
    : user?.role === 'STUDENT' ? studentSections
    : user?.role === 'EXTERNAL_EXAMINER' ? externalSections
    : [];

  const roleBadge = user?.role === 'EXTERNAL_EXAMINER'
    ? 'External Examiner'
    : user?.role
      ? user.role.charAt(0) + user.role.slice(1).toLowerCase()
      : 'User';

  return (
    <>
      {/* Backdrop Mobile Overlay: Clicking outside the sidebar automatically triggers onClose */}
      <div
        className={`sidebar-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
      />

      {/* Sidebar Container: Dynamically receives '.open' layout state */}
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="logo-area">
            <img
              src="/ioe_logo.png"
              onError={(e) => { e.currentTarget.src = 'https://ioe.tu.edu.np/assets/logo.png'; }}
              alt="IOE Logo"
              className="sidebar-logo"
            />
            <div className="logo-text">
              <h2>TPMS</h2>
              <p>IOE · Thesis &amp; Project</p>
            </div>
          </div>
          {/* Close button visible only inside mobile viewports */}
          <button className="sidebar-close-btn" onClick={onClose} aria-label="Close menu">
            <Icon name="close" className="material-symbols-outlined" />
          </button>
        </div>

        <ul className="sidebar-nav">
          {sections.map((section) => (
            <React.Fragment key={section.label}>
              <li className="sidebar-section-label">{section.label}</li>
              {section.items.map((link) => (
                <li key={link.path}>
                  {/* Added onClose trigger to menu links so drawer rolls away upon selecting pages */}
                  <Link to={link.path} className={isActive(link.path)} onClick={onClose}>
                    <Icon name={link.icon} className="material-symbols-outlined" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </React.Fragment>
          ))}
        </ul>

        <div className="sidebar-footer">
          <div className="sidebar-profile" onClick={() => { navigate('/profile'); onClose && onClose(); }}>
            <div className="sidebar-profile-avatar">
              {user?.firstName?.[0] || 'U'}{user?.lastName?.[0] || ''}
            </div>
            <div className="sidebar-profile-info">
              <div className="sidebar-profile-name">{user?.firstName} {user?.lastName}</div>
              <div className="sidebar-profile-email">{user?.email || ''}</div>
              <span className="sidebar-role-pill">{roleBadge}</span>
            </div>
            <Icon name="chevron_right" className="material-symbols-outlined sidebar-profile-arrow" />
          </div>
          <button className="sidebar-logout-btn" onClick={() => setShowLogoutConfirm(true)}>
            <Icon name="logout" className="material-symbols-outlined" />
            <span>Sign Out</span>
          </button>
        </div>

        {showLogoutConfirm && (
          <div className="modal-overlay" onClick={() => setShowLogoutConfirm(false)}>
            <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 400 }}>
              <div className="modal-header">
                <div className="modal-header-icon danger">
                  <Icon name="logout" className="material-symbols-outlined" />
                </div>
                <div className="modal-header-text">
                  <h2>Confirm Logout</h2>
                  <p>Are you sure you want to sign out?</p>
                </div>
              </div>
              <div className="modal-actions">
                <button className="btn btn-outline" onClick={() => setShowLogoutConfirm(false)}>
                  <Icon name="close" className="material-symbols-outlined" />
                  Cancel
                </button>
                <button className="btn btn-danger" onClick={handleLogout}>
                  <Icon name="logout" className="material-symbols-outlined" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Sidebar;