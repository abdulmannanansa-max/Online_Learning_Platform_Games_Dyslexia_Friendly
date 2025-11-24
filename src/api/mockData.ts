// Mock API data for development
export const mockUsers = [
  {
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
  }
];

export const mockStudents = [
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
];

export const mockLeaderboard = [
  {
    id: '1',
    name: 'A.M.',
    score: 100,
    avatar: '/api/placeholder/40/40',
    rank: 1
  },
  {
    id: '2',
    name: 'Priya',
    score: 95,
    avatar: '/api/placeholder/40/40',
    rank: 2
  },
  {
    id: '3',
    name: 'Carlos',
    score: 88,
    avatar: '/api/placeholder/40/40',
    rank: 3
  }
];

// API simulation functions
export const api = {
  // User API
  getUser: async (id: string) => {
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
    return mockUsers.find(user => user.id === id);
  },

  updateUserProgress: async (userId: string, moduleId: string, progress: number) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    // In a real app, this would update the database
    console.log(`Updated user ${userId} module ${moduleId} progress to ${progress}%`);
    return { success: true };
  },

  // Students API
  getStudents: async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockStudents;
  },

  // Leaderboard API
  getLeaderboard: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockLeaderboard;
  },

  // Quiz API
  getQuizQuestions: async (moduleId: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return [
      {
        id: '1',
        question: 'What is the basic unit of life?',
        options: ['Cell', 'Tissue', 'Organ', 'Organism'],
        correct: 0,
        explanation: 'The cell is the basic structural and functional unit of all living organisms.'
      },
      {
        id: '2',
        question: 'Which organelle is known as the powerhouse of the cell?',
        options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi Apparatus'],
        correct: 1,
        explanation: 'Mitochondria produce ATP, the energy currency of the cell.'
      }
    ];
  },

  submitQuiz: async (moduleId: string, answers: any[]) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    const score = Math.floor(Math.random() * 40) + 60; // Random score between 60-100
    return { score, totalQuestions: answers.length };
  }
};
