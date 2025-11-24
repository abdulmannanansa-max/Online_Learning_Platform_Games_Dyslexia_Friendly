import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import toast from 'react-hot-toast';

interface ScholarsModeContextType {
  isEnabled: boolean;
  isActive: boolean;
  timeRemaining: number;
  sessionType: 'focus' | 'break' | 'longBreak';
  toggleScholarsMode: () => void;
  startSession: () => void;
  pauseSession: () => void;
  resetSession: () => void;
}

const ScholarsModeContext = createContext<ScholarsModeContextType | undefined>(undefined);

interface ScholarsModeProviderProps {
  children: ReactNode;
}

export const ScholarsModeProvider: React.FC<ScholarsModeProviderProps> = ({ children }) => {
  const [isEnabled, setIsEnabled] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(25 * 60); // 25 minutes in seconds
  const [sessionType, setSessionType] = useState<'focus' | 'break' | 'longBreak'>('focus');
  const [completedSessions, setCompletedSessions] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            handleSessionComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isActive, timeRemaining]);

  const handleSessionComplete = () => {
    setIsActive(false);
    
    if (sessionType === 'focus') {
      setCompletedSessions(prev => prev + 1);
      toast.success('Great work! Focus session completed! 🎉');
      
      if (completedSessions % 4 === 0) {
        // Long break after 4 focus sessions
        setSessionType('longBreak');
        setTimeRemaining(15 * 60); // 15 minutes
        toast.success('Time for a long break! You deserve it! 🌟');
      } else {
        // Short break
        setSessionType('break');
        setTimeRemaining(5 * 60); // 5 minutes
        toast.success('Time for a short break! ☕');
      }
    } else {
      // Break completed, back to focus
      setSessionType('focus');
      setTimeRemaining(25 * 60); // 25 minutes
      toast.success('Break time over! Ready to focus again? 🚀');
    }
  };

  const toggleScholarsMode = () => {
    if (!isEnabled) {
      const confirmed = window.confirm(
        'Enable Scholars Mode?\n\nThis will:\n• Block notifications\n• Enable Pomodoro technique\n• Create distraction-free learning environment\n\nAre you ready to focus?'
      );
      if (confirmed) {
        setIsEnabled(true);
        toast.success('Scholars Mode activated! 🎓');
        
        // Block notifications
        if ('Notification' in window) {
          Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
              // We'll block notifications by not showing them
            }
          });
        }
      }
    } else {
      const confirmed = window.confirm(
        'Disable Scholars Mode?\n\nThis will restore normal notifications and exit focus mode.'
      );
      if (confirmed) {
        setIsEnabled(false);
        setIsActive(false);
        setTimeRemaining(25 * 60);
        setSessionType('focus');
        setCompletedSessions(0);
        toast.success('Scholars Mode deactivated');
      }
    }
  };

  const startSession = () => {
    if (!isEnabled) return;
    setIsActive(true);
    toast.success(`Starting ${sessionType} session! 🎯`);
  };

  const pauseSession = () => {
    setIsActive(false);
    toast.success('Session paused');
  };

  const resetSession = () => {
    setIsActive(false);
    setTimeRemaining(25 * 60);
    setSessionType('focus');
    toast.success('Session reset');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const value: ScholarsModeContextType = {
    isEnabled,
    isActive,
    timeRemaining,
    sessionType,
    toggleScholarsMode,
    startSession,
    pauseSession,
    resetSession
  };

  return (
    <ScholarsModeContext.Provider value={value}>
      {children}
    </ScholarsModeContext.Provider>
  );
};

export const useScholarsMode = () => {
  const context = useContext(ScholarsModeContext);
  if (context === undefined) {
    throw new Error('useScholarsMode must be used within a ScholarsModeProvider');
  }
  return context;
};
