
import React from 'react';
import Sidebar from '../../components/Sidebar';
import DashboardHeader from './components/DashboardHeader';
import SensorCards from './components/SensorCards';
import EnvironmentalChart from './components/EnvironmentalChart';
import AlertsFeed from './components/AlertsFeed';
import CropHealth from './components/CropHealth';
import HarvestPrediction from './components/HarvestPrediction';

const Dashboard = () => {
  return (
    <div className="flex min-h-screen bg-[#0a0f1a] text-white font-sans selection:bg-[#00ff88] selection:text-black">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        <DashboardHeader />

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

          {/* Bottom Row: Crop Health & AI Harvest Predictions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <CropHealth />
            <HarvestPrediction />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
