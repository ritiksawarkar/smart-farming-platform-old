
import React from 'react';
import Sidebar from '../../components/Sidebar';
import DashboardHeader from '../Dashboard/components/DashboardHeader';
import ProfileCard from './components/ProfileCard';
import ProfileEditForm from './components/ProfileEditForm';
import ProfileInfo from './components/ProfileInfo';

const Profile = () => {
  return (
    <div className="flex min-h-screen bg-[#0a0f1a] text-white font-sans selection:bg-[#00ff88] selection:text-black">
      {/* Sidebar for consistency */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        <DashboardHeader />

        <main className="p-6 md:p-8 space-y-8 flex-1 max-w-7xl w-full mx-auto">
          {/* Top Section: Profile Card with Stats */}
          <ProfileCard />

          {/* Bottom Section Grid: Edit Form & Change Password Card */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <ProfileEditForm />
            </div>
            <div className="lg:col-span-1">
              <ProfileInfo />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};


export default Profile;
