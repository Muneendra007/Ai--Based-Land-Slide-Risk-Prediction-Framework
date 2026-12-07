import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { RiskMapPage } from './pages/RiskMapPage';
import { AlertsPage } from './pages/AlertsPage';
import { WeatherPage } from './pages/WeatherPage';
import { SatellitePage } from './pages/SatellitePage';
import { HistoricalAnalysisPage } from './pages/HistoricalAnalysisPage';
import { ReportsPage } from './pages/ReportsPage';
import { SimulationPage } from './pages/SimulationPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<DashboardPage />} />
          <Route path="risk-map" element={<RiskMapPage />} />
          <Route path="alerts" element={<AlertsPage />} />
          <Route path="weather" element={<WeatherPage />} />
          <Route path="satellite" element={<SatellitePage />} />
          <Route path="historical" element={<HistoricalAnalysisPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="simulation" element={<SimulationPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
