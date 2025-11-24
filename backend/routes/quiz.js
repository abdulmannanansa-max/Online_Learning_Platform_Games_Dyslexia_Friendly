const express = require('express');
const router = express.Router();

// Mock quiz data
const quizQuestions = {
  physics: [
    {
      id: 1,
      question: 'What is the unit of force?',
      options: ['Newton', 'Joule', 'Watt', 'Pascal'],
      correct: 0,
      explanation: 'Force is measured in Newtons (N), named after Sir Isaac Newton.',
      difficulty: 'easy',
      topic: 'Introduction to Forces'
    },
    {
      id: 2,
      question: 'According to Newton\'s first law, an object at rest will:',
      options: [
        'Move with constant velocity',
        'Remain at rest unless acted upon by a force',
        'Accelerate automatically',
        'Change direction'
      ],
      correct: 1,
      explanation: 'Newton\'s first law states that an object at rest stays at rest unless acted upon by an external force.',
      difficulty: 'medium',
      topic: 'Newton\'s Laws of Motion'
    },
    {
      id: 3,
      question: 'What is the relationship between force, mass, and acceleration?',
      options: [
        'F = ma',
        'F = m/a',
        'F = a/m',
        'F = m + a'
      ],
      correct: 0,
      explanation: 'Newton\'s second law states that force equals mass times acceleration (F = ma).',
      difficulty: 'medium',
      topic: 'Newton\'s Laws of Motion'
    }
  ],
  chemistry: [
    {
      id: 1,
      question: 'How many elements are in the modern periodic table?',
      options: ['92', '118', '120', '126'],
      correct: 1,
      explanation: 'The modern periodic table contains 118 known elements.',
      difficulty: 'easy',
      topic: 'Element Organization'
    },
    {
      id: 2,
      question: 'What determines the chemical properties of an element?',
      options: [
        'Number of protons',
        'Number of neutrons',
        'Number of electrons',
        'Atomic mass'
      ],
      correct: 2,
      explanation: 'The number of electrons, especially in the outer shell, determines chemical properties.',
      difficulty: 'medium',
      topic: 'Chemical Properties'
    }
  ],
  biology: [
    {
      id: 1,
      question: 'What is the powerhouse of the cell?',
      options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi Apparatus'],
      correct: 1,
      explanation: 'Mitochondria are known as the powerhouse of the cell because they produce ATP.',
      difficulty: 'easy',
      topic: 'Organelles and Functions'
    },
    {
      id: 2,
      question: 'Which process is responsible for cell division?',
      options: ['Photosynthesis', 'Mitosis', 'Respiration', 'Digestion'],
      correct: 1,
      explanation: 'Mitosis is the process of cell division that results in two identical daughter cells.',
      difficulty: 'medium',
      topic: 'Cell Division'
    }
  ],
  mathematics: [
    {
      id: 1,
      question: 'What is the value of x in the equation 2x + 5 = 13?',
      options: ['3', '4', '5', '6'],
      correct: 1,
      explanation: 'Solving: 2x + 5 = 13, so 2x = 8, therefore x = 4.',
      difficulty: 'easy',
      topic: 'Linear Equations'
    },
    {
      id: 2,
      question: 'What is the slope of the line y = 3x + 2?',
      options: ['2', '3', '5', '1'],
      correct: 1,
      explanation: 'In the equation y = mx + b, m is the slope. So the slope is 3.',
      difficulty: 'medium',
      topic: 'Graphing'
    }
  ]
};

// Get quiz questions for a module
router.get('/:moduleId', async (req, res) => {
  try {
    const { moduleId } = req.params;
    const { difficulty, limit = 10 } = req.query;
    
    let questions = quizQuestions[moduleId] || [];
    
    if (difficulty) {
      questions = questions.filter(q => q.difficulty === difficulty);
    }
    
    // Shuffle questions and limit
    const shuffled = questions.sort(() => 0.5 - Math.random());
    const limitedQuestions = shuffled.slice(0, parseInt(limit));
    
    res.json({
      questions: limitedQuestions,
      total: questions.length,
      timeLimit: 15, // minutes
      passingScore: 70
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch quiz questions' });
  }
});

// Submit quiz answers
router.post('/:moduleId/submit', async (req, res) => {
  try {
    const { moduleId } = req.params;
    const { userId, answers, timeSpent } = req.body;
    
    const questions = quizQuestions[moduleId] || [];
    let correctAnswers = 0;
    const results = [];
    
    // Grade the quiz
    answers.forEach((answer, index) => {
      const question = questions[index];
      const isCorrect = question && answer === question.correct;
      
      if (isCorrect) {
        correctAnswers++;
      }
      
      results.push({
        questionId: question?.id,
        userAnswer: answer,
        correctAnswer: question?.correct,
        isCorrect,
        explanation: question?.explanation
      });
    });
    
    const score = Math.round((correctAnswers / answers.length) * 100);
    const passed = score >= 70;
    
    // Calculate points based on score and time
    const basePoints = score;
    const timeBonus = timeSpent < 10 ? 10 : 0; // Bonus for quick completion
    const totalPoints = basePoints + timeBonus;
    
    res.json({
      success: true,
      score,
      correctAnswers,
      totalQuestions: answers.length,
      passed,
      results,
      points: totalPoints,
      timeSpent,
      feedback: passed 
        ? 'Congratulations! You passed the quiz!' 
        : 'Keep studying! You can retake the quiz anytime.'
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit quiz' });
  }
});

// Get quiz statistics
router.get('/:moduleId/stats', async (req, res) => {
  try {
    const { moduleId } = req.params;
    const { userId } = req.query;
    
    // Mock statistics
    const stats = {
      totalAttempts: Math.floor(Math.random() * 10) + 1,
      averageScore: Math.floor(Math.random() * 30) + 70,
      bestScore: Math.floor(Math.random() * 20) + 80,
      averageTime: Math.floor(Math.random() * 10) + 8, // minutes
      lastAttempt: new Date().toISOString()
    };
    
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch quiz statistics' });
  }
});

module.exports = router;
