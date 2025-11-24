const express = require('express');
const router = express.Router();

// Mock leaderboard data
const leaderboard = [
  {
    id: '1',
    name: 'A.M.',
    score: 100,
    avatar: '/api/placeholder/40/40',
    rank: 1,
    modulesCompleted: 5,
    timeSpent: 215,
    achievements: 8
  },
  {
    id: '2',
    name: 'Priya',
    score: 95,
    avatar: '/api/placeholder/40/40',
    rank: 2,
    modulesCompleted: 4,
    timeSpent: 230,
    achievements: 6
  },
  {
    id: '3',
    name: 'Carlos',
    score: 88,
    avatar: '/api/placeholder/40/40',
    rank: 3,
    modulesCompleted: 3,
    timeSpent: 110,
    achievements: 4
  },
  {
    id: '4',
    name: 'Sarah',
    score: 82,
    avatar: '/api/placeholder/40/40',
    rank: 4,
    modulesCompleted: 2,
    timeSpent: 95,
    achievements: 3
  },
  {
    id: '5',
    name: 'David',
    score: 75,
    avatar: '/api/placeholder/40/40',
    rank: 5,
    modulesCompleted: 2,
    timeSpent: 85,
    achievements: 2
  }
];

// Get leaderboard
router.get('/', async (req, res) => {
  try {
    const { type = 'local', limit = 10 } = req.query;
    
    let leaderboardData = leaderboard;
    
    if (type === 'global') {
      // In a real app, this would fetch from a global leaderboard
      leaderboardData = leaderboard.map((entry, index) => ({
        ...entry,
        rank: index + 1,
        score: entry.score + Math.floor(Math.random() * 20) // Add some variation
      }));
    }
    
    const limitedData = leaderboardData.slice(0, parseInt(limit));
    
    res.json({
      leaderboard: limitedData,
      type,
      total: leaderboardData.length,
      lastUpdated: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

// Get user's rank
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const userRank = leaderboard.find(entry => entry.id === userId);
    
    if (!userRank) {
      return res.status(404).json({ error: 'User not found in leaderboard' });
    }
    
    res.json({
      user: userRank,
      position: userRank.rank,
      totalParticipants: leaderboard.length
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user rank' });
  }
});

// Update user score
router.put('/user/:userId/score', async (req, res) => {
  try {
    const { userId } = req.params;
    const { score, moduleId, timeSpent } = req.body;
    
    const userIndex = leaderboard.findIndex(entry => entry.id === userId);
    
    if (userIndex === -1) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Update user score
    leaderboard[userIndex].score = Math.min(100, Math.max(0, score));
    if (timeSpent) {
      leaderboard[userIndex].timeSpent += timeSpent;
    }
    
    // Re-sort leaderboard
    leaderboard.sort((a, b) => b.score - a.score);
    
    // Update ranks
    leaderboard.forEach((entry, index) => {
      entry.rank = index + 1;
    });
    
    const updatedUser = leaderboard.find(entry => entry.id === userId);
    
    res.json({
      success: true,
      user: updatedUser,
      newRank: updatedUser.rank
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update user score' });
  }
});

// Get leaderboard statistics
router.get('/stats', async (req, res) => {
  try {
    const totalParticipants = leaderboard.length;
    const averageScore = Math.round(
      leaderboard.reduce((sum, entry) => sum + entry.score, 0) / totalParticipants
    );
    const topScore = Math.max(...leaderboard.map(entry => entry.score));
    const totalTimeSpent = leaderboard.reduce((sum, entry) => sum + entry.timeSpent, 0);
    
    res.json({
      totalParticipants,
      averageScore,
      topScore,
      totalTimeSpent,
      lastUpdated: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch leaderboard statistics' });
  }
});

module.exports = router;
