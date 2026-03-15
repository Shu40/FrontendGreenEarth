import React, { useState, useEffect } from 'react';
import axios from 'axios';
import GlobalHeatmap from './components/GlobalHeatmap';
import TimeSeriesPlot from './components/TimeSeriesPlot';
import Sidebar from './components/Sidebar';
import AnomaliesView from './components/AnomaliesView';
import ForecastView from './components/ForecastView';
import AIPredictionView from './components/AIPredictionView';
import ClimatePeriodView from './components/ClimatePeriodView';
import GlobalMapView from './components/GlobalMapView';
import ClimateStoriesView from './components/ClimateStoriesView';
import ClimateReportView from './components/ClimateReportView';
import LiveDashboard from './components/LiveDashboard';
import StateLeaderboard from './components/StateLeaderboard';
import { Globe, RefreshCw, BarChart2, Activity, FileText } from 'lucide-react';
import config from './config';
import './index.css';

const API_BASE_URL = config.API_BASE_URL;

function App() {
  const [heatmapData, setHeatmapData] = useState(null);
  const [heatmapLoading, setHeatmapLoading] = useState(true);
  const [heatmapError, setHeatmapError] = useState(null);
  const [heatmapTimeIndex, setHeatmapTimeIndex] = useState(0);
  const [region, setRegion] = useState('global');
  const [variable, setVariable] = useState('temperature');
  const [subRegion, setSubRegion] = useState(''); // e.g., State in India
  const [city, setCity] = useState('');           // e.g., City in India
  
  const [currentView, setCurrentView] = useState('live'); // Default to live dashboard
  const [currentLocation, setCurrentLocation] = useState(null); // Used by LiveDashboard and AI Alarm
  const [customLocation, setCustomLocation] = useState(null);
  const [localTemp, setLocalTemp] = useState(undefined);

  const [tsData, setTsData] = useState(null);
  const [tsLoading, setTsLoading] = useState(true);
  const [tsError, setTsError] = useState(null);
  
  const [metadata, setMetadata] = useState(null);
  const [reports, setReports] = useState([]);

  const generateReport = (start, end) => {
    const newReport = {
      id: Date.now(),
      title: `Analysis Report: ${start} - ${end}`,
      category: "AI Analysis",
      icon: Activity,
      color: "#8b5cf6",
      date: new Date().toLocaleDateString(),
      content: `A comprehensive AI-driven analysis for the period ${start} to ${end}. Global temperature data suggests a significant trend of ${end > start ? 'warming' : 'shift'}. This period saw major climatic shifts with an average variance of 1.2°C compared to pre-industrial baselines. Predicted outcomes for continuing this trend include increased extreme weather events and rising sea levels.`,
      stat: `${((end - start) * 0.03).toFixed(1)}°C`,
      statLabel: "Projected Rise"
    };
    setReports(prev => [newReport, ...prev]);
    setCurrentView('climate_report');
  };

  const [startYear, setStartYear] = useState(2000);
  const [endYear, setEndYear] = useState(2055);

  const fetchHeatmapData = async (index, currentRegion, currentVar) => {
    setHeatmapLoading(true);
    setHeatmapError(null);
    try {
      const response = await axios.get(`${API_BASE_URL}/heatmap`, {
        params: { time_index: index, region: currentRegion, variable: currentVar }
      });
      setHeatmapData(response.data);
    } catch (err) {
      setHeatmapError(err.message || 'Error fetching heatmap data');
    } finally {
      setHeatmapLoading(false);
    }
  };

  const fetchTimeSeriesData = async (currentRegion, currentVar) => {
    setTsLoading(true);
    setTsError(null);
    try {
      const response = await axios.get(`${API_BASE_URL}/timeseries`, {
        params: { region: currentRegion, variable: currentVar }
      });
      setTsData(response.data);
    } catch (err) {
      setTsError(err.message || 'Error fetching timeseries data');
    } finally {
      setTsLoading(false);
    }
  };

  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/metadata`);
        setMetadata(res.data);
      } catch (err) {
        console.error("Error fetching metadata", err);
      }
    };
    fetchMetadata();
  }, []);

  useEffect(() => {
    fetchHeatmapData(heatmapTimeIndex, region, variable);
  }, [heatmapTimeIndex, region, variable]);

  useEffect(() => {
    fetchTimeSeriesData(region, variable);
  }, [region, variable]);

  useEffect(() => {
    // Keep localTemp updated for the Sidebar AI Alarm whenever currentLocation changes
    const fetchLocalTempForAlarm = async () => {
       if (currentLocation && currentLocation.name !== 'Locating...') {
          try {
             const res = await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${currentLocation.lat}&longitude=${currentLocation.lon}&current=temperature_2m`);
             setLocalTemp(res.data.current.temperature_2m);
          } catch(e) {
             console.error('Failed to get temp for alarm');
          }
       }
    };
    fetchLocalTempForAlarm();
  }, [currentLocation]);

  const handleNextTime = () => {
    // Assuming 12 timesteps based on demo data.
    setHeatmapTimeIndex(prev => (prev + 1) % 12);
  };

  return (
    <div className="app-layout">
      <Sidebar 
        metadata={metadata}
        timeIndex={heatmapTimeIndex} 
        onTimeIndexChange={setHeatmapTimeIndex}
        region={region}
        onRegionChange={(newRegion) => {
           setRegion(newRegion);
           setSubRegion('');
           setCity('');
        }}
        variable={variable}
        onVariableChange={setVariable}
        subRegion={subRegion}
        onSubRegionChange={(newSub) => {
           setSubRegion(newSub);
           setCity('');
        }}
        city={city}
        onCityChange={(newCity) => {
           setCity(newCity);
           if (region === 'india' && newCity && newCity !== '') {
               // When city is selected, we fetch its coords (Mock geocode mapping)
               // For demo purposes, we will mock these:
               const mockCoords = {
                   'mumbai': {lat: 19.0760, lon: 72.8777, name: 'Mumbai, India'},
                   'pune': {lat: 18.5204, lon: 73.8567, name: 'Pune, India'},
                   'new_delhi': {lat: 28.6139, lon: 77.2090, name: 'New Delhi, India'},
                   'bengaluru': {lat: 12.9716, lon: 77.5946, name: 'Bengaluru, India'},
                   'mysuru': {lat: 12.2958, lon: 76.6394, name: 'Mysuru, India'}
               };
               if (mockCoords[newCity]) {
                   setCustomLocation(mockCoords[newCity]);
                   setCurrentView('live'); // auto switch to live view to see the changed custom location
               } else {
                   setCustomLocation(null);
               }
           } else {
               setCustomLocation(null);
           }
        }}
        startYear={startYear}
        onStartYearChange={setStartYear}
        endYear={endYear}
        onEndYearChange={setEndYear}
        currentView={currentView}
        onViewChange={setCurrentView}
        onAnalyze={() => {
          fetchHeatmapData(heatmapTimeIndex, region, variable);
          fetchTimeSeriesData(region, variable);
          setCurrentView('globalmap');
        }}
        localTemp={localTemp}
        onGenerateReport={generateReport}
      />
      <div className="dashboard-container main-content">
        <header className="header">
        <div>
          <h1 className="header-title">
            <Globe size={32} color="#3b82f6" />
            Green Earth Dashboard
          </h1>
          <p className="header-subtitle">Real-time Climate Data Visualization & Analysis</p>
        </div>
        <button 
          className="button"
          onClick={() => {
            fetchHeatmapData(heatmapTimeIndex, region, variable);
            fetchTimeSeriesData(region, variable);
          }}
        >
          <RefreshCw size={18} />
          Refresh Data
        </button>
      </header>

      {currentView === 'live' && (
        <LiveDashboard currentLocation={currentLocation} setCurrentLocation={setCurrentLocation} customLocation={customLocation} startYear={startYear} endYear={endYear} />
      )}

      {currentView === 'leaderboard' && (
        <StateLeaderboard />
      )}

      {currentView === 'dashboard' && (
        <div className="grid-layout">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">
                <Activity size={24} color="#10b981" />
                Global Temperature Distribution
              </h2>
            </div>
            <GlobalHeatmap 
              data={heatmapData} 
              loading={heatmapLoading} 
              error={heatmapError} 
              time={heatmapData?.time}
              variable={variable}
            />
          </div>
          
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">
                <BarChart2 size={24} color="#f59e0b" />
                Global Mean Temperature Trend
              </h2>
            </div>
            <TimeSeriesPlot 
              data={tsData} 
              loading={tsLoading} 
              error={tsError} 
              variable={variable}
            />
          </div>
        </div>
      )}

      {currentView === 'insights' && (
        <InsightsView tsData={tsData} tsLoading={tsLoading} tsError={tsError} />
      )}

      {currentView === 'anomalies' && (
        <AnomaliesView tsData={tsData} />
      )}

      {currentView === 'forecast' && (
        <ForecastView tsData={tsData} />
      )}

      {currentView.startsWith('ai_') && (
        <AIPredictionView modelType={currentView.replace('ai_', '')} tsData={tsData} />
      )}

      {currentView === 'periods' && (
        <ClimatePeriodView 
          onStartYearChange={setStartYear}
          onEndYearChange={setEndYear}
          onGenerateReport={generateReport}
        />
      )}

      {currentView === 'globalmap' && (
        <GlobalMapView 
          data={heatmapData} 
          loading={heatmapLoading} 
          error={heatmapError} 
          time={heatmapData?.time}
          region={region}
          variable={variable}
        />
      )}

      {currentView === 'stories' && (
        <ClimateStoriesView 
          customReports={reports} 
          onStartYearChange={setStartYear}
          onEndYearChange={setEndYear}
          onGenerateReport={generateReport}
        />
      )}

      {currentView === 'climate_report' && (
        <ClimateReportView startYear={startYear} endYear={endYear} />
      )}
      
      </div>
    </div>
  );
}

export default App;
