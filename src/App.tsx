import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Modules from './pages/Modules';
import TeacherPortal from './pages/TeacherPortal';
import Leaderboard from './pages/Leaderboard';
import ModuleDetail from './pages/ModuleDetail';
import Game from './pages/Game';
import { ScholarsModeProvider } from './contexts/ScholarsModeContext';

function App() {
  return (
    <ScholarsModeProvider>
      <Router>
        <div className="App">
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/modules" element={<Modules />} />
              <Route path="/modules/:subject" element={<ModuleDetail />} />
              <Route path="/teacher-portal" element={<TeacherPortal />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/game" element={<Game />} />
            </Routes>
          </Layout>
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#10B981',
                color: '#fff',
              },
            }}
          />
        </div>
      </Router>
    </ScholarsModeProvider>
  );
}

export default App;
