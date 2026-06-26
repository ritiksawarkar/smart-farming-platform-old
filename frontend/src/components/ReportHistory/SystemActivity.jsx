export default function SystemActivity({ events, onDownloadAudit }) {
  return (
    <article className="dashboard-card activity-card">
      <div className="card-header-row">
        <div className="card-title-group">
          <h2 className="card-title">System Activity</h2>
          <span className="card-subtitle">Real-time smart farming event logging</span>
        </div>
      </div>

      <div className="timeline" id="system-timeline">
        {events.map((event) => (
          <div key={event.id} className="timeline-item">
            <span className={`timeline-node ${event.node}`}></span>
            <div className="timeline-content">
              <div className="timeline-header-line">
                <span className="timeline-title">{event.title}</span>
                {event.badge && (
                  <span className={`timeline-badge ${event.badge}`}>
                    {event.badge === 'automated' ? 'Automated' : 'Manual Action'}
                  </span>
                )}
              </div>
              <div className="timeline-meta">
                <span>{event.meta}</span>
                <span className="timeline-time">{event.time}</span>
              </div>
              <p className="timeline-desc">{event.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <button className="btn-card-action" id="btn-download-audit" onClick={onDownloadAudit}>
        Download Audit Log
      </button>
    </article>
  );
}
