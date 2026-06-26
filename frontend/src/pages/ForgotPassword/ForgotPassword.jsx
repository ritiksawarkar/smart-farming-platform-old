import React, { useState } from 'react';

// Lock/Key SVG icons
const Icons = {
  Lock: () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ),
  Mail: () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
  ArrowLeft: () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  ),
  CheckCircle: () => (
    <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  )
};

export default function ForgotPassword({ onBackToLogin }) {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Simple validation
    if (!email) {
      setError('Please enter your email address.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    // Simulate sending email link
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
    }, 2000);
  };

  return (
    <div className="auth-wrapper">
      <div className="glass-card auth-card">
        {/* Logo block */}
        <div className="auth-logo-section">
          <h1 className="logo-title" style={{ fontSize: '1.6rem', textAlign: 'center' }}>Agrintel Pro</h1>
          <p className="logo-subtitle" style={{ textAlign: 'center', letterSpacing: '0.08em' }}>Enterprise Yield Management</p>
        </div>

        {!isSent ? (
          <>
            {/* Header Icon */}
            <div className="auth-icon-wrapper">
              <Icons.Lock />
            </div>

            <h2 className="auth-title">Forgot Password?</h2>
            <p className="auth-subtitle">
              Enter your registered enterprise credentials below. We'll send a secure reset token link to authenticate.
            </p>

            <form onSubmit={handleSubmit} className="auth-form">
              {error && <div className="auth-error-msg">{error}</div>}

              <div className="auth-form-group">
                <label htmlFor="email" className="auth-input-label">Email Address</label>
                <div className="auth-input-wrapper">
                  <span className="auth-input-icon"><Icons.Mail /></span>
                  <input
                    type="email"
                    id="email"
                    className="auth-input-field"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className={`btn btn-primary auth-submit-btn ${isSubmitting ? 'syncing' : ''}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <svg className="sync-spinner" style={{ width: '16px', height: '16px', marginRight: '8px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
                    </svg>
                    Sending link...
                  </>
                ) : (
                  'Send Reset Link'
                )}
              </button>
            </form>
          </>
        ) : (
          <div className="auth-success-state">
            <div className="auth-icon-wrapper success">
              <Icons.CheckCircle />
            </div>

            <h2 className="auth-title">Link Dispatched</h2>
            <p className="auth-subtitle">
              A secure authentication token has been sent to:<br />
              <strong style={{ color: '#ffffff' }}>{email}</strong>
            </p>
            <p className="auth-desc-small">
              The reset token is valid for 15 minutes. Check your inbox and security spam folders.
            </p>

            <button 
              onClick={() => {
                setIsSent(false);
                setEmail('');
              }}
              className="btn btn-secondary auth-submit-btn"
              style={{ justifyContent: 'center' }}
            >
              Resend Link
            </button>
          </div>
        )}

        {/* Back Link */}
        <div className="auth-footer-link">
          <button onClick={onBackToLogin} className="back-link-btn">
            <Icons.ArrowLeft />
            <span>Back to Login</span>
          </button>
        </div>
      </div>
    </div>
  );
}
