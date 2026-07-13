import React from 'react';
import Sidebar from '../../components/Sidebar';
import { useAuth } from '../../context/AuthContext';
import AdminDashboardView from './AdminDashboardView';
import {
  DashboardHeader,
  SensorCards,
  EnvironmentalChart,
  AlertsFeed,
  CropHealth,
  HarvestPrediction,
  NPKAnalysis,
  TelemetrySimulator
} from '../../components/Dashboard';

const Dashboard = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  return (
    <div className="flex min-h-screen bg-[#0a0f1a] text-white font-sans selection:bg-[#00ff88] selection:text-black">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        <DashboardHeader />

        {isAdmin ? (
          <AdminDashboardView />
        ) : (
          <main className="p-6 md:p-8 space-y-8 flex-1">
            {/* Top Row: Sensor Stat Cards */}
            <SensorCards />

            {/* Middle Row: Analytics Chart (2 cols) & Alerts Feed (1 col) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <EnvironmentalChart />
              </div>
              <div className="lg:col-span-1">
                <AlertsFeed />
              </div>
            </div>

            {/* Biology & Yield Row: Crop Health, Soil NPK, and Harvest Predictions */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <CropHealth />
              <NPKAnalysis />
              <HarvestPrediction />
            </div>

            {/* Developer Control Simulator */}
            <div className="pt-4">
              <TelemetrySimulator />
            </div>
          </main>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
