export default function PageHeader({
  currentView,
  onViewChange,
  onOpenFilter,
  onOpenNewReport,
}) {
  return (
    <section className="page-header">
      <div className="page-title-group">
        <h1 className="page-title">Reports & History</h1>
        <p className="page-subtitle">Analyze crop performance and system efficiency over time.</p>
      </div>

      <div className="page-header-controls">
        <div className="btn-group">
          <button
            className={`btn-tab${currentView === 'weekly' ? ' active' : ''}`}
            id="btn-weekly"
            onClick={() => onViewChange('weekly')}
          >
            Weekly
          </button>
          <button
            className={`btn-tab${currentView === 'monthly' ? ' active' : ''}`}
            id="btn-monthly"
            onClick={() => onViewChange('monthly')}
          >
            Monthly
          </button>
          <button
            className={`btn-tab${currentView === 'yearly' ? ' active' : ''}`}
            id="btn-yearly"
            onClick={() => onViewChange('yearly')}
          >
            Yearly
          </button>
        </div>
        <button className="btn-outline" id="btn-filter-system" onClick={onOpenFilter}>
          <svg viewBox="0 0 24 24">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
          Filter System
        </button>
        <button className="btn-primary" id="btn-new-report" onClick={onOpenNewReport}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          New Report
        </button>
      </div>
    </section>
  );
}
