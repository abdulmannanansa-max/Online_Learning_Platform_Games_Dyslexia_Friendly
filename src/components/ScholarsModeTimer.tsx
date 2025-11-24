import React from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useScholarsMode } from '../contexts/ScholarsModeContext';

const ScholarsModeTimer: React.FC = () => {
  const { isEnabled, isActive, timeRemaining, sessionType, startSession, pauseSession, resetSession } = useScholarsMode();

  if (!isEnabled) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getSessionColor = () => {
    switch (sessionType) {
      case 'focus':
        return 'bg-edu-green';
      case 'break':
        return 'bg-blue-500';
      case 'longBreak':
        return 'bg-purple-500';
      default:
        return 'bg-edu-green';
    }
  };

  const getSessionLabel = () => {
    switch (sessionType) {
      case 'focus':
        return 'Focus Time';
      case 'break':
        return 'Short Break';
      case 'longBreak':
        return 'Long Break';
      default:
        return 'Focus Time';
    }
  };

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className={`w-3 h-3 rounded-full ${getSessionColor()}`}></div>
          <span className="text-sm font-medium text-gray-700">{getSessionLabel()}</span>
          <span className="text-lg font-mono font-bold text-gray-900">
            {formatTime(timeRemaining)}
          </span>
        </div>
        
        <div className="flex items-center space-x-2">
          {!isActive ? (
            <button
              onClick={startSession}
              className="flex items-center space-x-1 bg-edu-green hover:bg-edu-dark-green text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors"
            >
              <Play className="w-4 h-4" />
              <span>Start</span>
            </button>
          ) : (
            <button
              onClick={pauseSession}
              className="flex items-center space-x-1 bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors"
            >
              <Pause className="w-4 h-4" />
              <span>Pause</span>
            </button>
          )}
          
          <button
            onClick={resetSession}
            className="flex items-center space-x-1 bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScholarsModeTimer;
