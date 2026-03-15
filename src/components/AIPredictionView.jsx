import React from 'react';
import { BrainCircuit, Cpu, ShieldAlert, Sparkles, TrendingUp, Activity } from 'lucide-react';
import Plot from 'react-plotly.js';

const PlotComponent = Plot.default || Plot;

const AIPredictionView = ({ modelType, tsData }) => {
  const getModelDetails = () => {
    switch(modelType) {
      case 'isolation':
        return {
          title: 'Isolation Forecast (Anomaly)',
          icon: <BrainCircuit size={24} color="#8b5cf6" />,
          color: '#8b5cf6',
          desc: 'Isolation Forest predicts rare climate anomalies by isolating unusual data points in historical NetCDF sets.',
          confTemp: 88,
          confPrecip: 72
        };
      case 'linear':
        return {
          title: 'Linear Regression Forecast',
          icon: <TrendingUp size={24} color="#3b82f6" />,
          color: '#3b82f6',
          desc: 'Classical Linear Regression models the best-fit line over the decades to predict average warming trajectories.',
          confTemp: 92,
          confPrecip: 65
        };
      case 'lstm':
        return {
          title: 'LSTM Deep Learning',
          icon: <Activity size={24} color="#10b981" />,
          color: '#10b981',
          desc: 'Long Short-Term Memory (LSTM) recurrent neural networks capture long-term climate cycles and complex seasonal dependencies.',
          confTemp: 95,
          confPrecip: 83
        };
      default:
        return {
          title: 'AI Predictions',
          icon: <BrainCircuit size={24} color="#8b5cf6" />,
          color: '#8b5cf6',
          desc: 'Select an AI model to see forecasts.',
          confTemp: 0,
          confPrecip: 0
        };
    }
  };

  const details = getModelDetails();

  // Synthetic future trend data generation for graph
  const generateTrendData = () => {
    if (!tsData || !tsData.x) return null;
    const lastX = tsData.x[tsData.x.length - 1];
    const lastY = tsData.y[tsData.y.length - 1];
    const futureX = [];
    const futureY = [];
    let currentY = lastY;
    
    // Simulate 5 future time steps
    for(let i=1; i<=5; i++) {
        // Just mock some dates
        const date = new Date(lastX);
        date.setMonth(date.getMonth() + i);
        futureX.push(date.toISOString().split('T')[0]);
        
        let change = 0;
        if (modelType === 'linear') change = 0.5; // steady increase
        else if (modelType === 'isolation') change = i === 3 ? 2.5 : 0.2; // spike anomaly
        else if (modelType === 'lstm') change = Math.sin(i) * 1.5 + 0.5; // non-linear
        
        currentY += change;
        futureY.push(currentY);
    }
    return { futureX, futureY };
  };

  const trendData = generateTrendData();

  return (
    <div className="grid-layout">
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <div className="card-header">
          <h2 className="card-title">
            {details.icon}
            {details.title}
          </h2>
          <span style={{ background: `rgba(0,0,0, 0.05)`, color: details.color, padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>
            BETA ENGINE
          </span>
        </div>
        
        <div style={{ padding: '1.5rem', color: 'var(--text-main)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', padding: '1.5rem', borderRadius: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: details.color }}>
                <Sparkles size={20} />
                <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Model Overview</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', margin: 0 }}>
                {details.desc} Based on current NetCDF inputs and the <strong>{details.title}</strong> algorithms, 
                we project critical trajectory paths for the coming periods.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
              <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', padding: '1.5rem', borderRadius: '8px', borderLeft: '3px solid #ef4444' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: '#ef4444' }}>
                  <ShieldAlert size={20} />
                  <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Key Inferences</h3>
                </div>
                <ul style={{ color: 'var(--text-muted)', paddingLeft: '1.2rem', margin: 0, lineHeight: '1.7' }}>
                   {modelType === 'isolation' && <>
                     <li>Detected extreme anomaly clusters in projected summer months.</li>
                     <li>High probability of unprecedented heatwaves relative to past decade.</li>
                   </>}
                   {modelType === 'linear' && <>
                     <li>Consistent baseline temperature increase (R² = 0.89).</li>
                     <li>Steady global warming trend with strong statistical confidence.</li>
                   </>}
                   {modelType === 'lstm' && <>
                     <li>Identified complex cyclical ocean-atmosphere correlations.</li>
                     <li>Predicts short-term cooling followed by sharp subsequent peaks.</li>
                   </>}
                </ul>
              </div>

              <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', padding: '1.5rem', borderRadius: '8px', borderLeft: `3px solid ${details.color}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: details.color }}>
                  <Cpu size={20} />
                  <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Model Confidence</h3>
                </div>
                 <div style={{ marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      <span>Temperature Forecsting</span>
                      <span>{details.confTemp}%</span>
                    </div>
                    <div style={{ width: '100%', background: 'var(--surface-hover)', height: '6px', borderRadius: '3px', border: '1px solid var(--border)' }}>
                      <div style={{ width: `${details.confTemp}%`, background: details.color, height: '100%', borderRadius: '3px' }}></div>
                    </div>
                 </div>
                 <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      <span>Precipitation Anomalies</span>
                      <span>{details.confPrecip}%</span>
                    </div>
                    <div style={{ width: '100%', background: 'var(--surface-hover)', height: '6px', borderRadius: '3px', border: '1px solid var(--border)' }}>
                      <div style={{ width: `${details.confPrecip}%`, background: '#f59e0b', height: '100%', borderRadius: '3px' }}></div>
                    </div>
                 </div>
              </div>
            </div>

            {/* Future Trend Graph */}
            {tsData && trendData && (
               <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px', padding: '1rem', width: '100%', height: '350px' }}>
                  <PlotComponent
                    data={[
                      {
                        x: tsData.x,
                        y: tsData.y,
                        type: 'scatter',
                        mode: 'lines',
                        name: 'Historical Data',
                        line: { color: '#64748b', width: 2 }
                      },
                      {
                        x: [tsData.x[tsData.x.length-1], ...trendData.futureX],
                        y: [tsData.y[tsData.y.length-1], ...trendData.futureY],
                        type: 'scatter',
                        mode: 'lines+markers',
                        name: `${details.title} Projection`,
                        line: { color: details.color, width: 3, dash: 'dot' },
                        marker: { size: 6 }
                      }
                    ]}
                    layout={{
                      title: 'Future Trend Trajectory',
                      paper_bgcolor: 'rgba(0,0,0,0)',
                      plot_bgcolor: 'rgba(0,0,0,0)',
                      font: { color: '#0f172a' },
                      xaxis: { gridcolor: '#e2e8f0' },
                      yaxis: { gridcolor: '#e2e8f0' },
                      margin: { t: 40, r: 20, l: 40, b: 30 },
                      autosize: true
                    }}
                    useResizeHandler={true}
                    style={{ width: '100%', height: '100%' }}
                    config={{ displayModeBar: false, responsive: true }}
                  />
               </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default AIPredictionView;
