import { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import { getSparklineChartConfig } from '../../hooks/useReportHistoryData';

export default function ClimateDeviationCard({ deviationAvg, onViewSensors }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    const ctx = canvasRef.current;
    if (!ctx) return;

    chartRef.current = new Chart(ctx, getSparklineChartConfig());

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, []);

  return (
    <article className="dashboard-card climate-deviation-card">
      <div className="card-header-row">
        <div className="card-title-group">
          <h2 className="card-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
            </svg>
            Climate Deviation
          </h2>
          <span className="card-subtitle">Sensors reading average</span>
        </div>
      </div>

      <div className="metric-display">
        <span className="metric-value" id="deviation-avg">{deviationAvg} °C Avg</span>
        <div className="metric-trend negative" id="deviation-trend">
          <svg viewBox="0 0 24 24">
            <line x1="12" y1="5" x2="12" y2="19" />
            <polyline points="19 12 12 19 5 12" />
          </svg>
          <span>12% reduction from last month</span>
        </div>
      </div>

      <div className="mini-chart-container">
        <canvas id="climateSparkline" ref={canvasRef}></canvas>
      </div>

      <button className="btn-card-action" id="btn-view-sensors" onClick={onViewSensors}>
        View Detail Sensors
      </button>
    </article>
  );
}
