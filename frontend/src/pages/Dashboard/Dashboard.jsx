import React, { useState, useEffect, useRef } from 'react';
import Profile from './Profile';

// Custom SVG Icons (to ensure zero dependency failures and offline functionality)
const Icons = {
  Dashboard: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="9" />
      <rect x="14" y="3" width="7" height="5" />
      <rect x="14" y="12" width="7" height="9" />
      <rect x="3" y="16" width="7" height="5" />
    </svg>
  ),
  GrowRooms: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  ),
  Controls: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="21" x2="4" y2="14" />
      <line x1="4" y1="10" x2="4" y2="3" />
      <line x1="12" y1="21" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12" y2="3" />
      <line x1="20" y1="21" x2="20" y2="16" />
      <line x1="20" y1="12" x2="20" y2="3" />
      <line x1="1" y1="14" x2="7" y2="14" />
      <line x1="9" y1="8" x2="15" y2="8" />
      <line x1="17" y1="16" x2="23" y2="16" />
    </svg>
  ),
  Reports: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  ),
  Settings: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  ),
  Search: () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  Bell: () => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  ),
  Temp: () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
    </svg>
  ),
  Humidity: () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </svg>
  ),
  PH: () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="4" />
      <line x1="12" y1="2" x2="12" y2="4" />
      <line x1="12" y1="20" x2="12" y2="22" />
      <line x1="2" y1="12" x2="4" y2="12" />
      <line x1="20" y1="12" x2="22" y2="12" />
    </svg>
  ),
  Predict: () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  ),
  Profile: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
};

// Grow Rooms configuration (allowing switching dashboard telemetry datasets)
const growRoomsData = {
  'Grow Room 04': {
    name: 'Alpha Facility: Grow Room 04',
    specimens: '4,200 specimens of Saffron Sativa',
    temp: 24.2,
    humidity: 68,
    ph: 6.4,
    tempTrend: '+1.2% ↑',
    humidityTrend: '-2.4% ↓',
    phTrend: 'STABLE',
    vitality: 90,
    leafQuality: 'Optimal',
    rootMass: '+5.2%',
    projectedRoi: 24200,
    roiTrend: '+12%',
    qualityGrade: 'AAAA (Est.)',
    maturation: 78,
    estDate: 'OCT 14'
  },
  'Grow Room 03': {
    name: 'Alpha Facility: Grow Room 03',
    specimens: '5,000 specimens of Wasabi Japonica',
    temp: 18.5,
    humidity: 75,
    ph: 6.1,
    tempTrend: '-0.8% ↓',
    humidityTrend: '+1.5% ↑',
    phTrend: 'STABLE',
    vitality: 94,
    leafQuality: 'Excellent',
    rootMass: '+6.1%',
    projectedRoi: 38400,
    roiTrend: '+18%',
    qualityGrade: 'AAA+ (Est.)',
    maturation: 62,
    estDate: 'NOV 02'
  },
  'Grow Room 02': {
    name: 'Beta Facility: Grow Room 02',
    specimens: '3,200 specimens of Vanilla Planifolia',
    temp: 27.8,
    humidity: 82,
    ph: 5.8,
    tempTrend: '+2.1% ↑',
    humidityTrend: '+0.5% ↑',
    phTrend: 'FLUCTUATING',
    vitality: 85,
    leafQuality: 'Optimal',
    rootMass: '+3.8%',
    projectedRoi: 51200,
    roiTrend: '+8%',
    qualityGrade: 'AAAA (Est.)',
    maturation: 45,
    estDate: 'DEC 10'
  },
  'Grow Room 01': {
    name: 'Beta Facility: Grow Room 01',
    specimens: '1,800 specimens of Micro-greens Mix',
    temp: 20.1,
    humidity: 60,
    ph: 6.5,
    tempTrend: 'STABLE',
    humidityTrend: '-1.0% ↓',
    phTrend: 'STABLE',
    vitality: 98,
    leafQuality: 'Outstanding',
    rootMass: '+8.3%',
    projectedRoi: 12500,
    roiTrend: '+5%',
    qualityGrade: 'AAA (Est.)',
    maturation: 92,
    estDate: 'JUL 05'
  }
};

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [selectedRoomKey, setSelectedRoomKey] = useState('Grow Room 04');
  const roomData = growRoomsData[selectedRoomKey];

  // User Profile State
  const [userProfile, setUserProfile] = useState({
    name: 'Dr. Aris Vane',
    role: 'Lead Agronomist',
    email: 'aris.vane@agrintel.pro',
    phone: '+1 (555) 019-2834',
    department: 'Alpha Facility - Sector 4B',
    avatarInitials: 'AV',
    avatarColor: '#0cf3a8',
    avatarUrl: null
  });

  // Primary Telemetry State variables
  const [temp, setTemp] = useState(roomData.temp);
  const [humidity, setHumidity] = useState(roomData.humidity);
  const [ph, setPh] = useState(roomData.ph);
  const [vitality, setVitality] = useState(roomData.vitality);
  const [maturation, setMaturation] = useState(roomData.maturation);

  // Sparkline History arrays
  const [tempHistory, setTempHistory] = useState([23.8, 24.0, 24.3, 24.1, 24.2, 24.5, 24.2]);
  const [humidityHistory, setHumidityHistory] = useState([71, 70, 69, 70, 68, 67, 68]);
  const [phHistory, setPhHistory] = useState([6.4, 6.4, 6.3, 6.4, 6.5, 6.4, 6.4]);

  // Environmental Analytics Chart Data
  const [chartData, setChartData] = useState([
    { id: 1, label: '00:00', target: 60, actual: 55 },
    { id: 2, label: '02:00', target: 64, actual: 59 },
    { id: 3, label: '04:00', target: 70, actual: 67 },
    { id: 4, label: '06:00', target: 75, actual: 77 },
    { id: 5, label: '08:00', target: 82, actual: 85 },
    { id: 6, label: '10:00', target: 88, actual: 82 },
    { id: 7, label: '12:00', target: 92, actual: 95 },
    { id: 8, label: '14:00', target: 84, actual: 88 },
    { id: 9, label: '16:00', target: 76, actual: 72 },
    { id: 10, label: '18:00', target: 66, actual: 64 },
    { id: 11, label: '20:00', target: 60, actual: 58 },
    { id: 12, label: 'NOW', target: 78, actual: 74 }
  ]);

  // Alerts Feed State variables
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'critical', badge: 'CRITICAL', time: '02:14 PM', msg: 'CO2 Levels dropping in Sector 4B. Ventilation check required.' },
    { id: 2, type: 'stable', badge: 'STABLE', time: '01:05 PM', msg: 'Automated irrigation cycle complete for Zone A.' },
    { id: 3, type: 'stable', badge: 'STABLE', time: '01:00 PM', msg: 'UVA Spectrum adjusted to photoperiod schedule.' },
    { id: 4, type: 'warning', badge: 'WARNING', time: '12:45 PM', msg: 'Filter impedance reaching 85%. Maintenance recommended within 48h.' },
    { id: 5, type: 'stable', badge: 'STABLE', time: '11:12 AM', msg: 'Nutrient mix recalibrated based on weekly SAP analysis.' }
  ]);

  // UI Interactive States
  const [isLiveSync, setIsLiveSync] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [syncTimeSecs, setSyncTimeSecs] = useState(0.4);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Target values adjustable in the Controls Panel
  const [targetTemp, setTargetTemp] = useState(24.0);
  const [targetHumidity, setTargetHumidity] = useState(65);
  const [targetPh, setTargetPh] = useState(6.4);

  // Ref to track latest state inside interval
  const syncInterval = useRef(null);

  // Trigger Toast Notification Helper
  const showToast = (title, desc) => {
    setToast({ title, desc });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Sync state with selected Grow Room
  useEffect(() => {
    const data = growRoomsData[selectedRoomKey];
    setTemp(data.temp);
    setHumidity(data.humidity);
    setPh(data.ph);
    setVitality(data.vitality);
    setMaturation(data.maturation);

    // Seed historical lists with base offsets
    setTempHistory([data.temp - 0.4, data.temp - 0.2, data.temp + 0.1, data.temp - 0.1, data.temp, data.temp + 0.3, data.temp]);
    setHumidityHistory([data.humidity + 3, data.humidity + 2, data.humidity - 1, data.humidity + 2, data.humidity, data.humidity - 1, data.humidity]);
    setPhHistory([data.ph, data.ph, data.ph - 0.1, data.ph, data.ph + 0.1, data.ph, data.ph]);
    
    // Seed target sliders
    setTargetTemp(data.temp);
    setTargetHumidity(data.humidity - 3);
    setTargetPh(data.ph);

    // Clear Live Sync on room switch for stability
    setIsLiveSync(false);
  }, [selectedRoomKey]);

  // Live Sync Simulator Loop
  useEffect(() => {
    if (isLiveSync) {
      showToast('Live Sync Activated', 'Streaming real-time agronomic telemetry.');
      syncInterval.current = setInterval(() => {
        // Increment sync counters
        setSyncTimeSecs(prev => (prev > 0.8 ? 0.1 : +(prev + 0.1).toFixed(1)));

        // Fluctuate telemetry values
        setTemp(prev => +(prev + (Math.random() * 0.4 - 0.2)).toFixed(1));
        setHumidity(prev => Math.min(100, Math.max(0, Math.round(prev + (Math.random() * 2 - 1)))));
        setPh(prev => +(prev + (Math.random() * 0.1 - 0.05)).toFixed(2));
        setVitality(prev => Math.min(100, Math.max(10, +(prev + (Math.random() * 0.8 - 0.4)).toFixed(1))));
        setMaturation(prev => Math.min(100, +(prev + 0.02).toFixed(2)));

        // Update Sparkline Histories
        setTempHistory(prev => {
          const next = [...prev.slice(1), temp];
          return next;
        });
        setHumidityHistory(prev => {
          const next = [...prev.slice(1), humidity];
          return next;
        });
        setPhHistory(prev => {
          const next = [...prev.slice(1), ph];
          return next;
        });

        // Mutate actual value of "NOW" bar chart item
        setChartData(prev => {
          return prev.map(item => {
            if (item.label === 'NOW') {
              const variance = Math.round((Math.random() * 4 - 2));
              return { ...item, actual: Math.min(100, Math.max(10, item.target + variance)) };
            }
            return item;
          });
        });

        // Random alert simulation (5% chance per interval tick)
        if (Math.random() < 0.08) {
          const alertTypes = [
            { type: 'stable', badge: 'STABLE', msg: 'Nutrient flow pressure normalized.' },
            { type: 'warning', badge: 'WARNING', msg: 'Slight deviation in photoperiod UV duration detected.' },
            { type: 'critical', badge: 'CRITICAL', msg: 'Ventilation flow drop in Zone C. Manual inspection advised.' }
          ];
          const choice = alertTypes[Math.floor(Math.random() * alertTypes.length)];
          const now = new Date();
          const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          
          setAlerts(prev => [
            {
              id: Date.now(),
              type: choice.type,
              badge: choice.badge,
              time: timeString,
              msg: `${selectedRoomKey}: ${choice.msg}`
            },
            ...prev.slice(0, 7) // keep only fresh logs
          ]);
        }
      }, 2000);
    } else {
      if (syncInterval.current) {
        clearInterval(syncInterval.current);
        showToast('Live Sync Deactivated', 'Telemetry paused.');
      }
    }

    return () => clearInterval(syncInterval.current);
  }, [isLiveSync, temp, humidity, ph]);

  // Helper: Convert array values to SVG sparkline path string
  const generateSparklinePath = (data, width = 120, height = 36) => {
    const minVal = Math.min(...data) - 0.2;
    const maxVal = Math.max(...data) + 0.2;
    const valRange = maxVal - minVal || 1;
    
    return data.map((val, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((val - minVal) / valRange) * (height - 8) - 4;
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
  };

  const handleFilterClick = () => {
    setShowFilterMenu(prev => !prev);
  };

  const handleSelectRoom = (roomKey) => {
    setSelectedRoomKey(roomKey);
    setShowFilterMenu(false);
    showToast('Facility Selected', `Switched telemetry grid to ${roomKey}.`);
  };

  const handleScheduleSubmit = () => {
    setIsModalOpen(false);
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // Add success alert
    setAlerts(prev => [
      {
        id: Date.now(),
        type: 'stable',
        badge: 'SCHEDULED',
        time: timeStr,
        msg: `Harvest extraction protocol scheduled for ${roomData.estDate} in ${selectedRoomKey}.`
      },
      ...prev
    ]);
    showToast('Harvest Scheduled', `Protocol set for ${roomData.estDate}`);
  };

  const clearAlerts = () => {
    setAlerts([]);
    showToast('Alert Logs Cleared', 'Alert feed has been flushed.');
  };

  // Filter Alerts by Search Query
  const filteredAlerts = alerts.filter(alert => 
    alert.msg.toLowerCase().includes(searchQuery.toLowerCase()) ||
    alert.badge.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="dashboard-wrapper">
      {/* SIDEBAR NAVIGATION */}
      <aside className="sidebar">
        <div>
          <div className="logo-section">
            <h1 className="logo-title">Agrintel Pro</h1>
            <p className="logo-subtitle">Enterprise Yield Management</p>
          </div>

          <nav className="sidebar-nav">
            <button 
              className={`nav-item ${activeTab === 'Dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('Dashboard')}
            >
              <Icons.Dashboard />
              Dashboard
            </button>
            <button 
              className={`nav-item ${activeTab === 'Grow Rooms' ? 'active' : ''}`}
              onClick={() => setActiveTab('Grow Rooms')}
            >
              <Icons.GrowRooms />
              Grow Rooms
            </button>
            <button 
              className={`nav-item ${activeTab === 'Controls' ? 'active' : ''}`}
              onClick={() => setActiveTab('Controls')}
            >
              <Icons.Controls />
              Controls
            </button>
            <button 
              className={`nav-item ${activeTab === 'Reports' ? 'active' : ''}`}
              onClick={() => setActiveTab('Reports')}
            >
              <Icons.Reports />
              Reports
            </button>
            <button 
              className={`nav-item ${activeTab === 'Settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('Settings')}
            >
              <Icons.Settings />
              Settings
            </button>
            <button 
              className={`nav-item ${activeTab === 'Profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('Profile')}
            >
              <Icons.Profile />
              Profile
            </button>
          </nav>
        </div>

        <div className="sidebar-footer">
          <div className="system-status-card">
            <div className="status-header">
              <div className="status-dot"></div>
              <span>System Online</span>
            </div>
            <div className="status-detail">
              Last node sync: {syncTimeSecs}s ago<br />
              Encryption: AES-256
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN LAYOUT */}
      <main className="main-content">
        {/* HEADER BAR */}
        <header className="dashboard-header">
          <div className="search-container">
            <span className="search-icon"><Icons.Search /></span>
            <input 
              type="text" 
              className="search-input" 
              placeholder="Search facilities, sectors, logs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="header-actions">
            <button className="notification-btn" title="View notification feed">
              <Icons.Bell />
              {alerts.length > 0 && <span className="notification-badge"></span>}
            </button>

            <div className="user-profile" onClick={() => setActiveTab('Profile')} style={{ cursor: 'pointer' }}>
              <div className="user-info">
                <p className="user-name">{userProfile.name}</p>
                <p className="user-role">{userProfile.role}</p>
              </div>
              {userProfile.avatarUrl ? (
                <img 
                  src={userProfile.avatarUrl} 
                  alt={userProfile.name} 
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    border: `1.5px solid ${userProfile.avatarColor}`,
                    objectFit: 'cover'
                  }}
                />
              ) : (
                <div className="user-avatar" style={{ color: userProfile.avatarColor, borderColor: userProfile.avatarColor, backgroundColor: `${userProfile.avatarColor}1A` }}>
                  {userProfile.avatarInitials}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* RENDERING DYNAMIC VIEW BY TAB */}
        {activeTab === 'Dashboard' && (
          <>
            {/* FACILITY TITLE BLOCK */}
            <div className="facility-header">
              <div>
                <h2 className="facility-title">{roomData.name}</h2>
                <p className="facility-subtitle">Monitoring {roomData.specimens}</p>
              </div>

              <div className="facility-controls" style={{ position: 'relative' }}>
                <button className="btn btn-secondary" onClick={handleFilterClick}>
                  <span>▼ Filter</span>
                </button>
                {showFilterMenu && (
                  <div style={{
                    position: 'absolute',
                    top: '100%',
                    right: 0,
                    backgroundColor: '#0c1a24',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '8px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                    zIndex: 100,
                    width: '200px',
                    marginTop: '0.5rem',
                    overflow: 'hidden'
                  }}>
                    {Object.keys(growRoomsData).map(key => (
                      <button
                        key={key}
                        onClick={() => handleSelectRoom(key)}
                        style={{
                          display: 'block',
                          width: '100%',
                          padding: '0.75rem 1rem',
                          background: 'none',
                          border: 'none',
                          color: key === selectedRoomKey ? '#0cf3a8' : '#ffffff',
                          textAlign: 'left',
                          cursor: 'pointer',
                          fontWeight: key === selectedRoomKey ? '600' : '400',
                          backgroundColor: key === selectedRoomKey ? 'rgba(16,185,129,0.05)' : 'transparent',
                          transition: '0.2s'
                        }}
                        onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.03)'}
                        onMouseLeave={(e) => e.target.style.backgroundColor = key === selectedRoomKey ? 'rgba(16,185,129,0.05)' : 'transparent'}
                      >
                        {key}
                      </button>
                    ))}
                  </div>
                )}

                <button 
                  className={`btn btn-primary ${isLiveSync ? 'syncing' : ''}`}
                  onClick={() => setIsLiveSync(!isLiveSync)}
                >
                  <svg className={`sync-spinner ${isLiveSync ? 'active' : ''}`} style={{ display: isLiveSync ? 'inline-block' : 'none', width: '14px', height: '14px', marginRight: '4px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
                  </svg>
                  <span>{isLiveSync ? 'Live Sync' : '⊙ Live Sync'}</span>
                </button>
              </div>
            </div>

            {/* KPI METRIC CARDS GRID */}
            <div className="kpi-grid">
              {/* Temperature */}
              <div className="glass-card kpi-card kpi-temp">
                <div className="kpi-header">
                  <div className="kpi-label-block">
                    <span className="kpi-icon-wrapper"><Icons.Temp /></span>
                    <span className="kpi-label">Temperature</span>
                  </div>
                  <span className="kpi-badge">{roomData.tempTrend}</span>
                </div>
                <div className="kpi-value">{temp.toFixed(1)} <span style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>°C</span></div>
                <div className="kpi-sparkline">
                  <svg viewBox="0 0 120 36" width="100%" height="100%">
                    <defs>
                      <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d={`${generateSparklinePath(tempHistory, 120, 36)} L 120 36 L 0 36 Z`}
                      fill="url(#tempGrad)"
                    />
                    <path
                      d={generateSparklinePath(tempHistory, 120, 36)}
                      fill="none"
                      stroke="#0cf3a8"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Humidity */}
              <div className="glass-card kpi-card kpi-humidity">
                <div className="kpi-header">
                  <div className="kpi-label-block">
                    <span className="kpi-icon-wrapper"><Icons.Humidity /></span>
                    <span className="kpi-label">Humidity</span>
                  </div>
                  <span className="kpi-badge">{roomData.humidityTrend}</span>
                </div>
                <div className="kpi-value">{humidity} <span style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>%</span></div>
                <div className="kpi-sparkline">
                  <svg viewBox="0 0 120 36" width="100%" height="100%">
                    <defs>
                      <linearGradient id="humGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#f43f5e" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d={`${generateSparklinePath(humidityHistory, 120, 36)} L 120 36 L 0 36 Z`}
                      fill="url(#humGrad)"
                    />
                    <path
                      d={generateSparklinePath(humidityHistory, 120, 36)}
                      fill="none"
                      stroke="#f43f5e"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Soil pH */}
              <div className="glass-card kpi-card kpi-ph">
                <div className="kpi-header">
                  <div className="kpi-label-block">
                    <span className="kpi-icon-wrapper"><Icons.PH /></span>
                    <span className="kpi-label">Soil pH</span>
                  </div>
                  <span className="kpi-badge">{roomData.phTrend}</span>
                </div>
                <div className="kpi-value">{ph.toFixed(1)} <span style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>ph</span></div>
                <div className="kpi-sparkline">
                  <svg viewBox="0 0 120 36" width="100%" height="100%">
                    <defs>
                      <linearGradient id="phGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d={`${generateSparklinePath(phHistory, 120, 36)} L 120 36 L 0 36 Z`}
                      fill="url(#phGrad)"
                    />
                    <path
                      d={generateSparklinePath(phHistory, 120, 36)}
                      fill="none"
                      stroke="#06b6d4"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* MIDDLE LAYOUT GRID: ANALYTICS + ALERTS */}
            <div className="middle-grid">
              {/* Environmental Analytics double-bar chart */}
              <div className="glass-card chart-card">
                <div className="card-title-block">
                  <div>
                    <h3 className="card-title">24h Environmental Analytics</h3>
                    <p className="card-subtitle">Aggregated sensor deviation across all zones</p>
                  </div>
                  <div className="chart-legend">
                    <div className="legend-item">
                      <span className="legend-dot target"></span>
                      <span>Target</span>
                    </div>
                    <div className="legend-item">
                      <span className="legend-dot actual"></span>
                      <span>Actual</span>
                    </div>
                  </div>
                </div>

                <div className="bar-chart-container">
                  <svg className="bar-chart-svg" viewBox="0 0 600 160">
                    {/* Y-axis gridlines */}
                    <line x1="40" y1="20" x2="580" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                    <line x1="40" y1="60" x2="580" y2="60" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                    <line x1="40" y1="100" x2="580" y2="100" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                    <line x1="40" y1="140" x2="580" y2="140" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />

                    {/* Bars Mapping */}
                    {chartData.map((d, index) => {
                      const spacing = 45;
                      const xStart = 50 + index * spacing;
                      const chartHeight = 110;
                      
                      const actualHeight = (d.actual / 100) * chartHeight;
                      const targetHeight = (d.target / 100) * chartHeight;

                      const actualY = 140 - actualHeight;
                      const targetY = 140 - targetHeight;

                      return (
                        <g key={d.id}>
                          {/* Actual Bar (wider, transparent background bar) */}
                          <rect
                            className="chart-bar-actual"
                            x={xStart}
                            y={actualY}
                            width="16"
                            height={actualHeight}
                            rx="3"
                          />
                          {/* Target Bar (thin glowing neon bar inside) */}
                          <rect
                            className="chart-bar-target"
                            x={xStart + 3}
                            y={targetY}
                            width="10"
                            height={targetHeight}
                            rx="2"
                          />
                          {/* X-axis labels */}
                          {index % 3 === 0 || index === chartData.length - 1 ? (
                            <text
                              x={xStart + 8}
                              y="155"
                              fill="var(--text-secondary)"
                              fontSize="9"
                              fontWeight="600"
                              textAnchor="middle"
                            >
                              {d.label}
                            </text>
                          ) : null}
                          {/* Invisible hover panel showing exact values */}
                          <rect
                            className="chart-bar-hover-rect"
                            x={xStart - 4}
                            y="10"
                            width="24"
                            height="130"
                            title={`Target: ${d.target}% | Actual: ${d.actual}%`}
                            onClick={() => showToast('Sensor Analysis', `${d.label} status: Target ${d.target}%, Actual ${d.actual}%`)}
                          />
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* Alerts Feed */}
              <div className="glass-card alerts-card">
                <div className="alerts-header-block">
                  <h3 className="card-title">Alerts Feed</h3>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <span className="alerts-count-badge">
                      {alerts.filter(a => a.type === 'critical').length} CRITICAL
                    </span>
                    {alerts.length > 0 && (
                      <button 
                        onClick={clearAlerts}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--text-secondary)',
                          fontSize: '0.7rem',
                          cursor: 'pointer',
                          textDecoration: 'underline'
                        }}
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                <div className="alerts-list">
                  {filteredAlerts.length > 0 ? (
                    filteredAlerts.map(alert => (
                      <div key={alert.id} className={`alert-item ${alert.type}`}>
                        <div className="alert-meta">
                          <span className="alert-type-badge">{alert.badge}</span>
                          <span className="alert-time">{alert.time}</span>
                        </div>
                        <p className="alert-message">{alert.msg}</p>
                      </div>
                    ))
                  ) : (
                    <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                      No active alerts matching search parameters.
                    </div>
                  )}
                </div>

                <button className="view-all-link" onClick={() => showToast('Alerts History', 'Loading archived system alerts...')}>
                  View All Archive
                </button>
              </div>
            </div>

            {/* BOTTOM LAYOUT GRID: CROP HEALTH + AI PREDICTIONS */}
            <div className="bottom-grid">
              {/* Crop Health radial index */}
              <div className="glass-card crop-health-card">
                <div className="card-title-block">
                  <h3 className="card-title">Crop Health</h3>
                </div>

                <div className="radial-chart-container">
                  <svg className="radial-chart-svg" viewBox="0 0 140 140">
                    <circle className="radial-bg" cx="70" cy="70" r="60" />
                    <circle 
                      className="radial-progress" 
                      cx="70" 
                      cy="70" 
                      r="60"
                      style={{ strokeDashoffset: (377 - (377 * vitality) / 100).toFixed(1) }} 
                    />
                  </svg>
                  <div className="radial-label-content">
                    <div className="radial-percent">{Math.round(vitality)}%</div>
                    <div className="radial-subtext">Vitality Index</div>
                  </div>
                </div>

                <div className="crop-stats-row">
                  <div>
                    <div className="crop-stat-label">Leaf Quality</div>
                    <div className="crop-stat-value success">{roomData.leafQuality}</div>
                  </div>
                  <div>
                    <div className="crop-stat-label">Root Mass</div>
                    <div className="crop-stat-value highlight">{roomData.rootMass}</div>
                  </div>
                </div>
              </div>

              {/* AI Harvest Predictions */}
              <div className="glass-card predictions-card">
                <div>
                  <div className="card-title-block" style={{ marginBottom: '0.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ color: 'var(--color-green-bright)' }}><Icons.Predict /></span>
                      <h3 className="card-title">AI Harvest Predictions</h3>
                    </div>
                  </div>
                  <p className="prediction-intro">
                    Based on current metabolic rates and UV exposure, we've identified the optimal window for peak potency extraction.
                  </p>
                </div>

                <div className="prediction-panel">
                  <div className="pred-date-box">
                    <span className="pred-date-label">Est. Date</span>
                    <span className="pred-date-val">{roomData.estDate}</span>
                  </div>

                  <div className="pred-progress-box">
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span className="pred-progress-label">Peak Yield Window</span>
                      <span className="pred-progress-label" style={{ fontWeight: '700', color: 'var(--text-primary)' }}>{Math.round(maturation)}% Maturation</span>
                    </div>
                    <div className="pred-progress-bar-container">
                      <div className="pred-progress-bar-fill" style={{ width: `${maturation}%` }}></div>
                    </div>
                  </div>

                  <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
                    Schedule
                  </button>
                </div>

                <div className="pred-stats-grid">
                  <div className="pred-stat-item">
                    <span className="pred-stat-label">Projected ROI</span>
                    <div className="pred-stat-value highlight">
                      ${roomData.projectedRoi.toLocaleString()} 
                      <span className="pred-stat-val-small">{roomData.roiTrend}</span>
                    </div>
                  </div>
                  <div className="pred-stat-item">
                    <span className="pred-stat-label">Quality Grade</span>
                    <div className="pred-stat-value" style={{ color: '#0cf3a8', textShadow: '0 0 10px rgba(12,243,168,0.2)' }}>
                      {roomData.qualityGrade}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* OTHER VIEW PAGES MOCKED TO BE FUNCTIONAL */}
        {activeTab === 'Grow Rooms' && (
          <div className="placeholder-view">
            <span className="placeholder-icon"><Icons.GrowRooms /></span>
            <h2 className="placeholder-title">Facilities Grid</h2>
            <p className="placeholder-desc">
              Manage facility sectors, specimens types, and light schedules. Select a facility card to load it on the main telemetry board.
            </p>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1rem',
              width: '100%',
              marginTop: '1rem'
            }}>
              {Object.keys(growRoomsData).map(key => {
                const item = growRoomsData[key];
                return (
                  <div 
                    key={key} 
                    className="glass-card" 
                    onClick={() => handleSelectRoom(key)}
                    style={{
                      cursor: 'pointer',
                      borderWidth: key === selectedRoomKey ? '1.5px' : '1px',
                      borderColor: key === selectedRoomKey ? '#0cf3a8' : 'rgba(255,255,255,0.05)',
                      textAlign: 'left'
                    }}
                  >
                    <h4 style={{ color: key === selectedRoomKey ? '#0cf3a8' : '#ffffff', fontSize: '1rem', marginBottom: '0.25rem' }}>{key}</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>{item.specimens}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                      <span>Temp: {item.temp}°C</span>
                      <span>Vitality: {item.vitality}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'Controls' && (
          <div className="placeholder-view" style={{ height: 'auto', padding: '1rem 0' }}>
            <span className="placeholder-icon"><Icons.Controls /></span>
            <h2 className="placeholder-title">Environmental Setpoints</h2>
            <p className="placeholder-desc">
              Adjust automated climate systems targets for the active facility: <strong>{selectedRoomKey}</strong>.
            </p>
            
            <div className="controls-panel">
              <div className="control-item">
                <div className="control-label-row">
                  <span>Target Temperature</span>
                  <span className="control-val">{targetTemp.toFixed(1)}°C</span>
                </div>
                <input 
                  type="range" 
                  className="control-slider" 
                  min="15" 
                  max="35" 
                  step="0.5" 
                  value={targetTemp} 
                  onChange={(e) => {
                    setTargetTemp(parseFloat(e.target.value));
                    setTemp(parseFloat(e.target.value));
                    showToast('Temperature Target Set', `Target set to ${e.target.value}°C`);
                  }}
                />
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Automated fan speed adjusts to match setpoint.</span>
              </div>

              <div className="control-item">
                <div className="control-label-row">
                  <span>Target Humidity</span>
                  <span className="control-val">{targetHumidity}%</span>
                </div>
                <input 
                  type="range" 
                  className="control-slider" 
                  min="40" 
                  max="90" 
                  step="1" 
                  value={targetHumidity} 
                  onChange={(e) => {
                    setTargetHumidity(parseInt(e.target.value));
                    setHumidity(parseInt(e.target.value));
                    showToast('Humidity Target Set', `Target set to ${e.target.value}%`);
                  }}
                />
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Hydro-foggers throttle automated mist cycles.</span>
              </div>

              <div className="control-item">
                <div className="control-label-row">
                  <span>Target Soil pH</span>
                  <span className="control-val">{targetPh.toFixed(1)}pH</span>
                </div>
                <input 
                  type="range" 
                  className="control-slider" 
                  min="5.0" 
                  max="7.5" 
                  step="0.1" 
                  value={targetPh} 
                  onChange={(e) => {
                    setTargetPh(parseFloat(e.target.value));
                    setPh(parseFloat(e.target.value));
                    showToast('Soil pH Target Set', `Target set to ${e.target.value}pH`);
                  }}
                />
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Liquid nutrient dispensers dosing mix limits.</span>
              </div>

              <div className="control-item" style={{ justifyContent: 'center', alignItems: 'center', opacity: 0.85 }}>
                <h4 style={{ fontSize: '0.95rem', color: '#ffffff', marginBottom: '0.25rem' }}>Automated Regulations</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textAlign: 'center', marginBottom: '0.5rem' }}>
                  AI adjusts ventilation flow, UV cycles, and nutrient SAP infusions.
                </p>
                <div style={{
                  padding: '0.35rem 0.75rem',
                  borderRadius: '15px',
                  backgroundColor: 'rgba(16,185,129,0.1)',
                  color: '#0cf3a8',
                  fontSize: '0.75rem',
                  fontWeight: '600'
                }}>
                  PID Regulator: ACTIVE
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Reports' && (
          <div className="placeholder-view">
            <span className="placeholder-icon"><Icons.Reports /></span>
            <h2 className="placeholder-title">Yield Reports & CSV Downloads</h2>
            <p className="placeholder-desc">
              Generate harvest historical data, water-efficiency coefficients, and UV optimization indexes.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button className="btn btn-secondary" onClick={() => showToast('Exporting Excel', 'Creating historical spreadsheet...')}>
                Export XLS
              </button>
              <button className="btn btn-primary" onClick={() => showToast('Exporting PDF', 'Compiling PDF agronomy statement...')}>
                Export PDF Statement
              </button>
            </div>
          </div>
        )}

        {activeTab === 'Settings' && (
          <div className="placeholder-view">
            <span className="placeholder-icon"><Icons.Settings /></span>
            <h2 className="placeholder-title">System Settings</h2>
            <p className="placeholder-desc">
              Configure telemetry sampling rates, critical alert boundaries, and hardware interface gateways.
            </p>
            <button className="btn btn-secondary" onClick={() => showToast('System Saved', 'Configuration successfully synchronized.')}>
              Save Settings
            </button>
          </div>
        )}

        {activeTab === 'Profile' && (
          <Profile 
            user={userProfile} 
            onSave={setUserProfile} 
            showToast={showToast} 
          />
        )}
      </main>

      {/* DYNAMIC HARVEST SCHEDULING DIALOG */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h3 className="modal-title">Confirm Harvest Schedule</h3>
              <button className="modal-close-btn" onClick={() => setIsModalOpen(false)}>✕</button>
            </div>
            <div className="modal-body">
              <p>You are scheduling the automated extraction protocol for:</p>
              <p style={{ margin: '0.75rem 0', color: '#ffffff', fontSize: '1.05rem' }}>
                <strong>{selectedRoomKey} ({roomData.specimens.split('specimens of')[1].trim()})</strong>
              </p>
              <p>Estimated optimal maturation window: <strong>{roomData.estDate}</strong>.</p>
              <p style={{ marginTop: '0.75rem', fontSize: '0.85rem' }}>
                This will trigger automated crop cooling, root water-drainage sequence, and lock down temperature bounds to 16.0°C exactly 48h prior to harvest.
              </p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleScheduleSubmit}>Confirm Protocol</button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST SYSTEM */}
      {toast && (
        <div className="toast">
          <div className="toast-content">
            <h4 className="toast-title">{toast.title}</h4>
            <p className="toast-desc">{toast.desc}</p>
          </div>
          <button className="toast-close" onClick={() => setToast(null)}>✕</button>
        </div>
      )}
    </div>
  );
}
