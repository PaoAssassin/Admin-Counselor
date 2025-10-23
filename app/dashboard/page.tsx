'use client';

import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import DashboardContent from "./components/DashboardContent";
import ScheduleContent from "./components/ScheduleContent";
import StudentsContent from "./components/StudentsContent";

const DashboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'Dashboard' | 'Schedule' | 'Student'>('Dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case "Dashboard":
        return <DashboardContent />;
      case "Schedule":
        return <ScheduleContent />;
      case "Student":
        return <StudentsContent />;
      default:
        return <DashboardContent />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="flex flex-col flex-1">
        <Header currentView={activeTab} />
        <main className="flex-1 overflow-y-auto p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;
