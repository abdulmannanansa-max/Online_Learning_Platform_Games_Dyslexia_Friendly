import React from 'react';
import { useLocation } from 'react-router-dom';
import { Clock, Sun, Globe, User } from 'lucide-react';
import { useScholarsMode } from '../contexts/ScholarsModeContext';

const Header: React.FC = () => {
  const location = useLocation();
  const { timeRemaining, sessionType, isEnabled } = useScholarsMode();

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/':
        return 'Dashboard';
      case '/modules':
        return 'STEM Modules';
      case '/teacher-portal':
        return 'Teacher Portal';
      case '/leaderboard':
        return 'Leaderboard';
      default:
        return 'EduQuest';
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Page Title */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{getPageTitle()}</h1>
          {location.pathname === '/teacher-portal' && (
            <p className="text-sm text-gray-600 mt-1">
              Monitor student progress and access teaching tools.
            </p>
          )}
        </div>

        {/* Right Side Icons */}
        <div className="flex items-center space-x-4">
          {/* Scholars Mode Timer */}
          {isEnabled && (
            <div className="flex items-center space-x-2 bg-edu-light-green px-3 py-2 rounded-lg">
              <Clock className="w-4 h-4 text-edu-green" />
              <span className="text-sm font-medium text-edu-green">
                {formatTime(timeRemaining)}
              </span>
            </div>
          )}

          {/* Theme Toggle */}
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Sun className="w-5 h-5 text-gray-600" />
          </button>

          {/* Language Selector */}
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Globe className="w-5 h-5 text-gray-600" />
          </button>

          {/* User Profile */}
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-gray-600" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
