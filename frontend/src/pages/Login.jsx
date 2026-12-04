import React, { useState } from 'react';
import { Icon } from '../components/ui';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useToast } from '../contexts/ToastContext';
import { getApiMessage } from '../utils/helpers';
import AuthShell from '../components/AuthShell';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('user', JSON.stringify(data.user));
      toast.success('Login successful');
      const rolePath = data.user.role === 'EXTERNAL_EXAMINER' ? 'external' : data.user.role.toLowerCase();
      navigate(`/${rolePath}`);
    } catch (err) {
      const msg = getApiMessage(err) || 'Login failed';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell>
      <h2>Sign In</h2>
      <p className="login-subtitle">Enter your institutional credentials to access your dashboard.</p>

      {error && (
        <div className="login-error">
          <Icon name="error" className="material-symbols-outlined" />
          {error}
        </div>
      )}

      <form className="login-form" onSubmit={handleSubmit}>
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

        <div className="login-field">
          <label>PASSWORD</label>
          <div className="input-wrapper">
            <Icon name="lock" className="material-symbols-outlined" />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              <Icon name={showPassword ? 'visibility_off' : 'visibility'} className="material-symbols-outlined" />
            </button>
          </div>
        </div>

        <div className="login-options">
          <label>
            <input type="checkbox" defaultChecked />
            Remember me
          </label>
          <Link to="/reset-password">Forgot Password?</Link>
        </div>

        <button type="submit" className="login-submit" disabled={loading}>
          {loading ? (
            <>
              <Icon name="progress_activity" className="material-symbols-outlined spin" />
              Signing in...
            </>
          ) : (
            <>
              Access Portal
              <Icon name="arrow_forward" className="material-symbols-outlined" />
            </>
          )}
        </button>
      </form>
    </AuthShell>
  );
}

export default Login;
