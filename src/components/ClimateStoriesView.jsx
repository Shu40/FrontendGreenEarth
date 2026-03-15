import React from 'react';
import { BookOpen, AlertTriangle, Wind, ThermometerSun, Droplets } from 'lucide-react';

const ClimateStoriesView = ({ customReports = [], onStartYearChange, onEndYearChange, onGenerateReport }) => {
  const staticStories = [
    {
      id: 1,
      title: "2023: The Hottest Year on Record",
      category: "Global Warming",
      start: 2020, end: 2025,
      icon: ThermometerSun,
      color: "#ef4444",
      date: "Jan 2024 (Reported)",
      content: "The Earth's global average temperature in 2023 was the highest since record-keeping began in 1850. The global average was 1.45 ± 0.12 °C above pre-industrial levels, driven by human-caused climate change and a strong El Niño event.",
      stat: "+1.45°C",
      statLabel: "Above Pre-Industrial"
    },
    {
      id: 2,
      title: "Arctic Sea Ice Decline Continues",
      category: "Cryosphere",
      start: 2010, end: 2030,
      icon: Droplets,
      color: "#3b82f6",
      date: "September 2023",
      content: "Arctic sea ice reached its annual minimum on Sept. 19, 2023, making it the sixth-lowest year in the satellite record. Since 1979, summer Arctic sea ice has been shrinking by 12.2% per decade.",
      stat: "-12.2%",
      statLabel: "Decline per decade"
    },
    {
      id: 3,
      title: "Extreme Wildfire Seasons",
      category: "Disasters",
      start: 2020, end: 2040,
      icon: AlertTriangle,
      color: "#f59e0b",
      date: "Summer 2023",
      content: "Canada experienced its most destructive wildfire season ever recorded, burning over 18.5 million hectares. Smoke from these fires massively affected air quality across North America, highlighting the global reach of regional climate impacts.",
      stat: "18.5M",
      statLabel: "Hectares burned"
    },
    {
      id: 4,
      title: "Ocean Heat Content Hits Record High",
      category: "Oceans",
      start: 2015, end: 2035,
      icon: Wind,
      color: "#10b981",
      date: "2023 Annual Review",
      content: "Global ocean heat content, a primary indicator of climate change because oceans absorb 90% of excess heat, hit a new record high in 2023. This accelerates sea-level rise and fuels stronger hurricanes.",
      stat: "15 ZJ",
      statLabel: "Increase in 2023"
    }
  ];

  const stories = [...customReports, ...staticStories];

  const handleStoryClick = (story) => {
    if (story.start && story.end) {
      onStartYearChange(story.start);
      onEndYearChange(story.end);
      onGenerateReport(story.start, story.end);
    }
  };

  return (
    <div className="grid-layout">
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <div className="card-header">
          <h2 className="card-title">
            <BookOpen size={24} color="#8b5cf6" />
            Global Climate Narrative & Real-Time Events
          </h2>
        </div>
        
        <div style={{ padding: '1rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
          {stories.map(story => {
            const Icon = story.icon;
            return (
              <div 
                key={story.id} 
                onClick={() => handleStoryClick(story)}
                style={{ 
                  background: 'var(--surface)', 
                  border: '1px solid var(--border)', 
                  borderRadius: '12px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  cursor: 'pointer',
                  transition: 'transform 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: story.color, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>
                      {story.category}
                    </span>
                    <h3 style={{ margin: '0.5rem 0', color: 'var(--text-main)', fontSize: '1.2rem' }}>{story.title}</h3>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{story.date}</span>
                  </div>
                  <div style={{ background: `${story.color}20`, padding: '0.75rem', borderRadius: '50%' }}>
                    <Icon size={24} color={story.color} />
                  </div>
                </div>
                
                <div style={{ padding: '1.5rem', color: 'var(--text-muted)', lineHeight: '1.6', flex: 1 }}>
                  <p style={{ margin: 0 }}>{story.content}</p>
                </div>
                
                <div style={{ padding: '1rem 1.5rem', background: 'var(--surface-hover)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: story.color }}>{story.stat}</span>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{story.statLabel}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ClimateStoriesView;
