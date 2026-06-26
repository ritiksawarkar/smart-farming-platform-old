export default function AIRecommendations({
  recommendationText,
  strategyApplied,
  onApplyStrategy,
  onDeepInsights,
}) {
  return (
    <article className="dashboard-card ai-recommendation-card">
      <h2 className="ai-title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" />
        </svg>
        Optimize Harvest Predictions
      </h2>
      <p className="ai-description" id="ai-recommendation-text" dangerouslySetInnerHTML={{ __html: recommendationText }} />
      <div className="ai-btn-group">
        <button
          className="btn-primary"
          id="btn-apply-strategy"
          onClick={onApplyStrategy}
          disabled={strategyApplied}
          style={strategyApplied ? { opacity: 0.5, cursor: 'not-allowed' } : undefined}
        >
          Apply Strategy
        </button>
        <button
          className="btn-outline"
          id="btn-deep-insights"
          style={{ color: 'var(--accent-green)', borderColor: 'rgba(82, 255, 123, 0.4)' }}
          onClick={onDeepInsights}
        >
          Deep Insights
        </button>
      </div>
    </article>
  );
}
