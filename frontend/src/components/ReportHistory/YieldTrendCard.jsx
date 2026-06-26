import { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import { getYieldChartConfig } from '../../hooks/useReportHistoryData';

export default function YieldTrendCard({ currentView }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    const ctx = canvasRef.current;
    if (!ctx) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    chartRef.current = new Chart(ctx, getYieldChartConfig(currentView));

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [currentView]);

  return (
    <article className="dashboard-card yield-analysis-card">
      <div className="card-header-row">
        <div className="card-title-group">
          <h2 className="card-title">Yield Trend Analysis</h2>
          <span className="card-subtitle">Total biomass production (kg) vs. Energy input</span>
        </div>
        <div className="card-legend">
          <div className="legend-item">
            <span className="legend-color yield"></span>
            <span>Yield</span>
          </div>
          <div className="legend-item">
            <span className="legend-color power"></span>
            <span>Power</span>
          </div>
        </div>
      </div>
      <div className="chart-watermark">
        <svg viewBox="0 0 24 24">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      </div>
      <div className="chart-container">
        <canvas id="yieldBarChart" ref={canvasRef}></canvas>
      </div>
    </article>
  );
}
