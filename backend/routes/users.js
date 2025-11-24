const express = require('express');
const router = express.Router();

// Mock user data
const users = [
  {
    id: 'user-01',
    name: 'A.M.',
    email: 'student@eduquest.com',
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
    ],
    scholarsMode: false,
    createdAt: new Date().toISOString(),
    lastActive: new Date().toISOString()
  }
];

// Get user profile
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const user = users.find(u => u.id === id);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// Update user progress
router.put('/:id/progress', async (req, res) => {
  try {
    const { id } = req.params;
    const { moduleId, progress } = req.body;
    
    const user = users.find(u => u.id === id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Update module progress
    const module = user.modules.find(m => m.id === moduleId);
    if (module) {
      module.progress = Math.min(100, Math.max(0, progress));
    }
    
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update progress' });
  }
});

// Add achievement
router.post('/:id/achievements', async (req, res) => {
  try {
    const { id } = req.params;
    const achievement = req.body;
    
    const user = users.find(u => u.id === id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    user.achievements.push({
      ...achievement,
      id: Date.now().toString(),
      unlocked: true
    });
    
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add achievement' });
  }
});

// Toggle scholars mode
router.put('/:id/scholars-mode', async (req, res) => {
  try {
    const { id } = req.params;
    const { enabled } = req.body;
    
    const user = users.find(u => u.id === id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    user.scholarsMode = enabled;
    
    res.json({ success: true, scholarsMode: enabled });
  } catch (error) {
    res.status(500).json({ error: 'Failed to toggle scholars mode' });
  }
});

module.exports = router;
