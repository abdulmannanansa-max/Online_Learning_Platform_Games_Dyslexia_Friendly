import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  BookOpen, 
  Trophy, 
  Users, 
  Shield,
  Leaf
} from 'lucide-react';
import { useScholarsMode } from '../contexts/ScholarsModeContext';

interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed = false, onToggle }) => {
  const location = useLocation();
  const { isEnabled, toggleScholarsMode } = useScholarsMode();

  const navigationItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/modules', label: 'Modules', icon: BookOpen },
    { path: '/leaderboard', label: 'Leaderboard', icon: Trophy },
    { path: '/teacher-portal', label: 'Teacher Portal', icon: Users },
  ];

  return (
    <div className={`${collapsed ? 'w-16' : 'w-64'} bg-edu-light-green min-h-screen flex flex-col transition-all duration-200`}>
      {/* Logo */}
      <div className="p-4">
        <div className={`flex items-center ${collapsed ? 'justify-center' : 'justify-between'} space-x-2`}>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-edu-green rounded-lg flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            {!collapsed && <span className="text-xl font-bold text-edu-green">EduQuest</span>}
          </div>
          {!collapsed && (
            <button
              onClick={onToggle}
              className="px-2 py-1 text-sm text-edu-green bg-white rounded-lg border border-edu-light-green hover:bg-edu-light-green"
              aria-label="Collapse sidebar"
            >
              ⟨
            </button>
          )}
          {collapsed && (
            <button
              onClick={onToggle}
              className="px-2 py-1 text-sm text-edu-green bg-white rounded-lg border border-edu-light-green"
              aria-label="Expand sidebar"
            >
              ⟩
            </button>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className={`flex-1 ${collapsed ? 'px-2' : 'px-4'}`}>
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`sidebar-item ${isActive ? 'active' : ''} ${collapsed ? 'justify-center' : ''}`}
            >
              <Icon className="w-5 h-5" />
              {!collapsed && <span className="font-medium">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Scholars Mode Toggle */}
      <div className="p-4">
        <div className={`flex items-center ${collapsed ? 'justify-center' : 'justify-between'} p-3 bg-white rounded-lg shadow-sm`}>
          <div className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-gray-600" />
            {!collapsed && <span className="text-sm font-medium text-gray-700">Scholars Mode</span>}
          </div>
          <button
            onClick={toggleScholarsMode}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
              isEnabled ? 'bg-edu-green' : 'bg-gray-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                isEnabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4">
        <div className={`flex items-center ${collapsed ? 'justify-center' : ''} space-x-2 text-gray-500 text-sm`}>
          <div className="w-6 h-6 bg-gray-400 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">N</span>
          </div>
          {!collapsed && <span>© 2025 EduQuest Rural</span>}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
