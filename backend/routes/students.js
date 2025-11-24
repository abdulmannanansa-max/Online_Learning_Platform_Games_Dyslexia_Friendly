const express = require('express');
const router = express.Router();

// Mock student data
const students = [
  {
    id: 'student-01',
    name: 'A.M.',
    email: 'student1@eduquest.com',
    avatar: '/api/placeholder/40/40',
    lastActivity: 'Basics of Force and Motion',
    avgScore: 89,
    timeSpent: 215,
    modulesCompleted: 3,
    currentModule: 'Physics',
    joinDate: '2024-01-15',
    lastLogin: new Date().toISOString()
  },
  {
    id: 'student-02',
    name: 'Priya',
    email: 'student2@eduquest.com',
    avatar: '/api/placeholder/40/40',
    lastActivity: 'Introduction to the Periodic Table',
    avgScore: 92,
    timeSpent: 230,
    modulesCompleted: 4,
    currentModule: 'Chemistry',
    joinDate: '2024-01-10',
    lastLogin: new Date().toISOString()
  },
  {
    id: 'student-03',
    name: 'Carlos',
    email: 'student3@eduquest.com',
    avatar: '/api/placeholder/40/40',
    lastActivity: 'The Basics of Cell Biology',
    avgScore: 78,
    timeSpent: 110,
    modulesCompleted: 2,
    currentModule: 'Biology',
    joinDate: '2024-01-20',
    lastLogin: new Date().toISOString()
  }
];

// Get all students
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    
    let filteredStudents = students;
    
    if (search) {
      filteredStudents = students.filter(student => 
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.email.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    const paginatedStudents = filteredStudents.slice(startIndex, endIndex);
    
    res.json({
      students: paginatedStudents,
      total: filteredStudents.length,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(filteredStudents.length / limit)
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch students' });
  }
});

// Get student by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const student = students.find(s => s.id === id);
    
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch student' });
  }
});

// Get student progress
router.get('/:id/progress', async (req, res) => {
  try {
    const { id } = req.params;
    const student = students.find(s => s.id === id);
    
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    
    // Mock progress data
    const progress = {
      overallProgress: Math.floor(Math.random() * 40) + 60, // 60-100%
      modulesCompleted: student.modulesCompleted,
      timeSpent: student.timeSpent,
      avgScore: student.avgScore,
      lastActivity: student.lastActivity,
      achievements: [
        { id: '1', title: 'First Module', unlocked: true },
        { id: '2', title: 'Quiz Master', unlocked: student.avgScore > 85 },
        { id: '3', title: 'Time Keeper', unlocked: student.timeSpent > 200 }
      ]
    };
    
    res.json(progress);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch student progress' });
  }
});

// Update student activity
router.put('/:id/activity', async (req, res) => {
  try {
    const { id } = req.params;
    const { activity, module, score } = req.body;
    
    const student = students.find(s => s.id === id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    
    student.lastActivity = activity;
    student.currentModule = module;
    student.lastLogin = new Date().toISOString();
    
    if (score !== undefined) {
      // Update average score
      const totalScore = student.avgScore * (student.modulesCompleted || 1);
      student.avgScore = Math.round((totalScore + score) / ((student.modulesCompleted || 1) + 1));
    }
    
    res.json({ success: true, student });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update student activity' });
  }
});

module.exports = router;
