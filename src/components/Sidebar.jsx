import React from 'react';
import { 
  Globe2, 
  LayoutDashboard, 
  Thermometer, 
  CalendarRange, 
  Map, 
  BarChart3, 
  TrendingUp, 
  BrainCircuit,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Globe,
  ShieldAlert,
  Activity,
  MapPin,
  Trophy,
  FileText
} from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, hasDropdown, active, rightIcon: RightIcon, onClick }) => (
  <div className={`sidebar-item ${active ? 'active' : ''}`} onClick={onClick}>
    <div className="sidebar-item-content">
      <Icon size={18} className={`sidebar-icon ${active ? 'active-icon' : ''}`} />
      <span>{label}</span>
      {RightIcon ? <RightIcon size={14} className="sidebar-right-icon" /> : (hasDropdown && <ChevronDown size={14} className="sidebar-chevron" />)}
    </div>
  </div>
);

const SidebarMenuItem = ({ icon: Icon, label, value, options, onChange }) => (
  <div className="sidebar-menu-item" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
    <div className="sidebar-menu-content" style={{ width: '100%', display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <Icon size={18} className="sidebar-icon" />
        <span>{label}</span>
      </div>
      <ChevronDown size={14} className="sidebar-chevron" />
    </div>
    {options ? (
      <select 
        value={value} 
        onChange={(e) => onChange(e.target.value)}
        className="sidebar-select"
      >
        {options.map((opt, i) => (
          <option key={opt.value || i} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    ) : null}
  </div>
);

const Sidebar = ({ 
  metadata,
  timeIndex, onTimeIndexChange, 
  region, onRegionChange, 
  variable, onVariableChange,
  subRegion, onSubRegionChange,
  city, onCityChange,
  startYear, onStartYearChange,
  endYear, onEndYearChange,
  onAnalyze, currentView, onViewChange, localTemp, onGenerateReport 
}) => {
  // Generate daily date options from backend metadata
  const dateOptions = [];
  if (metadata && metadata.time_values) {
    metadata.time_values.forEach((timeStr, i) => {
      const d = new Date(timeStr);
      let label = d.toLocaleDateString('default', { day: 'numeric', month: 'short', year: 'numeric' });
      if (label === 'Invalid Date') label = `Time Index ${i}`;
      dateOptions.push({ value: i, label });
    });
  } else {
    // Fallback if metadata not loaded yet
    dateOptions.push({ value: 0, label: 'Loading Dates...' });
  }

  const yearOptions = [];
  for(let y=1980; y<=2100; y++) {
    yearOptions.push({ value: y, label: String(y) });
  }

  // India States and Cities Mock Data
  const indiaStates = [
    { value: '', label: '-- Select State --' },
    { value: 'maharashtra', label: 'Maharashtra' },
    { value: 'delhi', label: 'Delhi' },
    { value: 'karnataka', label: 'Karnataka' }
  ];

  const indiaCities = {
    maharashtra: [
      { value: '', label: '-- Select City --' },
      { value: 'mumbai', label: 'Mumbai' },
      { value: 'pune', label: 'Pune' }
    ],
    delhi: [
      { value: '', label: '-- Select City --' },
      { value: 'new_delhi', label: 'New Delhi' }
    ],
    karnataka: [
      { value: '', label: '-- Select City --' },
      { value: 'bengaluru', label: 'Bengaluru' },
      { value: 'mysuru', label: 'Mysuru' }
    ]
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <Globe2 size={36} color="var(--primary)" />
        <div className="sidebar-brand">
          <h2>GREEN EARTH</h2>
          <p>Climate Intelligence Dashboard</p>
        </div>
      </div>
      
      <div className="sidebar-nav">
        <SidebarItem icon={Activity} label="Live Dashboard" active={currentView === 'live'} onClick={() => onViewChange('live')} />
        <SidebarItem icon={Trophy} label="State Leaderboard" active={currentView === 'leaderboard'} onClick={() => onViewChange('leaderboard')} />
        <SidebarItem icon={LayoutDashboard} label="NC Data Dashboard" active={currentView === 'dashboard'} onClick={() => onViewChange('dashboard')} />
        
        <div className="sidebar-section mt-4">
          <SidebarMenuItem 
            icon={Thermometer} 
            label="Variable" 
            value={variable}
            options={[
              {value: 'temperature', label: 'Temperature (°C)'},
              {value: 'precipitation', label: 'Precipitation'}
            ]}
            onChange={onVariableChange}
          />
          <SidebarMenuItem 
            icon={CalendarRange} 
            label="Date / Time" 
            value={timeIndex}
            options={dateOptions}
            onChange={(val) => onTimeIndexChange(Number(val))}
          />
          <SidebarMenuItem 
            icon={Map} 
            label="Region" 
            value={region}
            options={[
              {value: 'global', label: 'Global'},
              {value: 'india', label: 'India'},
              {value: 'america', label: 'America'},
              {value: 'europe', label: 'Europe'}
            ]}
            onChange={onRegionChange}
          />

          {region === 'india' && (
            <>
              <SidebarMenuItem 
                icon={Map} 
                label="State" 
                value={subRegion}
                options={indiaStates}
                onChange={onSubRegionChange}
              />
              {subRegion && indiaCities[subRegion] && (
                 <SidebarMenuItem 
                   icon={MapPin} 
                   label="City" 
                   value={city}
                   options={indiaCities[subRegion]}
                   onChange={onCityChange}
                 />
              )}
            </>
          )}
        </div>

        <button className="analyze-button" onClick={onAnalyze}>
          <Map size={18} />
          <span>Show Global Map</span>
        </button>

        <div className="sidebar-section mt-4 pt-4 border-t" style={{ background: 'rgba(139, 92, 246, 0.05)', borderRadius: '12px', padding: '1rem' }}>
          <div className="sidebar-section-title" style={{ color: '#8b5cf6', marginBottom: '1rem' }}>
            <TrendingUp size={16} />
            <span>Climate Analysis</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1rem' }}>
             <SidebarMenuItem 
               icon={CalendarRange} 
               label="From" 
               value={startYear}
               options={yearOptions}
               onChange={onStartYearChange}
             />
             <SidebarMenuItem 
               icon={CalendarRange} 
               label="To" 
               value={endYear}
               options={yearOptions}
               onChange={onEndYearChange}
             />
          </div>
          <button 
            className="analyze-button" 
            style={{ 
              background: 'linear-gradient(135deg, #8b5cf6, #d946ef)', 
              boxShadow: '0 4px 15px rgba(139, 92, 246, 0.3)',
              marginTop: 0
            }} 
            onClick={() => onGenerateReport(startYear, endYear)}
          >
            <BrainCircuit size={18} />
            Generate Report
          </button>
        </div>

        <div className="sidebar-section mt-4 pt-4 border-t">
          <div className="sidebar-section-title">
            <span>Future Trend (AI Models)</span>
            <ChevronDown size={14} />
          </div>
          <SidebarItem icon={BrainCircuit} label="Isolation Forecast" active={currentView === 'ai_isolation'} onClick={() => onViewChange('ai_isolation')} />
          <SidebarItem icon={TrendingUp} label="Linear Regression" active={currentView === 'ai_linear'} onClick={() => onViewChange('ai_linear')} />
          <SidebarItem icon={Activity} label="LSTM Deep Learning" active={currentView === 'ai_lstm'} onClick={() => onViewChange('ai_lstm')} />
        </div>

        <div className="sidebar-section mt-4 pt-4 border-t">
          <div className="sidebar-section-title">
            <span>More Tools</span>
            <ChevronDown size={14} />
          </div>
          <SidebarItem icon={CalendarRange} label="Climate Periods" active={currentView === 'periods'} onClick={() => onViewChange('periods')} />
        </div>

        <div className="sidebar-section mt-4 pt-4 border-t">
          <SidebarItem icon={FileText} label="Detailed Report" active={currentView === 'climate_report'} onClick={() => onViewChange('climate_report')} />
          <SidebarItem icon={BookOpen} label="Climate Stories" active={currentView === 'stories'} onClick={() => onViewChange('stories')} />
          <SidebarItem icon={Globe} label="Global View" active={currentView === 'globalmap'} onClick={() => onViewChange('globalmap')} />
        </div>

        {/* AI Safety Alarm Widget */}
        <div style={{ marginTop: 'auto', paddingTop: '1rem' }}>
          <div style={{
            background: localTemp > 35 ? 'rgba(239, 68, 68, 0.05)' : localTemp < 5 ? 'rgba(59, 130, 246, 0.05)' : 'rgba(16, 185, 129, 0.05)',
            border: `1px solid ${localTemp > 35 ? '#ef4444' : localTemp < 5 ? '#3b82f6' : '#10b981'}`,
            borderRadius: '12px',
            padding: '1rem',
            animation: localTemp > 35 || localTemp < 5 ? 'pulse 2s infinite' : 'none'
          }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
               <ShieldAlert size={18} color={localTemp > 35 ? '#ef4444' : localTemp < 5 ? '#3b82f6' : '#10b981'} />
               <h4 style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main)' }}>AI Safety Alarm</h4>
             </div>
             <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
               {localTemp === undefined ? 'Fetching local temperature...' :
                localTemp > 35 ? '⚠️ Extreme Heat Warning! Stay hydrated. Avoid outdoor activities.' :
                localTemp < 5 ? '❄️ Freeze Alert! High risk of frostbite. Keep warm.' :
                '✅ Conditions are currently safe in your area.'}
             </p>
          </div>
        </div>

      </div>
    </aside>
  );
};

export default Sidebar;
