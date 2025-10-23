'use client';

import React, { useState } from 'react';
import {
  BarChart3,
  ClipboardList,
  UserCog,
  LogOut,
  ChevronRight
} from 'lucide-react';

// Sidebar props
interface SidebarProps {
  activeTab: 'Dashboard' | 'Schedule' | 'Student';
  setActiveTab: (tab: 'Dashboard' | 'Schedule' | 'Student') => void;
}

// Sidebar menu items
const menuItems = [
  { name: 'Dashboard', icon: <BarChart3 className="w-6 h-6" /> },
  { name: 'Schedule', icon: <ClipboardList className="w-6 h-6" /> },
  { name: 'Student', icon: <UserCog className="w-6 h-6" /> },
];

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={`bg-white border-r border-gray-200 h-screen flex flex-col items-center py-4 transition-all duration-300 ease-in-out
        ${isCollapsed ? 'w-20' : 'w-64'}`}
    >
      {/* Collapse button */}
      <div className="w-full flex justify-end px-4 mb-8">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hover:bg-gray-100 text-gray-600 rounded-full p-1.5 transition-colors"
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <ChevronRight
            className={`w-5 h-5 transform transition-transform duration-300
              ${isCollapsed ? 'rotate-0' : 'rotate-180'}`}
          />
        </button>
      </div>

      {/* Navigation menu */}
      <nav className="flex flex-col space-y-4 w-full">
        {menuItems.map((item) => {
          const isActive = activeTab === item.name;
          return (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name as 'Dashboard' | 'Schedule' | 'Student')}
              title={isCollapsed ? item.name : undefined}
              className={`relative flex items-center gap-4 py-3 w-full text-left text-base transition-colors duration-200
                ${isActive ? 'text-teal-500 font-medium' : 'text-gray-400 hover:text-teal-500'}
                ${isCollapsed ? 'justify-center' : 'px-6'}
              `}
            >
              {isActive && (
                <span className="absolute left-0 top-2 bottom-2 w-1.5 bg-teal-500 rounded-r-md"></span>
              )}

              {item.icon}
              {!isCollapsed && (
                <span className="whitespace-nowrap transition-opacity duration-300">
                  {item.name}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
