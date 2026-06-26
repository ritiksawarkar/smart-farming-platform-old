function ReportIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  );
}

function formatDate(dateStr) {
  const dateOptions = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateStr + 'T12:00:00').toLocaleDateString('en-US', dateOptions);
}

export default function ReportsTable({ reports, onView, onDownload, onEdit, onViewAll }) {
  return (
    <article className="dashboard-card reports-card">
      <div className="card-header-row">
        <div className="card-title-group">
          <h2 className="card-title">Generated Reports</h2>
          <span className="card-subtitle">Overview of agricultural metrics and audits</span>
        </div>
        <span className="badge-count" id="report-total-count">{reports.length} Total</span>
      </div>

      <div className="table-wrapper">
        <table className="reports-table" id="reports-table">
          <thead>
            <tr>
              <th>Report Name</th>
              <th>Date</th>
              <th>Type</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody id="reports-table-body">
            {reports.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', color: 'var(--muted-text)', padding: '32px 16px' }}>
                  No reports found matching current filters.
                </td>
              </tr>
            ) : (
              reports.map((report) => (
                <tr key={report.id} data-type={report.type} data-name={report.name}>
                  <td>
                    <div className="report-name-cell">
                      <div className="report-icon">
                        <ReportIcon />
                      </div>
                      <span>{report.name}</span>
                    </div>
                  </td>
                  <td>
                    <div className="report-date">
                      {formatDate(report.date)}
                      <span>{report.time}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge ${report.type}`}>{report.type}</span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        className="action-icon-btn action-view"
                        title="View Report"
                        aria-label="View Report"
                        data-id={report.id}
                        onClick={() => onView(report)}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      </button>
                      <button
                        className="action-icon-btn action-download"
                        title="Download Report"
                        aria-label="Download Report"
                        data-id={report.id}
                        onClick={() => onDownload(report)}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="7 10 12 15 17 10" />
                          <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                      </button>
                      <button
                        className="action-icon-btn action-edit"
                        title="Edit Report"
                        aria-label="Edit Report"
                        data-id={report.id}
                        onClick={() => onEdit(report)}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                          <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <a
        href="#"
        className="card-footer-link"
        id="view-all-reports-link"
        onClick={(e) => {
          e.preventDefault();
          onViewAll();
        }}
      >
        View All Historical Reports
      </a>
    </article>
  );
}
