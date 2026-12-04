import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Icon } from '../../components/ui';
import PageLayout from '../../components/PageLayout';
import { useToast } from '../../contexts/ToastContext';
import ConfirmDialog from '../../components/ConfirmDialog';
import api from '../../services/api';
import ErrorBoundary from '../../components/ErrorBoundary';
import { Link } from 'react-router-dom';
import useClickOutside from '../../hooks/useClickOutside';
import { getApiMessage } from '../../utils/helpers';
import StatusBadge from '../../components/StatusBadge';

const TYPE_LABELS = { GENERAL: 'General', MINOR: 'Minor Project', MAJOR: 'Major Project', THESIS: 'Thesis' };
const TYPE_ICONS = { GENERAL: 'folder', MINOR: 'science', MAJOR: 'engineering', THESIS: 'library_books' };
const TYPE_COLORS = {
  GENERAL: { bg: 'var(--color-surface-container)', accent: 'var(--color-on-surface-variant)' },
  MINOR: { bg: 'var(--color-primary-container)', accent: 'var(--color-primary)' },
  MAJOR: { bg: 'var(--color-warning-container)', accent: 'var(--color-warning)' },
  THESIS: { bg: 'var(--color-secondary-container)', accent: 'var(--color-secondary)' },
};

const FORM_LABEL = { display: 'block', marginBottom: 6, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600, color: 'var(--color-on-surface-variant)' };
const FORM_LABEL_MUTED = { fontWeight: 400, textTransform: 'none', letterSpacing: 'normal', fontSize: 11, color: 'var(--color-on-surface-variant)' };

/* ─── Create / Submit Form (full-width panel below the card) ─── */
function CreateGroupForm({ announcement, user, createForm, setCreateForm, selectedMembers, setSelectedMembers, availableStudents, loadAvailableStudents, inviteLoading, onCreate, onCancel }) {
  const { toast } = useToast();
  const [memberSearch, setMemberSearch] = useState('');
  const [memberOpen, setMemberOpen] = useState(false);
  const memberRef = useRef(null);

  useClickOutside(memberRef, () => setMemberOpen(false), memberOpen);

  const selectMember = (student) => {
    if (!selectedMembers.includes(student.id)) {
      setSelectedMembers(prev => [...prev, student.id]);
    }
    setMemberSearch('');
    setMemberOpen(false);
  };

  const removeMember = (id) => {
    setSelectedMembers(prev => prev.filter(x => x !== id));
  };

  const filtered = availableStudents.filter(s =>
    `${s.firstName} ${s.lastName} ${s.rollNumber || ''}`.toLowerCase().includes(memberSearch.toLowerCase())
  ).filter(s => !selectedMembers.includes(s.id) && s.id !== user.id);

  const isThesis = announcement.type === 'THESIS';
  const colors = TYPE_COLORS[announcement.type] || TYPE_COLORS.GENERAL;

  return (
    <div className="animate-fade-in-up" style={{
      background: 'var(--color-surface-container-lowest)',
      border: '1px solid var(--color-outline-variant)',
      borderRadius: 'var(--border-radius-lg)',
      overflow: 'hidden',
    }}>
      {/* Header strip */}
      <div style={{
        padding: '14px 20px',
        background: colors.bg,
        borderBottom: '1px solid var(--color-outline-variant)',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: 'var(--border-radius-md)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: colors.accent, color: '#fff',
        }}>
          <Icon name={isThesis ? 'description' : 'group_add'} className="material-symbols-outlined" style={{ fontSize: 18 }} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600, fontSize: 14 }}>{isThesis ? 'Submit Thesis' : 'Create New Group'}</div>
          <div style={{ fontSize: 12, color: 'var(--color-on-surface-variant)' }}>{TYPE_LABELS[announcement.type]}</div>
        </div>
        <button className="icon-btn" onClick={onCancel} title="Close" style={{ marginLeft: 'auto' }}>
          <Icon name="close" className="material-symbols-outlined" style={{ fontSize: 20 }} />
        </button>
      </div>

      {/* Form body */}
      <div style={{ padding: '8px 24px 24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ paddingTop: 18, paddingBottom: 18, borderBottom: '1px solid var(--color-outline-variant)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 16 }}>
              <span style={{
                width: 26, height: 26, flexShrink: 0, borderRadius: '50%',
                background: 'var(--color-primary)', color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 700,
              }}>1</span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{isThesis ? 'Thesis details' : 'Group details'}</div>
                <div style={{ fontSize: 12, color: 'var(--color-on-surface-variant)', marginTop: 2 }}>
                  {isThesis ? 'Provide the details of your master thesis submission.' : 'Name your group and describe the project you plan to work on.'}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {!isThesis && (
                <div className="form-group" style={{ margin: 0 }}>
                  <label style={FORM_LABEL}>Group Name</label>
                  <input className="form-input" value={createForm.name} onChange={e => setCreateForm({...createForm, name: e.target.value})} placeholder="Enter a name for your group" />
                </div>
              )}

              <div className="form-group" style={{ margin: 0 }}>
                <label style={FORM_LABEL}>{isThesis ? 'Thesis Title' : 'Project Title'}</label>
                <input className="form-input" value={createForm.projectTitle} onChange={e => setCreateForm({...createForm, projectTitle: e.target.value})} placeholder={isThesis ? 'Enter thesis title' : 'Enter project title'} />
              </div>

              {!isThesis && (
                <div className="form-group" style={{ margin: 0 }}>
                  <label style={FORM_LABEL}>
                    Description <span style={FORM_LABEL_MUTED}>(optional)</span>
                  </label>
                  <textarea className="form-input" rows={3} value={createForm.description || ''} onChange={e => setCreateForm({...createForm, description: e.target.value})} placeholder="Brief description of your project..." />
                </div>
              )}
            </div>
          </div>

          <div style={{ paddingBottom: 18, borderBottom: '1px solid var(--color-outline-variant)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 14 }}>
              <span style={{
                width: 26, height: 26, flexShrink: 0, borderRadius: '50%',
                background: 'var(--color-primary)', color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 700,
              }}>2</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>Project proposal <span style={{ color: 'var(--color-error)' }}>*</span></div>
                <div style={{ fontSize: 12, color: 'var(--color-on-surface-variant)', marginTop: 2 }}>Upload a single PDF document for your proposal.</div>
              </div>
              {createForm.pdfUrl && <span className="badge badge-active"><span className="dot" />Ready</span>}
            </div>

            <label style={{
              display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer',
              padding: '16px 18px', borderRadius: 'var(--border-radius-md)',
              border: `1.5px dashed ${createForm.pdfUrl ? 'var(--color-success)' : 'var(--color-outline)'}`,
              background: createForm.pdfUrl ? 'var(--color-success-container)' : 'var(--color-surface-container-low)',
              transition: 'border-color 0.15s ease, background 0.15s ease',
            }}>
              <input
                type="file"
                accept=".pdf"
                style={{ display: 'none' }}
                onChange={async (e) => {
                  const file = e.target.files[0];
                  if (!file) return;
                  if (file.type !== 'application/pdf') {
                    toast.error('Only PDF documents are allowed');
                    return;
                  }
                  try {
                    const fd = new FormData();
                    fd.append('document', file);
                    fd.append('isStandalone', 'true');
                    const res = await api.post('/students/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
                    const url = res.data.documentUrl || res.data.fileUrl || res.data.url;
                    if (!url) {
                      toast.error('File upload failed to return document URL');
                      return;
                    }
                    setCreateForm(prev => ({ ...prev, pdfUrl: url }));
                    toast.success('Proposal PDF attached!');
                  } catch (err) {
                    toast.error(getApiMessage(err) || 'Failed to upload PDF');
                  }
                }}
              />
              <span style={{
                width: 40, height: 40, flexShrink: 0, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: createForm.pdfUrl ? 'var(--color-success)' : 'var(--color-primary-container)',
                color: createForm.pdfUrl ? '#fff' : 'var(--color-primary)',
              }}>
                <Icon name={createForm.pdfUrl ? 'task_alt' : 'upload_file'} className="material-symbols-outlined" style={{ fontSize: 22 }} />
              </span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: 'block', fontSize: 13, fontWeight: 600 }}>
                  {createForm.pdfUrl ? 'Proposal PDF attached' : 'Click to attach proposal PDF'}
                </span>
                <span style={{ display: 'block', fontSize: 12, color: 'var(--color-on-surface-variant)', marginTop: 2 }}>
                  {createForm.pdfUrl ? 'Uploaded successfully — click to replace.' : 'PDF only. Required to create the group.'}
                </span>
              </span>
              <Icon name="chevron_right" className="material-symbols-outlined" style={{ fontSize: 20, color: 'var(--color-on-surface-variant)' }} />
            </label>
          </div>

          {!isThesis && (
            <div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 14 }}>
                <span style={{
                  width: 26, height: 26, flexShrink: 0, borderRadius: '50%',
                  background: 'var(--color-primary)', color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 700,
                }}>3</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>Team members</div>
                  <div style={{ fontSize: 12, color: 'var(--color-on-surface-variant)', marginTop: 2 }}>
                    Add up to {announcement.groupSizeMax - 1} more ({announcement.groupSizeMax} including you).
                  </div>
                </div>
                <span className="badge badge-info">{selectedMembers.length}/{announcement.groupSizeMax - 1}</span>
              </div>

              {selectedMembers.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                  {selectedMembers.map(id => {
                    const s = availableStudents.find(x => x.id === id);
                    return s ? (
                      <span key={id} style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8,
                        padding: '4px 8px 4px 4px',
                        background: 'var(--color-surface-container)',
                        border: '1px solid var(--color-outline-variant)',
                        borderRadius: 20, fontSize: 13, fontWeight: 500,
                      }}>
                        <span style={{
                          width: 26, height: 26, borderRadius: '50%',
                          background: 'var(--color-primary)', color: '#fff',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 11, fontWeight: 600,
                        }}>
                          {s.firstName?.[0]}{s.lastName?.[0]}
                        </span>
                        {s.firstName} {s.lastName}
                        <span onClick={() => removeMember(id)} style={{ cursor: 'pointer', display: 'flex', color: 'var(--color-on-surface-variant)' }}>
                          <Icon name="close" className="material-symbols-outlined" style={{ fontSize: 16 }} />
                        </span>
                      </span>
                    ) : null;
                  })}
                </div>
              )}

              <div className="sup-dropdown-trigger" ref={memberRef}>
                <div className="sup-search-wrapper" onClick={() => setMemberOpen(true)}>
                  <Icon name="search" className="material-symbols-outlined" />
                  <input
                    type="text"
                    placeholder="Search students by name or roll number..."
                    value={memberSearch}
                    onChange={e => { setMemberSearch(e.target.value); setMemberOpen(true); }}
                    onFocus={() => setMemberOpen(true)}
                    style={{ flex: 1 }}
                  />
                  {memberOpen && (
                    <Icon name="arrow_drop_up" className="material-symbols-outlined sup-dropdown-arrow" />
                  )}
                </div>
                {memberOpen && (
                  <div className="sup-dropdown" style={{ maxHeight: 220, overflowY: 'auto' }}>
                    {inviteLoading ? (
                      <div className="sup-dropdown-empty">Loading students...</div>
                    ) : filtered.length > 0 ? (
                      filtered.map(s => (
                        <div key={s.id} className="sup-dropdown-item" onClick={() => selectMember(s)}>
                          <div className="sup-dropdown-item-avatar">{s.firstName?.[0]}{s.lastName?.[0]}</div>
                          <div className="sup-dropdown-item-info">
                            <div className="sup-dropdown-item-name">{s.firstName} {s.lastName}</div>
                            <div className="sup-dropdown-item-email">{s.rollNumber || s.email} · {s.program?.code || '—'}</div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="sup-dropdown-empty" style={{ padding: 16, textAlign: 'center' }}>
                        No students found.{availableStudents.length === 0 ? ' Click "Reload" below to load your program mates.' : ''}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <button className="btn btn-sm btn-outline" style={{ marginTop: 10, width: '100%', justifyContent: 'center' }} onClick={loadAvailableStudents} disabled={inviteLoading}>
                <Icon name={inviteLoading ? 'sync' : 'refresh'} className="material-symbols-outlined" style={{ fontSize: 16 }} />
                {inviteLoading ? 'Loading...' : 'Reload Program Students'}
              </button>
            </div>
          )}

          {isThesis && (
            <div style={{
              padding: 12, borderRadius: 'var(--border-radius-md)',
              background: 'var(--color-surface-container-low)',
              color: 'var(--color-on-surface-variant)', fontSize: 13,
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <Icon name="info" className="material-symbols-outlined" style={{ fontSize: 18 }} />
              Master theses are individual submissions — no group members needed.
            </div>
          )}
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 22 }}>
          <button className="btn btn-outline" onClick={onCancel}>Cancel</button>
          <button className={`btn ${isThesis ? 'btn-warning' : 'btn-primary'}`} onClick={onCreate} disabled={!isThesis && selectedMembers.length > announcement.groupSizeMax - 1}>
            <Icon name={isThesis ? 'description' : 'add'} className="material-symbols-outlined" /> {isThesis ? 'Submit Thesis' : 'Create Group'}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Announcement Card ─── */
function AnnouncementCard({ a, isSelected, onSelect, children }) {
  const colors = TYPE_COLORS[a.type] || TYPE_COLORS.GENERAL;
  const icon = TYPE_ICONS[a.type] || 'folder';

  return (
    <div className="bento-card" style={{
      background: 'var(--color-surface-container-lowest)',
      border: isSelected ? `2px solid ${colors.accent}` : '1px solid var(--color-outline-variant)',
      borderRadius: 'var(--border-radius-lg)',
      overflow: 'hidden',
      transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
    }}>
      {/* Top accent bar */}
      <div style={{ height: 3, background: colors.accent }} />

      <div style={{ padding: 20 }}>
        <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
          {/* Icon */}
          <div style={{
            width: 44, height: 44, borderRadius: 'var(--border-radius-md)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: colors.bg, color: colors.accent, flexShrink: 0,
          }}>
            <Icon name={icon} className="material-symbols-outlined" style={{ fontSize: 22 }} />
          </div>

          {/* Info */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <h4 style={{ margin: '0 0 4px 0', fontSize: 15, fontWeight: 600, lineHeight: 1.3 }}>{a.title}</h4>
            <p style={{ margin: '0 0 10px 0', fontSize: 13, color: 'var(--color-on-surface-variant)', lineHeight: 1.5 }}>{a.message}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span className={`badge badge-${a.type === 'THESIS' ? 'warning' : 'info'}`}>{TYPE_LABELS[a.type]}</span>
              <span style={{ fontSize: 12, color: 'var(--color-on-surface-variant)', display: 'flex', alignItems: 'center', gap: 4 }}>
                <Icon name="people" className="material-symbols-outlined" style={{ fontSize: 14 }} />
                Max {a.groupSizeMax} members
              </span>
              {a.batch && (
                <span style={{ fontSize: 12, color: 'var(--color-on-surface-variant)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Icon name="calendar_today" className="material-symbols-outlined" style={{ fontSize: 14 }} />
                  Batch {a.batch}
                </span>
              )}
              {a.program?.code && (
                <span style={{ fontSize: 12, color: 'var(--color-on-surface-variant)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Icon name="school" className="material-symbols-outlined" style={{ fontSize: 14 }} />
                  {a.program.code}
                </span>
              )}
            </div>
          </div>

          {/* Action button */}
          {!isSelected && (
            <div style={{ flexShrink: 0 }}>
              {children}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Group Card (for My Groups) ─── */
function GroupCard({ g, user, onDelete }) {
  const typeColors = TYPE_COLORS[g.projectType] || TYPE_COLORS.GENERAL;
  const isLeader = g.members?.[0]?.student?.id === user.id;

  return (
    <div className="bento-card" style={{
      background: 'var(--color-surface-container-lowest)',
      border: '1px solid var(--color-outline-variant)',
      borderRadius: 'var(--border-radius-lg)',
      padding: 20,
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 12 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <span style={{ fontWeight: 600, fontSize: 15 }}>{g.name}</span>
            {isLeader && (
              <span style={{
                fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px',
                padding: '2px 6px', borderRadius: 4,
                background: 'var(--color-primary-container)', color: 'var(--color-on-primary-container)',
              }}>Leader</span>
            )}
          </div>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--color-on-surface-variant)', lineHeight: 1.4 }}>{g.projectTitle}</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          <StatusBadge status={g.status} />
          {g.status === 'PENDING' && isLeader && (
            <button className="icon-btn danger" title="Delete Group" onClick={() => onDelete(g.id)} style={{ marginLeft: 4 }}>
              <Icon name="delete" className="material-symbols-outlined" style={{ fontSize: 18 }} />
            </button>
          )}
        </div>
      </div>

      <div style={{ borderTop: '1px solid var(--color-outline-variant)', paddingTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className={`badge badge-${g.projectType === 'MAJOR' ? 'warning' : 'info'}`} style={{ fontSize: 11 }}>{TYPE_LABELS[g.projectType] || g.projectType}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {/* Stacked avatars */}
          <div style={{ display: 'flex', marginRight: 6 }}>
            {g.members?.slice(0, 4).map((m, i) => (
              <div key={m.id || i} title={`${m.student?.firstName} ${m.student?.lastName}`} style={{
                width: 28, height: 28, borderRadius: '50%',
                background: 'var(--color-primary)', color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 600,
                border: '2px solid var(--color-surface-container-lowest)',
                marginLeft: i > 0 ? -8 : 0,
                zIndex: g.members.length - i,
                position: 'relative',
              }}>
                {m.student?.firstName?.[0]}{m.student?.lastName?.[0]}
              </div>
            ))}
          </div>
          <span style={{ fontSize: 12, color: 'var(--color-on-surface-variant)' }}>
            {g.members?.map(m => m.student?.firstName).join(', ')}
          </span>
        </div>
      </div>
    </div>
  );
}

function StudentGroups() {
  const [eligible, setEligible] = useState([]);
  const [myGroups, setMyGroups] = useState([]);
  const [available, setAvailable] = useState([]);
  const [invitations, setInvitations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAnn, setSelectedAnn] = useState(null);
  const [createForm, setCreateForm] = useState({ name: '', projectTitle: '', description: '' });
  const [inviteSearch, setInviteSearch] = useState('');
  const [inviteOpen, setInviteOpen] = useState(false);
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [inviteLoading, setInviteLoading] = useState(false);
  const [availableStudents, setAvailableStudents] = useState([]);
  const [confirmDeleteGroupId, setConfirmDeleteGroupId] = useState(null);
  const toast = useToast();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [eRes, gRes, aRes, iRes] = await Promise.all([
        api.get('/announcements/eligible'),
        api.get('/student-groups'),
        api.get('/student-groups/available'),
        api.get('/student-groups/invitations'),
      ]);
      setEligible(eRes.data);
      setMyGroups(gRes.data);
      setAvailable(aRes.data);
      setInvitations(iRes.data);
    } catch (e) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadAll(); }, []);

  const handleCreate = async () => {
    if (!selectedAnn) return;
    if (!createForm.pdfUrl) {
      toast.warning('Project Proposal PDF document is required');
      return;
    }
    try {
      await api.post('/student-groups', {
        announcementId: selectedAnn.id,
        name: createForm.name.trim() || undefined,
        projectTitle: createForm.projectTitle.trim() || undefined,
        description: createForm.description?.trim() || undefined,
        pdfUrl: createForm.pdfUrl || undefined,
        programId: user.programId,
        memberIds: selectedMembers,
      });
      toast.success('Group created!');
      setSelectedAnn(null);
      setCreateForm({ name: '', projectTitle: '', description: '', pdfUrl: '' });
      setSelectedMembers([]);
      loadAll();
    } catch (err) {
      toast.error(getApiMessage(err) || 'Failed to create group');
    }
  };

  const loadAvailableStudents = async () => {
    if (!user.programId) { toast.warning('No program assigned'); return; }
    const batchYear = user.rollNumber?.slice(0, 3);
    setInviteLoading(true);
    try {
      const { data } = await api.get(`/student-groups/students-by-program?programId=${user.programId}&year=${batchYear}`);
      setAvailableStudents(data.filter(s => s.id !== user.id));
    } catch (e) {
      toast.error('Failed to load students');
      console.error(e);
    } finally {
      setInviteLoading(false);
    }
  };

  const handleJoin = async (groupId) => {
    try {
      await api.post(`/student-groups/${groupId}/join`);
      toast.success('Joined group!');
      loadAll();
    } catch (err) {
      toast.error(getApiMessage(err) || 'Failed to join');
    }
  };

  const handleInvite = async (groupId, inviteeId) => {
    try {
      await api.post(`/student-groups/${groupId}/invite`, { inviteeId });
      toast.success('Invitation sent!');
    } catch (err) {
      toast.error(getApiMessage(err) || 'Failed to invite');
    }
  };

  const handleRespond = async (invitationId, action) => {
    try {
      await api.put(`/student-groups/invitations/${invitationId}`, { action });
      toast.success(action === 'ACCEPT' ? 'Invitation accepted!' : 'Declined');
      loadAll();
    } catch (err) {
      toast.error(getApiMessage(err) || 'Failed');
    }
  };

  const handleDeleteGroup = async (groupId) => {
    try {
      await api.delete(`/student-groups/${groupId}`);
      toast.success('Group deleted');
      loadAll();
    } catch (err) {
      toast.error(getApiMessage(err) || 'Failed to delete group');
    } finally {
      setConfirmDeleteGroupId(null);
    }
  };

  const eligibleForGroup = eligible.filter(a => a.allowGroupFormation && !a.alreadyInAGroup);
  const myEligible = eligible.filter(a => a.allowGroupFormation && a.alreadyInAGroup);

  return (
    <ErrorBoundary>
      <PageLayout title="Group Formation" subtitle="Create or join project groups" user={user}>
        {loading ? (
          <div className="loading-state"><Icon name="progress_activity" className="material-symbols-outlined spin" /><p>Loading...</p></div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

            {/* ── Pending Invitations ── */}
            {invitations.length > 0 && (
              <div className="card animate-fade-in-up" style={{ marginBottom: 0, borderLeft: '3px solid var(--color-primary)' }}>
                <div className="card-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: '50%',
                      background: 'var(--color-primary-container)', color: 'var(--color-on-primary-container)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Icon name="mail" className="material-symbols-outlined" style={{ fontSize: 18 }} />
                    </div>
                    <div>
                      <h3 style={{ margin: 0 }}>Pending Invitations</h3>
                      <span style={{ fontSize: 12, color: 'var(--color-on-surface-variant)' }}>{invitations.length} invitation{invitations.length > 1 ? 's' : ''} waiting for your response</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {invitations.map(inv => (
                    <div key={inv.id} className="hoverable-card" style={{
                      padding: '14px 16px', borderRadius: 'var(--border-radius-md)',
                      border: '1px solid var(--color-outline-variant)',
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{
                          width: 38, height: 38, borderRadius: '50%',
                          background: 'var(--color-surface-container)', color: 'var(--color-on-surface-variant)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 13, fontWeight: 600,
                        }}>
                          {inv.inviter?.firstName?.[0]}{inv.inviter?.lastName?.[0]}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 14 }}>{inv.group.name}</div>
                          <div style={{ fontSize: 12, color: 'var(--color-on-surface-variant)' }}>
                            Invited by {inv.inviter?.firstName} {inv.inviter?.lastName}
                          </div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                        <button className="btn btn-sm btn-primary" onClick={() => handleRespond(inv.id, 'ACCEPT')}>
                          <Icon name="check" className="material-symbols-outlined" style={{ fontSize: 16 }} /> Accept
                        </button>
                        <button className="btn btn-sm btn-outline" onClick={() => handleRespond(inv.id, 'DECLINE')}>Decline</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── Open for Group Formation ── */}
            {eligibleForGroup.length > 0 && (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <Icon name="campaign" className="material-symbols-outlined" style={{ fontSize: 22, color: 'var(--color-primary)' }} />
                  <h3 style={{ margin: 0, fontSize: 17, fontWeight: 600, fontFamily: 'var(--font-title)' }}>Open for Group Formation</h3>
                  <span className="badge badge-info" style={{ marginLeft: 4 }}>{eligibleForGroup.length}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {eligibleForGroup.map(a => (
                    <div key={a.id} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                      <AnnouncementCard a={a} isSelected={selectedAnn?.id === a.id}>
                        {a.type === 'THESIS' ? (
                          <Link to="/student/forms" className="btn btn-sm btn-warning" style={{ textDecoration: 'none', whiteSpace: 'nowrap' }}>
                            <Icon name="description" className="material-symbols-outlined" /> Submit Thesis
                          </Link>
                        ) : (
                          <button className="btn btn-sm btn-primary" style={{ whiteSpace: 'nowrap' }} onClick={() => { setSelectedAnn(a); setCreateForm({ name: `Group of ${user.firstName}`, projectTitle: a.title }); }}>
                            <Icon name="group_add" className="material-symbols-outlined" /> Create Group
                          </button>
                        )}
                      </AnnouncementCard>

                      {/* Expanded form below the announcement card */}
                      {selectedAnn?.id === a.id && (
                        <CreateGroupForm
                          announcement={a}
                          user={user}
                          createForm={createForm}
                          setCreateForm={setCreateForm}
                          selectedMembers={selectedMembers}
                          setSelectedMembers={setSelectedMembers}
                          availableStudents={availableStudents}
                          loadAvailableStudents={loadAvailableStudents}
                          inviteLoading={inviteLoading}
                          onCreate={handleCreate}
                          onCancel={() => { setSelectedAnn(null); setCreateForm({ name: '', projectTitle: '' }); setSelectedMembers([]); }}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── My Groups ── */}
            {myGroups.length > 0 && (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <Icon name="groups" className="material-symbols-outlined" style={{ fontSize: 22, color: 'var(--color-primary)' }} />
                  <h3 style={{ margin: 0, fontSize: 17, fontWeight: 600, fontFamily: 'var(--font-title)' }}>My Groups</h3>
                  <span className="badge badge-active" style={{ marginLeft: 4 }}>{myGroups.length}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))', gap: 14 }}>
                  {myGroups.map(g => (
                    <GroupCard key={g.id} g={g} user={user} onDelete={setConfirmDeleteGroupId} />
                  ))}
                </div>
              </div>
            )}

            {/* ── Open Groups to Join ── */}
            {available.length > 0 && (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <Icon name="group_add" className="material-symbols-outlined" style={{ fontSize: 22, color: 'var(--color-tertiary)' }} />
                  <h3 style={{ margin: 0, fontSize: 17, fontWeight: 600, fontFamily: 'var(--font-title)' }}>Open Groups to Join</h3>
                  <span className="badge badge-info" style={{ marginLeft: 4 }}>{available.length}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))', gap: 14 }}>
                  {available.map(g => {
                    const typeColors = TYPE_COLORS[g.projectType] || TYPE_COLORS.GENERAL;
                    return (
                      <div key={g.id} className="bento-card" style={{
                        background: 'var(--color-surface-container-lowest)',
                        border: '1px solid var(--color-outline-variant)',
                        borderRadius: 'var(--border-radius-lg)',
                        padding: 20,
                      }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 12 }}>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{g.name}</div>
                            <p style={{ margin: 0, fontSize: 13, color: 'var(--color-on-surface-variant)' }}>{g.projectTitle}</p>
                          </div>
                          <span className="badge badge-active" style={{ flexShrink: 0 }}>
                            <span className="dot" />{g.slotsRemaining} slot{g.slotsRemaining > 1 ? 's' : ''} left
                          </span>
                        </div>
                        <div style={{ borderTop: '1px solid var(--color-outline-variant)', paddingTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                            <div style={{ display: 'flex', marginRight: 6 }}>
                              {g.members?.slice(0, 4).map((m, i) => (
                                <div key={m.id || i} title={`${m.student?.firstName} ${m.student?.lastName}`} style={{
                                  width: 26, height: 26, borderRadius: '50%',
                                  background: 'var(--color-tertiary)', color: '#fff',
                                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                                  fontSize: 10, fontWeight: 600,
                                  border: '2px solid var(--color-surface-container-lowest)',
                                  marginLeft: i > 0 ? -8 : 0,
                                  zIndex: g.members.length - i,
                                  position: 'relative',
                                }}>
                                  {m.student?.firstName?.[0]}{m.student?.lastName?.[0]}
                                </div>
                              ))}
                            </div>
                            <span style={{ fontSize: 12, color: 'var(--color-on-surface-variant)' }}>
                              {g.members?.map(m => m.student?.firstName).join(', ')}
                            </span>
                          </div>
                          <button className="btn btn-sm btn-primary" onClick={() => handleJoin(g.id)}>
                            <Icon name="group_add" className="material-symbols-outlined" style={{ fontSize: 16 }} /> Join
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── Already in a Group ── */}
            {myEligible.length > 0 && (
              <div className="card" style={{ marginBottom: 0, background: 'var(--color-surface-container-low)' }}>
                <div className="card-header" style={{ marginBottom: 12, paddingBottom: 12 }}>
                  <h3 style={{ margin: 0, fontSize: 15 }}>Already In a Group</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {myEligible.map(a => (
                    <div key={a.id} style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
                      padding: '10px 14px', borderRadius: 'var(--border-radius-md)',
                      background: 'var(--color-surface-container-lowest)',
                      border: '1px solid var(--color-outline-variant)',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <Icon name="check_circle" className="material-symbols-outlined" style={{ fontSize: 18, color: 'var(--color-success)' }} />
                        <span style={{ fontSize: 13, fontWeight: 500 }}>{a.title}</span>
                      </div>
                      <span className="badge badge-completed"><span className="dot" />Group formed</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── Empty state ── */}
            {eligible.length === 0 && myGroups.length === 0 && invitations.length === 0 && (
              <div className="empty-state" style={{ padding: 60 }}>
                <Icon name="groups" className="material-symbols-outlined" style={{ fontSize: 48, color: 'var(--color-outline)' }} />
                <h3>No Group Opportunities</h3>
                <p>The coordinator has not opened group formation yet. Check back later.</p>
              </div>
            )}
          </div>
        )}

        <ConfirmDialog
          open={!!confirmDeleteGroupId}
          title="Delete group"
          message="Delete this group? This action cannot be undone."
          onConfirm={() => handleDeleteGroup(confirmDeleteGroupId)}
          onCancel={() => setConfirmDeleteGroupId(null)}
          confirmLabel="Delete"
          danger
        />
      </PageLayout>
    </ErrorBoundary>
  );
}

export default StudentGroups;
