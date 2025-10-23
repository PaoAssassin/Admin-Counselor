'use client';

import React, { useState } from 'react';
import { Bell } from 'lucide-react';

// Using the same Notification type from your data file for consistency
type Notification = {
  message: string;
  time: string;
};

// Mock notifications
const notifications: Notification[] = [
  { message: "New consultation scheduled", time: "2 mins ago" },
  { message: "Student flagged for review", time: "1 hour ago" },
  { message: "Monthly report is ready", time: "1 day ago" },
];

// Define possible views
export type HeaderView = 'Dashboard' | 'Schedule' | 'Student';

interface HeaderProps {
  currentView: HeaderView;
}

const Header: React.FC<HeaderProps> = ({ currentView }) => {
  const [showNotifications, setShowNotifications] = useState<boolean>(false);
  const [activeNav, setActiveNav] = useState<string>('HOME'); // Default to HOME

  // Function to get the correct title based on the current view
 const getTitle = (view: HeaderView): string => {
  switch (view) {
    case 'Schedule':
      return 'Guidance Counseling Calendar';
    case 'Student':
      return 'Students';
    case 'Dashboard':
    default:
      return 'Guidance Counselor Admin';
  }
};

  return (
    <header className="bg-white text-gray-900 shadow-sm border-b border-gray-200 p-4 px-6 flex justify-between items-center">
      {/* Left Section: Dynamic Title */}
      <div className="flex items-center">
        <h1 className="text-2xl font-bold text-gray-800">{getTitle(currentView)}</h1>
      </div>

      {/* Right Section: Navigation, Notifications & Profile */}
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <Bell className="w-6 h-6 text-gray-600" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-3 w-80 bg-white text-gray-700 rounded-lg shadow-xl border border-gray-200 p-4 z-50">
                <h4 className="text-md font-semibold mb-3">Notifications</h4>
                <ul className="divide-y divide-gray-100 max-h-64 overflow-y-auto">
                  {notifications.map((note, idx) => (
                    <li key={idx} className="py-3">
                      <p className="text-sm">{note.message}</p>
                      <span className="text-xs text-gray-500 mt-1 block">{note.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* User Profile Icon */}
          <button className="w-9 h-9 rounded-full overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400">
            <div className="w-full h-full bg-gradient-to-br from-yellow-300 via-green-400 to-teal-500 flex items-center justify-center text-white font-bold">
              {/* Placeholder initials */}
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
