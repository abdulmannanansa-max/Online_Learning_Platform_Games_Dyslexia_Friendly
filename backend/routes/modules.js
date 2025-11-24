const express = require('express');
const router = express.Router();

// Mock modules data
const modules = {
  physics: {
    id: 'physics',
    title: 'Basics of Force and Motion',
    subject: 'Physics',
    description: 'Understand the fundamental concepts of force, motion, and energy in our daily lives.',
    color: 'from-blue-500 to-blue-600',
    duration: '45 minutes',
    difficulty: 'Beginner',
    rating: 4.8,
    topics: [
      'Introduction to Forces',
      'Newton\'s Laws of Motion',
      'Types of Forces',
      'Motion and Velocity',
      'Energy and Work'
    ],
    learningObjectives: [
      'Understand the concept of force',
      'Apply Newton\'s laws to real-world problems',
      'Calculate velocity and acceleration',
      'Explain the relationship between work and energy'
    ]
  },
  chemistry: {
    id: 'chemistry',
    title: 'Introduction to the Periodic Table',
    subject: 'Chemistry',
    description: 'Learn how to read the periodic table and understand chemical elements.',
    color: 'from-purple-500 to-purple-600',
    duration: '60 minutes',
    difficulty: 'Intermediate',
    rating: 4.6,
    topics: [
      'History of the Periodic Table',
      'Element Organization',
      'Atomic Structure',
      'Chemical Properties',
      'Periodic Trends'
    ],
    learningObjectives: [
      'Navigate the periodic table',
      'Understand atomic structure',
      'Identify chemical properties',
      'Explain periodic trends'
    ]
  },
  biology: {
    id: 'biology',
    title: 'The Basics of Cell Biology',
    subject: 'Biology',
    description: 'Explore the structure and function of cells, the basic units of life.',
    color: 'from-green-500 to-green-600',
    duration: '50 minutes',
    difficulty: 'Beginner',
    rating: 4.7,
    topics: [
      'Cell Structure',
      'Organelles and Functions',
      'Cell Division',
      'Cell Membrane',
      'Cellular Processes'
    ],
    learningObjectives: [
      'Identify cell organelles',
      'Understand cell functions',
      'Explain cell division',
      'Describe cellular processes'
    ]
  },
  mathematics: {
    id: 'mathematics',
    title: 'Introduction to Algebra',
    subject: 'Mathematics',
    description: 'Learn the basics of algebraic expressions and solve equations step by step.',
    color: 'from-orange-500 to-orange-600',
    duration: '40 minutes',
    difficulty: 'Beginner',
    rating: 4.9,
    topics: [
      'Variables and Constants',
      'Algebraic Expressions',
      'Linear Equations',
      'Graphing',
      'Problem Solving'
    ],
    learningObjectives: [
      'Work with variables and constants',
      'Simplify algebraic expressions',
      'Solve linear equations',
      'Graph linear functions'
    ]
  }
};

// Get all modules
router.get('/', async (req, res) => {
  try {
    const { subject, difficulty, limit = 10 } = req.query;
    
    let modulesList = Object.values(modules);
    
    if (subject) {
      modulesList = modulesList.filter(module => 
        module.subject.toLowerCase() === subject.toLowerCase()
      );
    }
    
    if (difficulty) {
      modulesList = modulesList.filter(module => 
        module.difficulty.toLowerCase() === difficulty.toLowerCase()
      );
    }
    
    const limitedModules = modulesList.slice(0, parseInt(limit));
    
    res.json({
      modules: limitedModules,
      total: modulesList.length,
      filters: { subject, difficulty }
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch modules' });
  }
});

// Get module by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const module = modules[id];
    
    if (!module) {
      return res.status(404).json({ error: 'Module not found' });
    }
    
    res.json(module);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch module' });
  }
});

// Get module content
router.get('/:id/content', async (req, res) => {
  try {
    const { id } = req.params;
    const { type = 'learn' } = req.query;
    
    const module = modules[id];
    if (!module) {
      return res.status(404).json({ error: 'Module not found' });
    }
    
    let content = {};
    
    switch (type) {
      case 'learn':
        content = {
          type: 'learn',
          sections: module.topics.map((topic, index) => ({
            id: index + 1,
            title: topic,
            content: `Detailed content about ${topic}...`,
            duration: '10 minutes',
            completed: false
          }))
        };
        break;
        
      case 'quiz':
        content = {
          type: 'quiz',
          questions: [
            {
              id: 1,
              question: `What is the main topic of ${module.subject}?`,
              options: module.topics.slice(0, 4),
              correct: 0,
              explanation: 'This is the correct answer because...'
            }
          ],
          timeLimit: 15,
          passingScore: 70
        };
        break;
        
      case 'play':
        content = {
          type: 'play',
          games: [
            {
              id: 1,
              title: 'Interactive Simulation',
              description: 'Hands-on experiment to reinforce learning',
              type: 'simulation'
            },
            {
              id: 2,
              title: 'Achievement Challenge',
              description: 'Complete tasks to unlock achievements',
              type: 'challenge'
            }
          ]
        };
        break;
        
      default:
        return res.status(400).json({ error: 'Invalid content type' });
    }
    
    res.json(content);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch module content' });
  }
});

// Update module progress
router.put('/:id/progress', async (req, res) => {
  try {
    const { id } = req.params;
    const { userId, progress, sectionId, completed } = req.body;
    
    // In a real app, this would update the database
    console.log(`Updated progress for user ${userId} in module ${id}: ${progress}%`);
    
    res.json({
      success: true,
      moduleId: id,
      userId,
      progress,
      completed: completed || progress >= 100
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update module progress' });
  }
});

module.exports = router;
