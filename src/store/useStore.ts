import { create } from 'zustand';

export interface User {
  id: string;
  name: string;
  avatar: string;
  score: number;
  achievements: Achievement[];
  modules: Module[];
}

export interface Achievement {
  id: string;
  title: string;
  icon: string;
  description: string;
  unlocked: boolean;
}

export interface Module {
  id: string;
  title: string;
  subject: string;
  description: string;
  progress: number;
  image: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface Student {
  id: string;
  name: string;
  avatar: string;
  lastActivity: string;
  avgScore: number;
  timeSpent: number;
}

interface AppState {
  user: User;
  students: Student[];
  scholarsMode: boolean;
  currentTime: string;
  setScholarsMode: (enabled: boolean) => void;
  updateUserProgress: (moduleId: string, progress: number) => void;
  addAchievement: (achievement: Achievement) => void;
}

const useStore = create<AppState>((set) => ({
  user: {
    id: 'user-01',
    name: 'A.M.',
    avatar: '/api/placeholder/40/40',
    score: 100,
    achievements: [
      { id: '1', title: 'Math Whiz', icon: '⭐', description: 'Mastered algebra basics', unlocked: true },
      { id: '2', title: 'Science Explorer', icon: '🎯', description: 'Completed science modules', unlocked: true },
      { id: '3', title: 'First Steps', icon: '📚', description: 'Started learning journey', unlocked: true },
    ],
    modules: [
      {
        id: '1',
        title: 'Introduction to Algebra',
        subject: 'Mathematics',
        description: 'Learn the basics of algebraic expressions and equations',
        progress: 75,
        image: '/api/placeholder/300/200',
        difficulty: 'beginner'
      },
      {
        id: '2',
        title: 'The Solar System',
        subject: 'Science',
        description: 'Explore our solar system and planetary motion',
        progress: 45,
        image: '/api/placeholder/300/200',
        difficulty: 'intermediate'
      },
      {
        id: '3',
        title: 'Basics of Programming',
        subject: 'Technology',
        description: 'Introduction to programming concepts and logic',
        progress: 20,
        image: '/api/placeholder/300/200',
        difficulty: 'beginner'
      }
    ]
  },
  students: [
    {
      id: 'student-01',
      name: 'A.M.',
      avatar: '/api/placeholder/40/40',
      lastActivity: 'Basics of Force and Motion',
      avgScore: 89,
      timeSpent: 215
    },
    {
      id: 'student-02',
      name: 'Priya',
      avatar: '/api/placeholder/40/40',
      lastActivity: 'Introduction to the Periodic Table',
      avgScore: 92,
      timeSpent: 230
    },
    {
      id: 'student-03',
      name: 'Carlos',
      avatar: '/api/placeholder/40/40',
      lastActivity: 'The Basics of Cell Biology',
      avgScore: 78,
      timeSpent: 110
    }
  ],
  scholarsMode: false,
  currentTime: '25:00',
  setScholarsMode: (enabled) => set({ scholarsMode: enabled }),
  updateUserProgress: (moduleId, progress) => set((state) => ({
    user: {
      ...state.user,
      modules: state.user.modules.map(module => 
        module.id === moduleId ? { ...module, progress } : module
      )
    }
  })),
  addAchievement: (achievement) => set((state) => ({
    user: {
      ...state.user,
      achievements: [...state.user.achievements, achievement]
    }
  }))
}));

export default useStore;
