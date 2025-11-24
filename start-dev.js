const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting EduQuest Development Environment...\n');

// Start backend server
console.log('📚 Starting Backend Server...');
const backend = spawn('node', ['server.js'], {
  cwd: path.join(__dirname, 'backend'),
  stdio: 'inherit',
  shell: true
});

// Start frontend development server
console.log('🎨 Starting Frontend Development Server...');
const frontend = spawn('npm', ['start'], {
  cwd: path.join(__dirname),
  stdio: 'inherit',
  shell: true
});

// Handle process termination
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down development servers...');
  backend.kill('SIGINT');
  frontend.kill('SIGINT');
  process.exit(0);
});

// Handle errors
backend.on('error', (err) => {
  console.error('❌ Backend error:', err);
});

frontend.on('error', (err) => {
  console.error('❌ Frontend error:', err);
});

console.log('✅ Development environment started!');
console.log('📱 Frontend: http://localhost:3000');
console.log('🔧 Backend: http://localhost:3001');
console.log('💡 Press Ctrl+C to stop all servers');
