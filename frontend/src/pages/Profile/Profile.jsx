import React, { useState, useEffect } from 'react';

// Custom icons for Profile Page
const ProfileIcons = {
  User: () => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  Shield: () => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  Cpu: () => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
      <rect x="9" y="9" width="6" height="6" />
      <line x1="9" y1="1" x2="9" y2="4" />
      <line x1="15" y1="1" x2="15" y2="4" />
      <line x1="9" y1="20" x2="9" y2="22" />
      <line x1="15" y1="20" x2="15" y2="22" />
      <line x1="20" y1="9" x2="23" y2="9" />
      <line x1="20" y1="15" x2="23" y2="15" />
      <line x1="1" y1="9" x2="4" y2="9" />
      <line x1="1" y1="15" x2="4" y2="15" />
    </svg>
  ),
  Key: () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
    </svg>
  ),
  Camera: () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  ),
  Globe: () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  Trash: () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <line x1="10" y1="11" x2="10" y2="17" />
      <line x1="14" y1="11" x2="14" y2="17" />
    </svg>
  ),
  Laptop: () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="2" y1="20" x2="22" y2="20" />
      <line x1="12" y1="17" x2="12" y2="20" />
    </svg>
  ),
  Mobile: () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="12" y2="18.01" />
    </svg>
  )
};

export default function Profile({ user, onSave, showToast }) {
  // Personal Info Form State
  const [formData, setFormData] = useState({
    name: user.name || '',
    role: user.role || '',
    email: user.email || '',
    phone: user.phone || '',
    department: user.department || '',
    avatarInitials: user.avatarInitials || '',
    avatarColor: user.avatarColor || '#0cf3a8',
    avatarUrl: user.avatarUrl || null
  });

  // Password Modification State
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordError, setPasswordError] = useState('');

  // Preferences State
  const [tempUnit, setTempUnit] = useState('Celsius'); // Celsius or Fahrenheit
  const [themeMode, setThemeMode] = useState('Green'); // Green, Amber, Cyan
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    audioAlerts: true
  });

  // Two-Factor Authentication (2FA) State
  const [is2FaEnabled, setIs2FaEnabled] = useState(false);
  const [show2FaSetup, setShow2FaSetup] = useState(false);
  const [setupCode, setSetupCode] = useState('');

  // Active Sessions State (simulated)
  const [sessions, setSessions] = useState([
    { id: 1, device: 'Workstation Terminal - Chrome', location: 'Alpha Dome 4 (Primary)', ip: '192.168.1.144', activeNow: true, type: 'laptop' },
    { id: 2, device: 'Field Analyzer - iOS App', location: 'Beta Sector A (Outdoors)', ip: '10.0.4.78', activeNow: false, type: 'mobile' },
    { id: 3, device: 'HQ Secure Console - Safari', location: 'Admin Core (Offsite)', ip: '172.56.24.11', activeNow: false, type: 'laptop' }
  ]);

  // Sync state from prop changes
  useEffect(() => {
    setFormData({
      name: user.name || '',
      role: user.role || '',
      email: user.email || '',
      phone: user.phone || '',
      department: user.department || '',
      avatarInitials: user.avatarInitials || '',
      avatarColor: user.avatarColor || '#0cf3a8',
      avatarUrl: user.avatarUrl || null
    });
  }, [user]);

  // Handle CSS variable theme adjustments dynamically
  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === 'Green') {
      root.style.setProperty('--color-green-bright', '#0cf3a8');
      root.style.setProperty('--color-green', '#10b981');
      root.style.setProperty('--color-green-glow', 'rgba(12, 243, 168, 0.15)');
      root.style.setProperty('--border-glow', 'rgba(12, 243, 168, 0.1)');
    } else if (themeMode === 'Cyan') {
      root.style.setProperty('--color-green-bright', '#06b6d4');
      root.style.setProperty('--color-green', '#0891b2');
      root.style.setProperty('--color-green-glow', 'rgba(6, 182, 212, 0.15)');
      root.style.setProperty('--border-glow', 'rgba(6, 182, 212, 0.1)');
    } else if (themeMode === 'Amber') {
      root.style.setProperty('--color-green-bright', '#fbbf24');
      root.style.setProperty('--color-green', '#d97706');
      root.style.setProperty('--color-green-glow', 'rgba(251, 191, 36, 0.15)');
      root.style.setProperty('--border-glow', 'rgba(251, 191, 36, 0.1)');
    }
  }, [themeMode]);

  // File Upload Helper (simulated file read to Data URL)
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 1500000) {
        showToast('Image Too Large', 'Maximum image upload size limit is 1.5MB.');
        return;
      }
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        const base64Url = uploadEvent.target.result;
        setFormData(prev => ({ ...prev, avatarUrl: base64Url }));
        showToast('Photo Uploaded', 'Your profile picture has been compiled and updated.');
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    setFormData(prev => ({ ...prev, avatarUrl: null }));
    showToast('Photo Removed', 'Reverted back to enterprise code badge initials.');
  };

  // Save profile modifications
  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.role) {
      showToast('Validation Error', 'Profile Name and Role clearance must not be blank.');
      return;
    }
    
    // Auto-calculate initials
    const words = formData.name.trim().split(' ');
    let initials = 'AV';
    if (words.length > 0) {
      initials = words.map(w => w[0]).join('').substring(0, 2).toUpperCase();
    }

    const updated = {
      ...formData,
      avatarInitials: initials
    };

    setFormData(updated);
    onSave(updated);
    showToast('Credentials Synchronized', 'Your profile changes have been broadcasted globally.');
  };

  // Password submission validation
  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setPasswordError('');

    if (!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
      setPasswordError('All security token fields are mandatory.');
      return;
    }

    if (passwordForm.newPassword.length < 8) {
      setPasswordError('New password key must contain at least 8 characters.');
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('New passwords do not align. Match verification failed.');
      return;
    }

    showToast('Security Key Changed', 'Your account credentials key has been re-encrypted.');
    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
  };

  // 2FA activation simulator
  const handle2FaToggle = () => {
    if (is2FaEnabled) {
      setIs2FaEnabled(false);
      setShow2FaSetup(false);
      showToast('2FA Deactivated', 'Two-factor secure authentication has been disabled.');
    } else {
      setShow2FaSetup(true);
    }
  };

  const confirm2FaSetup = (e) => {
    e.preventDefault();
    if (!setupCode) {
      showToast('Setup Fail', 'Enter verification code dispatched to authenticator app.');
      return;
    }
    setIs2FaEnabled(true);
    setShow2FaSetup(false);
    setSetupCode('');
    showToast('2FA Enabled', 'Bi-lateral authentication key active for all login cycles.');
  };

  // Revoke active sessions
  const handleRevokeSession = (sessionId, deviceName) => {
    setSessions(prev => prev.filter(s => s.id !== sessionId));
    showToast('Session Revoked', `${deviceName} token successfully invalidated.`);
  };

  return (
    <div style={{ animation: 'fadeIn 0.4s ease-out' }}>
      {/* Page Title Block */}
      <div className="facility-header">
        <div>
          <h2 className="facility-title">User Account Node</h2>
          <p className="facility-subtitle">Manage authorization bounds, visual preferences, and credentials</p>
        </div>
      </div>

      <div className="profile-wrapper-layout" style={{
        display: 'grid',
        gridTemplateColumns: '300px 1fr',
        gap: '2rem',
        alignItems: 'start'
      }}>
        {/* LEFT COLUMN: AVATAR CARD & PREFERENCES */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Avatar Panel */}
          <div className="glass-card" style={{
            padding: '2rem 1.5rem',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            position: 'relative'
          }}>
            {/* Avatar Display */}
            <div style={{ position: 'relative', marginBottom: '1.25rem' }}>
              {formData.avatarUrl ? (
                <img 
                  src={formData.avatarUrl} 
                  alt={formData.name} 
                  style={{
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    border: `2px solid ${formData.avatarColor}`,
                    objectFit: 'cover',
                    boxShadow: `0 0 20px ${formData.avatarColor}33`
                  }}
                />
              ) : (
                <div style={{
                  width: '100px',
                  height: '100px',
                  borderRadius: '50%',
                  backgroundColor: `${formData.avatarColor}1A`,
                  border: `2px solid ${formData.avatarColor}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: formData.avatarColor,
                  fontSize: '2.25rem',
                  fontWeight: '800',
                  textShadow: `0 0 10px ${formData.avatarColor}4d`,
                  boxShadow: `inset 0 0 20px ${formData.avatarColor}1A`
                }}>
                  {formData.avatarInitials || 'AV'}
                </div>
              )}

              {/* Upload Button overlay */}
              <label 
                htmlFor="avatar-upload" 
                style={{
                  position: 'absolute',
                  bottom: '-2px',
                  right: '-2px',
                  backgroundColor: '#0c1a24',
                  border: '1px solid rgba(255,255,255,0.08)',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: 'var(--color-green-bright)',
                  transition: '0.2s',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-green-bright)';
                  e.currentTarget.style.backgroundColor = 'var(--bg-card-hover)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                  e.currentTarget.style.backgroundColor = '#0c1a24';
                }}
                title="Upload custom image badge"
              >
                <ProfileIcons.Camera />
                <input 
                  type="file" 
                  id="avatar-upload" 
                  accept="image/*" 
                  onChange={handlePhotoUpload} 
                  style={{ display: 'none' }}
                />
              </label>
            </div>

            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '0.25rem', color: '#ffffff' }}>{formData.name}</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.25rem' }}>
              {formData.role}
            </p>

            {/* Quick Actions */}
            <div style={{ display: 'flex', gap: '0.5rem', width: '100%' }}>
              <div style={{ flex: 1, position: 'relative' }}>
                <button 
                  className="btn btn-secondary" 
                  style={{ width: '100%', fontSize: '0.75rem', padding: '0.5rem', justifyContent: 'center' }}
                  onClick={() => {
                    const presetColors = ['#0cf3a8', '#f43f5e', '#06b6d4', '#eab308'];
                    const nextColor = presetColors[(presetColors.indexOf(formData.avatarColor) + 1) % presetColors.length];
                    setFormData(prev => ({ ...prev, avatarColor: nextColor }));
                  }}
                  type="button"
                >
                  Cycle Accent
                </button>
              </div>
              {formData.avatarUrl && (
                <button 
                  className="btn btn-secondary" 
                  style={{ fontSize: '0.75rem', padding: '0.5rem', border: '1px solid rgba(244,63,94,0.2)', color: '#f43f5e' }}
                  onClick={removePhoto}
                  title="Remove photo badge"
                  type="button"
                >
                  <ProfileIcons.Trash />
                </button>
              )}
            </div>

            <div style={{
              width: '100%',
              borderTop: '1px solid var(--border-card)',
              marginTop: '1.25rem',
              paddingTop: '1rem',
              textAlign: 'left'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.75rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Clearance Tier</span>
                <span style={{ color: 'var(--color-green-bright)', fontWeight: '600' }}>Senior Agronomist (L4)</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Node Cluster</span>
                <span style={{ color: '#ffffff', fontWeight: '500' }}>Alpha Facility</span>
              </div>
            </div>
          </div>

          {/* Preferences Card */}
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: '700', marginBottom: '1rem', borderBottom: '1px solid var(--border-card)', paddingBottom: '0.5rem', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ProfileIcons.Cpu /> Settings & Preferences
            </h4>

            {/* Telemetry Unit */}
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontWeight: '500' }}>Telemetry Units</label>
              <div style={{
                display: 'flex',
                backgroundColor: 'rgba(255,255,255,0.02)',
                border: '1px solid var(--border-card)',
                borderRadius: '8px',
                padding: '2px'
              }}>
                <button 
                  style={{
                    flex: 1,
                    background: tempUnit === 'Celsius' ? 'rgba(16,185,129,0.08)' : 'transparent',
                    border: 'none',
                    borderRadius: '6px',
                    color: tempUnit === 'Celsius' ? 'var(--color-green-bright)' : 'var(--text-secondary)',
                    padding: '0.4rem',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onClick={() => {
                    setTempUnit('Celsius');
                    showToast('Units Changed', 'Telemetry unit changed to metric Celsius (°C).');
                  }}
                  type="button"
                >
                  Metric (°C)
                </button>
                <button 
                  style={{
                    flex: 1,
                    background: tempUnit === 'Fahrenheit' ? 'rgba(16,185,129,0.08)' : 'transparent',
                    border: 'none',
                    borderRadius: '6px',
                    color: tempUnit === 'Fahrenheit' ? 'var(--color-green-bright)' : 'var(--text-secondary)',
                    padding: '0.4rem',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onClick={() => {
                    setTempUnit('Fahrenheit');
                    showToast('Units Changed', 'Telemetry unit changed to imperial Fahrenheit (°F).');
                  }}
                  type="button"
                >
                  Imperial (°F)
                </button>
              </div>
            </div>

            {/* Theme Selector */}
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontWeight: '500' }}>Accent Theme</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                {['Green', 'Cyan', 'Amber'].map(theme => (
                  <button 
                    key={theme}
                    style={{
                      backgroundColor: themeMode === theme ? 'rgba(255,255,255,0.04)' : 'transparent',
                      border: '1px solid',
                      borderColor: themeMode === theme ? 'var(--color-green-bright)' : 'var(--border-card)',
                      borderRadius: '8px',
                      color: themeMode === theme ? 'var(--color-green-bright)' : 'var(--text-secondary)',
                      padding: '0.5rem',
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                    onClick={() => {
                      setThemeMode(theme);
                      showToast('Interface Recalibrated', `Accent theme adjusted to ${theme}.`);
                    }}
                    type="button"
                  >
                    <span style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      backgroundColor: theme === 'Green' ? '#0cf3a8' : theme === 'Cyan' ? '#06b6d4' : '#fbbf24',
                      boxShadow: themeMode === theme ? `0 0 6px ${theme === 'Green' ? '#0cf3a8' : theme === 'Cyan' ? '#06b6d4' : '#fbbf24'}` : 'none'
                    }} />
                    {theme}
                  </button>
                ))}
              </div>
            </div>

            {/* Notification Channels */}
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontWeight: '500' }}>Alert Feeds Settings</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', cursor: 'pointer', color: '#ffffff' }}>
                  <input 
                    type="checkbox" 
                    checked={notifications.email} 
                    style={{ accentColor: 'var(--color-green-bright)' }}
                    onChange={(e) => setNotifications(prev => ({ ...prev, email: e.target.checked }))}
                  />
                  Email Broadcasts
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', cursor: 'pointer', color: '#ffffff' }}>
                  <input 
                    type="checkbox" 
                    checked={notifications.sms} 
                    style={{ accentColor: 'var(--color-green-bright)' }}
                    onChange={(e) => {
                      setNotifications(prev => ({ ...prev, sms: e.target.checked }));
                      if (e.target.checked && !formData.phone) {
                        showToast('Missing Phone Number', 'Configure a phone number under profile settings to receive SMS alerts.');
                      }
                    }}
                  />
                  SMS Direct Sync
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', cursor: 'pointer', color: '#ffffff' }}>
                  <input 
                    type="checkbox" 
                    checked={notifications.audioAlerts} 
                    style={{ accentColor: 'var(--color-green-bright)' }}
                    onChange={(e) => setNotifications(prev => ({ ...prev, audioAlerts: e.target.checked }))}
                  />
                  Telemetry Node Beep
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: DETAIL EDIT & SECURITY */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Personal Info Edit Form */}
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h4 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-card)', paddingBottom: '0.5rem', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ProfileIcons.User /> Profile Node Configuration
            </h4>

            <form onSubmit={handleSaveProfile} className="auth-form" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.25rem' }}>
              
              <div className="auth-form-group" style={{ gridColumn: 'span 2' }}>
                <label className="auth-input-label">Full Name</label>
                <input 
                  type="text" 
                  className="auth-input-field" 
                  style={{ paddingLeft: '1rem' }} 
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div className="auth-form-group">
                <label className="auth-input-label">Clearance Role</label>
                <input 
                  type="text" 
                  className="auth-input-field" 
                  style={{ paddingLeft: '1rem' }} 
                  value={formData.role}
                  onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value }))}
                />
              </div>

              <div className="auth-form-group">
                <label className="auth-input-label">Primary Sector / Department</label>
                <input 
                  type="text" 
                  className="auth-input-field" 
                  style={{ paddingLeft: '1rem' }} 
                  value={formData.department}
                  onChange={(e) => setFormData(prev => ({ ...prev, department: e.target.value }))}
                />
              </div>

              <div className="auth-form-group">
                <label className="auth-input-label">Secure Email Address</label>
                <input 
                  type="email" 
                  className="auth-input-field" 
                  style={{ paddingLeft: '1rem' }} 
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>

              <div className="auth-form-group">
                <label className="auth-input-label">Mobile Contact Key</label>
                <input 
                  type="text" 
                  className="auth-input-field" 
                  style={{ paddingLeft: '1rem' }} 
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                />
              </div>

              <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                <button type="submit" className="btn btn-primary" style={{ padding: '0.7rem 2rem' }}>
                  Save Account Changes
                </button>
              </div>
            </form>
          </div>

          {/* Security Credentials & 2FA */}
          <div className="profile-security-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            
            {/* Password Reset */}
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: '700', marginBottom: '1rem', borderBottom: '1px solid var(--border-card)', paddingBottom: '0.5rem', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ProfileIcons.Key /> Modify Cryptographic Key
              </h4>

              <form onSubmit={handlePasswordSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {passwordError && <div className="auth-error-msg" style={{ padding: '0.5rem', fontSize: '0.75rem' }}>{passwordError}</div>}
                
                <div className="auth-form-group">
                  <label className="auth-input-label">Current Node Password</label>
                  <input 
                    type="password" 
                    className="auth-input-field" 
                    style={{ paddingLeft: '1rem', paddingTop: '0.5rem', paddingBottom: '0.5rem' }} 
                    placeholder="••••••••"
                    value={passwordForm.currentPassword}
                    onChange={(e) => setPasswordForm(prev => ({ ...prev, currentPassword: e.target.value }))}
                  />
                </div>

                <div className="auth-form-group">
                  <label className="auth-input-label">New Secure Password</label>
                  <input 
                    type="password" 
                    className="auth-input-field" 
                    style={{ paddingLeft: '1rem', paddingTop: '0.5rem', paddingBottom: '0.5rem' }} 
                    placeholder="••••••••"
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm(prev => ({ ...prev, newPassword: e.target.value }))}
                  />
                </div>

                <div className="auth-form-group">
                  <label className="auth-input-label">Confirm Password Verification</label>
                  <input 
                    type="password" 
                    className="auth-input-field" 
                    style={{ paddingLeft: '1rem', paddingTop: '0.5rem', paddingBottom: '0.5rem' }} 
                    placeholder="••••••••"
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                  />
                </div>

                <button type="submit" className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center', padding: '0.65rem' }}>
                  Update Password Key
                </button>
              </form>
            </div>

            {/* Two-Factor Authentication */}
            <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: '700', marginBottom: '1rem', borderBottom: '1px solid var(--border-card)', paddingBottom: '0.5rem', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <ProfileIcons.Shield /> Two-Factor Authentication (2FA)
                </h4>
                
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4', marginBottom: '1rem' }}>
                  Secure your agronomy node with dual-layer authentication. When active, you will be required to input a transient TOTP code.
                </p>

                {/* Status indicator */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: 'rgba(255,255,255,0.01)',
                  border: '1px solid var(--border-card)',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  marginBottom: '1rem'
                }}>
                  <div>
                    <div style={{ fontSize: '0.8rem', fontWeight: '600', color: '#ffffff' }}>Node Protection Status</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                      Method: Authenticator App TOTP
                    </div>
                  </div>
                  <div style={{
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    backgroundColor: is2FaEnabled ? 'rgba(12,243,168,0.1)' : 'rgba(244,63,94,0.1)',
                    color: is2FaEnabled ? '#0cf3a8' : '#f43f5e',
                    fontSize: '0.75rem',
                    fontWeight: '600'
                  }}>
                    {is2FaEnabled ? 'PROTECTED' : 'DEACTIVATED'}
                  </div>
                </div>

                {/* Setup Box */}
                {show2FaSetup && (
                  <form onSubmit={confirm2FaSetup} style={{
                    border: '1px solid rgba(12,243,168,0.2)',
                    backgroundColor: 'rgba(12,243,168,0.02)',
                    padding: '1rem',
                    borderRadius: '8px',
                    marginBottom: '1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                    animation: 'fadeIn 0.2s ease-out'
                  }}>
                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                      {/* Custom SVG QR Code */}
                      <svg viewBox="0 0 100 100" style={{ width: '60px', height: '60px', backgroundColor: '#ffffff', padding: '4px', borderRadius: '4px', flexShrink: 0 }}>
                        <rect x="0" y="0" width="20" height="20" fill="#000000" />
                        <rect x="5" y="5" width="10" height="10" fill="#ffffff" />
                        <rect x="80" y="0" width="20" height="20" fill="#000000" />
                        <rect x="85" y="5" width="10" height="10" fill="#ffffff" />
                        <rect x="0" y="80" width="20" height="20" fill="#000000" />
                        <rect x="5" y="85" width="10" height="10" fill="#ffffff" />
                        {/* Mock QR details */}
                        <rect x="30" y="10" width="10" height="40" fill="#000000" />
                        <rect x="50" y="30" width="20" height="10" fill="#000000" />
                        <rect x="60" y="70" width="30" height="10" fill="#000000" />
                        <rect x="40" y="50" width="10" height="30" fill="#000000" />
                        <rect x="70" y="80" width="10" height="10" fill="#000000" />
                      </svg>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', lineHeight: '1.3' }}>
                        Scan QR with Google Authenticator.<br />
                        Secret Key: <strong style={{ color: '#ffffff' }}>AGRN-VANE-4412-KEY</strong>
                      </div>
                    </div>
                    
                    <div className="auth-form-group">
                      <input 
                        type="text" 
                        maxLength="6"
                        className="auth-input-field" 
                        style={{ paddingLeft: '1rem', textAlign: 'center', fontSize: '1rem', letterSpacing: '0.2em' }} 
                        placeholder="000000"
                        value={setupCode}
                        onChange={(e) => setSetupCode(e.target.value.replace(/\D/g,''))}
                      />
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button type="button" className="btn btn-secondary" style={{ flex: 1, fontSize: '0.75rem', padding: '0.4rem', justifyContent: 'center' }} onClick={() => setShow2FaSetup(false)}>
                        Cancel
                      </button>
                      <button type="submit" className="btn btn-primary" style={{ flex: 1, fontSize: '0.75rem', padding: '0.4rem', justifyContent: 'center' }}>
                        Verify & Activate
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {!show2FaSetup && (
                <button 
                  className={`btn ${is2FaEnabled ? 'btn-secondary' : 'btn-primary'}`}
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={handle2FaToggle}
                  type="button"
                >
                  {is2FaEnabled ? 'Disable 2FA Protection' : 'Set Up Two-Factor Auth'}
                </button>
              )}
            </div>

          </div>

          {/* Active Sessions Log */}
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: '700', marginBottom: '1rem', borderBottom: '1px solid var(--border-card)', paddingBottom: '0.5rem', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ProfileIcons.Globe /> Active Node Sessions
            </h4>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {sessions.map(sess => (
                <div 
                  key={sess.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: 'rgba(255,255,255,0.01)',
                    border: '1px solid var(--border-card)',
                    padding: '0.75rem 1rem',
                    borderRadius: '8px',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border-card)'}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{
                      backgroundColor: 'rgba(255,255,255,0.03)',
                      color: sess.activeNow ? 'var(--color-green-bright)' : 'var(--text-secondary)',
                      padding: '0.5rem',
                      borderRadius: '6px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '1px solid rgba(255,255,255,0.04)'
                    }}>
                      {sess.type === 'laptop' ? <ProfileIcons.Laptop /> : <ProfileIcons.Mobile />}
                    </span>
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: '600', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        {sess.device}
                        {sess.activeNow && (
                          <span style={{
                            fontSize: '0.65rem',
                            backgroundColor: 'rgba(12,243,168,0.1)',
                            color: '#0cf3a8',
                            padding: '0.1rem 0.35rem',
                            borderRadius: '3px',
                            fontWeight: '700'
                          }}>
                            ACTIVE
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        {sess.location} • IP: {sess.ip}
                      </div>
                    </div>
                  </div>

                  {!sess.activeNow && (
                    <button 
                      className="btn btn-secondary" 
                      style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem', border: '1px solid rgba(244,63,94,0.15)', color: '#f43f5e' }}
                      onClick={() => handleRevokeSession(sess.id, sess.device)}
                      type="button"
                    >
                      Revoke
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
