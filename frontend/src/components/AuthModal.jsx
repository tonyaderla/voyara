import { useState, useEffect } from 'react';
import './AuthModal.css';

function AuthModal({ isOpen, initialMode = 'signin', onClose, onLoginSuccess }) {
  const [mode, setMode] = useState(initialMode); // 'signin' or 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Keep internal mode synced if parent changes initialMode
  useEffect(() => {
    setMode(initialMode);
    setErrorMessage('');
  }, [initialMode, isOpen]);

  // Handle ESC key to dismiss
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');

    // Form Validations
    if (!email || !password) {
      setErrorMessage('Please provide both email and password.');
      return;
    }

    if (mode === 'signup' && !fullName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }

    // Construct authenticated user profile
    const userProfile = {
      id: Date.now(),
      email: email.trim().toLowerCase(),
      fullName: mode === 'signup' ? fullName.trim() : (email.split('@')[0].replace('.', ' ').replace(/\b\w/g, c => c.toUpperCase()) || 'Alex Harrison'),
      role: 'USER',
      token: `voyara-jwt-mock-${Date.now()}`,
    };

    onLoginSuccess(userProfile);
    onClose();
  };

  return (
    <div className="auth-backdrop" onClick={onClose}>
      <div className="auth-modal-window" onClick={(e) => e.stopPropagation()}>
        
        {/* CLOSE BUTTON */}
        <button className="auth-close-btn" onClick={onClose} title="Close (Esc)">
          ✕
        </button>

        {/* HEADER */}
        <div className="auth-header">
          <span className="auth-eyebrow">VOYARA SOVEREIGN PASSPORT</span>
          <h2 className="auth-title">
            {mode === 'signin' ? 'Welcome Back' : 'Create Your Dossier'}
          </h2>
          <p className="auth-subtitle">
            {mode === 'signin' 
              ? 'Access your private enclaves, reservations, and bespoke travel logs.'
              : 'Join an audited collective of global architectural travelers.'}
          </p>
        </div>

        {/* MODE TOGGLER */}
        <div className="auth-mode-toggle">
          <button 
            type="button"
            className={`auth-toggle-tab ${mode === 'signin' ? 'active' : ''}`}
            onClick={() => { setMode('signin'); setErrorMessage(''); }}
          >
            Sign In
          </button>
          <button 
            type="button"
            className={`auth-toggle-tab ${mode === 'signup' ? 'active' : ''}`}
            onClick={() => { setMode('signup'); setErrorMessage(''); }}
          >
            Create Account
          </button>
        </div>

        {/* ERROR NOTICE */}
        {errorMessage && (
          <div className="auth-error-banner">
            ⚠️ {errorMessage}
          </div>
        )}

        {/* AUTH FORM */}
        <form onSubmit={handleSubmit} className="auth-form">
          {mode === 'signup' && (
            <div className="auth-field">
              <label>FULL LEGAL NAME</label>
              <input 
                type="text" 
                placeholder="e.g. Elena Rostova"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="auth-field">
            <label>COMMUNICATION EMAIL</label>
            <input 
              type="email" 
              placeholder="name@domain.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label>AUTHENTICATION SECRET</label>
            <input 
              type="password" 
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-submit-btn">
            <span>{mode === 'signin' ? 'Authenticate & Enter' : 'Register Sovereign Dossier'}</span>
            <span className="auth-submit-arrow">→</span>
          </button>
        </form>

        {/* FOOTER SWITCH */}
        <div className="auth-switch-prompt">
          {mode === 'signin' ? (
            <span>
              New to Voyara?{' '}
              <button 
                type="button" 
                className="auth-link-btn" 
                onClick={() => { setMode('signup'); setErrorMessage(''); }}
              >
                Create an account
              </button>
            </span>
          ) : (
            <span>
              Already hold a passport?{' '}
              <button 
                type="button" 
                className="auth-link-btn" 
                onClick={() => { setMode('signin'); setErrorMessage(''); }}
              >
                Sign in
              </button>
            </span>
          )}
        </div>

      </div>
    </div>
  );
}

export default AuthModal;
