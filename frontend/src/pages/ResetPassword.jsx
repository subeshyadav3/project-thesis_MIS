import React, { useState } from 'react';
import { Icon } from '../components/ui';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useToast } from '../contexts/ToastContext';
import { getApiMessage } from '../utils/helpers';
import AuthShell from '../components/AuthShell';

function ResetPassword() {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState('email'); // 'email' | 'reset'
  const [error, setError] = useState('');
  const toast = useToast();
  const navigate = useNavigate();

  const handleRequest = async (e) => {
    e.preventDefault();
    setError('');
    if (!email) return toast.warning('Please enter your email');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/forgot-password', { email });
      if (data.resetToken) {
        setToken(data.resetToken);
        setStep('reset');
      } else {
        toast.success('If the email exists, a reset link has been sent.');
      }
    } catch (err) {
      const msg = getApiMessage(err) || 'Failed to send reset email';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    setError('');
    if (!newPassword) return toast.warning('Please enter a new password');
    if (newPassword.length < 6) return toast.warning('Password must be at least 6 characters');
    if (newPassword !== confirmPassword) return toast.warning('Passwords do not match');
    setLoading(true);
    try {
      await api.post('/auth/reset-password', { email, newPassword, token });
      toast.success('Password reset successfully. Please login.');
      navigate('/login');
    } catch (err) {
      const msg = getApiMessage(err) || 'Failed to reset password';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell>
      <h2>Reset Password</h2>

      {error && (
        <div className="login-error">
          <Icon name="error" className="material-symbols-outlined" />
          {error}
        </div>
      )}

      {step === 'email' ? (
        <>
          <p className="login-subtitle">Enter your institutional email to receive reset instructions.</p>
          <form className="login-form" onSubmit={handleRequest}>
            <div className="login-field">
              <label>EMAIL ADDRESS</label>
              <div className="input-wrapper">
                <Icon name="badge" className="material-symbols-outlined" />
                <input
                  type="email"
                  placeholder="e.g. name@pcampus.edu.np"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <button type="submit" className="login-submit" disabled={loading}>
              {loading ? (
                <>
                  <Icon name="progress_activity" className="material-symbols-outlined spin" />
                  Sending...
                </>
              ) : (
                <>
                  Send Reset Link
                  <Icon name="send" className="material-symbols-outlined" />
                </>
              )}
            </button>
          </form>
        </>
      ) : (
        <>
          <p className="login-subtitle">Choose a strong new password for your account.</p>
          <form className="login-form" onSubmit={handleReset}>
            <div className="login-field">
              <label>NEW PASSWORD</label>
              <div className="input-wrapper">
                <Icon name="lock" className="material-symbols-outlined" />
                <input
                  type="password"
                  placeholder="Min. 6 characters"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="login-field">
              <label>CONFIRM PASSWORD</label>
              <div className="input-wrapper">
                <Icon name="lock" className="material-symbols-outlined" />
                <input
                  type="password"
                  placeholder="Re-enter new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <button type="submit" className="login-submit" disabled={loading}>
              {loading ? (
                <>
                  <Icon name="progress_activity" className="material-symbols-outlined spin" />
                  Resetting...
                </>
              ) : (
                <>
                  Reset Password
                  <Icon name="key" className="material-symbols-outlined" />
                </>
              )}
            </button>
          </form>
        </>
      )}

      <div style={{ textAlign: 'center', marginTop: 16 }}>
        <Link to="/login" style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-primary)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <Icon name="arrow_back" className="material-symbols-outlined" style={{ fontSize: 15 }} />
          Back to Sign In
        </Link>
      </div>
    </AuthShell>
  );
}

export default ResetPassword;
