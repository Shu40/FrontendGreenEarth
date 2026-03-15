import React, { useState, useEffect } from 'react';
import Plot from 'react-plotly.js';
import { 
  TrendingUp, 
  AlertTriangle, 
  ShieldCheck, 
  Info, 
  ArrowRight,
  Zap,
  Droplets,
  Thermometer,
  Calendar
} from 'lucide-react';

const PlotComponent = Plot.default || Plot;

const ClimateReportView = ({ startYear, endYear }) => {
  const [data, setData] = useState({
    years: [],
    temps: [],
    predictions: [],
    events: []
  });

  const currentYear = new Date().getFullYear();

  useEffect(() => {
    // Simulate generation of complex analysis data
    const years = [];
    const temps = [];
    const predictions = [];
    const events = [];

    for (let y = startYear; y <= endYear; y++) {
      years.push(y);
      // Mock historical/observed data with noise
      const baseTemp = 14.2 + (y - 1980) * 0.025;
      const noise = (Math.random() - 0.5) * 0.4;
      
      if (y <= currentYear) {
        temps.push(baseTemp + noise);
        predictions.push(null);
      } else {
        // Future predictions (usually smoother but with higher trend)
        temps.push(null);
        predictions.push(baseTemp + (y - currentYear) * 0.02 + noise * 0.5);
      }

      // Random "Critical Events" based on thresholds
      if (y > currentYear && Math.random() > 0.9) {
        events.push({
          year: y,
          title: y % 2 === 0 ? "Potential Heatwave Peak" : "Major Ocean Current Shift",
          severity: Math.random() > 0.5 ? "High" : "Critical"
        });
      }
    }

    setData({ years, temps, predictions, events });
  }, [startYear, endYear]);

  return (
    <div className="grid-layout">
      {/* Summary Header */}
      <div className="card" style={{ gridColumn: '1 / -1', background: 'linear-gradient(135deg, #1e293b, #0f172a)', border: 'none' }}>
        <div className="card-content" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#fff' }}>
          <div>
            <h1 style={{ fontSize: '2rem', margin: 0, display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Zap color="#8b5cf6" size={32} />
              AI Temporal Climate Report
            </h1>
            <p style={{ opacity: 0.7, margin: '0.5rem 0' }}>Comprehensive Analysis: {startYear} — {endYear}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.8rem', background: 'rgba(139, 92, 246, 0.2)', color: '#a78bfa', padding: '0.5rem 1rem', borderRadius: '30px', border: '1px solid rgba(139, 92, 246, 0.3)' }}>
              SYSTEM STATUS: AI GEN COMPLETED
            </span>
          </div>
        </div>
      </div>

      {/* Main Analysis Graph */}
      <div className="card" style={{ gridColumn: '1 / span 8' }}>
        <div className="card-header">
          <h2 className="card-title">
            <TrendingUp size={20} color="#3b82f6" />
            Global Temperature Projection Matrix
          </h2>
        </div>
        <div className="card-content">
          <div style={{ height: '400px' }}>
            <PlotComponent
              data={[
                {
                  x: data.years,
                  y: data.temps,
                  type: 'scatter',
                  name: 'Observed Data',
                  line: { color: '#3b82f6', width: 3 }
                },
                {
                  x: data.years,
                  y: data.predictions,
                  type: 'scatter',
                  name: 'AI Future Prediction',
                  line: { color: '#ef4444', width: 3, dash: 'dot' },
                  fill: 'tozeroy',
                  fillcolor: 'rgba(239, 68, 68, 0.05)'
                }
              ]}
              layout={{
                autosize: true,
                margin: { l: 40, r: 20, t: 20, b: 40 },
                paper_bgcolor: 'rgba(0,0,0,0)',
                plot_bgcolor: 'rgba(0,0,0,0)',
                xaxis: { gridcolor: '#f1f5f9', zeroline: false },
                yaxis: { gridcolor: '#f1f5f9', zeroline: false },
                legend: { orientation: 'h', y: 1.1 }
              }}
              useResizeHandler={true}
              style={{ width: '100%', height: '100%' }}
              config={{ displayModeBar: false }}
            />
          </div>
        </div>
      </div>

      {/* Predictive Stats Corner */}
      <div className="card" style={{ gridColumn: 'span 4' }}>
        <div className="card-header">
          <h2 className="card-title">
            <ShieldCheck size={20} color="#10b981" />
            Risk Index
          </h2>
        </div>
        <div className="card-content" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <p style={{ margin: 0, color: '#64748b', fontSize: '0.8rem' }}>Confidence Level</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
              <div style={{ flex: 1, height: '8px', background: '#e2e8f0', borderRadius: '10px', overflow: 'hidden' }}>
                <div style={{ width: '84%', height: '100%', background: '#10b981' }}></div>
              </div>
              <span style={{ fontWeight: 'bold' }}>84%</span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={{ border: '1px solid #fed7aa', background: '#fff7ed', padding: '1rem', borderRadius: '12px' }}>
              <Thermometer size={16} color="#f97316" />
              <p style={{ margin: '0.5rem 0 0', fontWeight: 'bold', fontSize: '1.2rem' }}>+2.4°C</p>
              <p style={{ margin: 0, fontSize: '0.7rem', color: '#9a3412' }}>Max Variance</p>
            </div>
            <div style={{ border: '1px solid #bae6fd', background: '#f0f9ff', padding: '1rem', borderRadius: '12px' }}>
              <Droplets size={16} color="#0ea5e9" />
              <p style={{ margin: '0.5rem 0 0', fontWeight: 'bold', fontSize: '1.2rem' }}>14%</p>
              <p style={{ margin: 0, fontSize: '0.7rem', color: '#0369a1' }}>Humidity Drift</p>
            </div>
          </div>

          <div style={{ marginTop: '1rem' }}>
            <p style={{ fontSize: '0.9rem', color: '#64748b', borderLeft: '3px solid #64748b', paddingLeft: '1rem' }}>
              "The predictive model indicates a compounding escalation after {currentYear + 10} if emission trajectories remain constant."
            </p>
          </div>
        </div>
      </div>

      {/* Future Anomaly Timeline */}
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <div className="card-header">
          <h2 className="card-title">
            <Calendar size={20} color="#8b5cf6" />
            AI Identified Critical Future Thresholds
          </h2>
        </div>
        <div className="card-content">
          <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '1rem' }}>
            {data.events.length > 0 ? data.events.map((ev, i) => (
              <div key={i} style={{ 
                minWidth: '280px', 
                background: ev.severity === 'Critical' ? 'rgba(239, 68, 68, 0.05)' : 'rgba(245, 158, 11, 0.05)',
                border: `1px solid ${ev.severity === 'Critical' ? '#fee2e2' : '#fef3c7'}`,
                borderLeft: `5px solid ${ev.severity === 'Critical' ? '#ef4444' : '#f59e0b'}`,
                padding: '1.25rem',
                borderRadius: '12px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontWeight: '800', fontSize: '1.2rem', color: 'var(--text-main)' }}>{ev.year}</span>
                  <span style={{ 
                    fontSize: '0.7rem', 
                    padding: '2px 8px', 
                    borderRadius: '4px', 
                    background: ev.severity === 'Critical' ? '#ef4444' : '#f59e0b',
                    color: '#fff',
                    fontWeight: 'bold'
                  }}>
                    {ev.severity.toUpperCase()}
                  </span>
                </div>
                <h4 style={{ margin: '0.5rem 0', color: 'var(--text-main)' }}>{ev.title}</h4>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                  Model suggests 70% probability of environmental feedback loops activating during this phase.
                </p>
              </div>
            )) : (
              <div style={{ textAlign: 'center', width: '100%', padding: '2rem', color: 'var(--text-muted)' }}>
                No immediate critical anomalies predicted for this specific window.
              </div>
            )}
          </div>
        </div>
      </div>

      <div style={{ gridColumn: '1 / -1', textAlign: 'center', marginTop: '1rem' }}>
         <button className="button" style={{ background: '#64748b' }}>
            <Info size={16} /> Export Detailed PDF Report
         </button>
      </div>
    </div>
  );
};

export default ClimateReportView;
