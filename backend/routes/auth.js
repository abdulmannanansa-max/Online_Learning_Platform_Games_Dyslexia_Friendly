const express = require('express');
const router = express.Router();

// Mock user database
const users = [
  {
    id: 'user-01',
    name: 'A.M.',
    email: 'student@eduquest.com',
    password: 'hashedpassword', // In real app, this would be hashed
    role: 'student',
    avatar: '/api/placeholder/40/40',
    createdAt: new Date().toISOString()
  },
  {
    id: 'teacher-01',
    name: 'Dr. Smith',
    email: 'teacher@eduquest.com',
    password: 'hashedpassword',
    role: 'teacher',
    avatar: '/api/placeholder/40/40',
    createdAt: new Date().toISOString()
  }
];

// Register new user
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role = 'student' } = req.body;
    
    // Check if user already exists
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }
    
    // Create new user
    const newUser = {
      id: `user-${Date.now()}`,
      name,
      email,
      password: password, // In real app, hash this
      role,
      avatar: '/api/placeholder/40/40',
      createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    
    // Remove password from response
    const { password: _, ...userResponse } = newUser;
    
    res.status(201).json({
      success: true,
      user: userResponse,
      message: 'User registered successfully'
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to register user' });
  }
});

// Login user
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Find user
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // Check password (in real app, compare hashed passwords)
    if (user.password !== password) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // Remove password from response
    const { password: _, ...userResponse } = user;
    
    // In a real app, generate JWT token
    const token = `mock-jwt-token-${user.id}`;
    
    res.json({
      success: true,
      user: userResponse,
      token,
      message: 'Login successful'
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to login' });
  }
});

// Logout user
router.post('/logout', async (req, res) => {
  try {
    // In a real app, invalidate the JWT token
    res.json({
      success: true,
      message: 'Logout successful'
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to logout' });
  }
});

// Get current user
router.get('/me', async (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    // In a real app, verify JWT token
    const userId = token.replace('mock-jwt-token-', '');
    const user = users.find(u => u.id === userId);
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid token' });
    }
    
    const { password: _, ...userResponse } = user;
    
    res.json({
      success: true,
      user: userResponse
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get user' });
  }
});

// Change password
router.put('/change-password', async (req, res) => {
  try {
    const { userId, currentPassword, newPassword } = req.body;
    
    const user = users.find(u => u.id === userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Check current password
    if (user.password !== currentPassword) {
      return res.status(401).json({ error: 'Current password is incorrect' });
    }
    
    // Update password
    user.password = newPassword; // In real app, hash this
    
    res.json({
      success: true,
      message: 'Password changed successfully'
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to change password' });
  }
});

module.exports = router;
