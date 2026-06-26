export default function TopNavbar({
  searchValue,
  onSearchChange,
  hasNotification,
  onNotificationClick,
  onAvatarClick,
}) {
  return (
    <header className="top-navbar">
      <div className="search-bar-container">
        <svg viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          className="search-input"
          id="reports-search"
          placeholder="Search analytics, logs, or reports..."
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="navbar-actions">
        <button
          className={`nav-action-btn${hasNotification ? ' has-notification' : ''}`}
          aria-label="Notifications"
          id="notification-btn"
          onClick={onNotificationClick}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
        </button>
        <img
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256"
          alt="User profile avatar"
          className="profile-avatar"
          id="profile-avatar-btn"
          onClick={onAvatarClick}
        />
      </div>
    </header>
  );
}
