import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Star, BookOpen, Settings } from 'lucide-react';
import useStore from '../store/useStore';
import ModuleCard from '../components/ModuleCard';
import AchievementBadge from '../components/AchievementBadge';

const Dashboard: React.FC = () => {
  const { user } = useStore();

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-r from-edu-green to-edu-dark-green rounded-2xl p-8 text-white"
      >
        <h2 className="text-3xl font-bold mb-2">Welcome Back, {user.name}!</h2>
        <p className="text-edu-light-green text-lg">
          Ready to continue your learning adventure? Let's go!
        </p>
      </motion.div>

      {/* Learning Quest Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="card"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-edu-light-green rounded-xl flex items-center justify-center">
              <Lightbulb className="w-6 h-6 text-edu-green" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Your Learning Quest</h3>
              <p className="text-gray-600">Let our AI craft a learning path just for you.</p>
            </div>
          </div>
          <button className="btn-primary flex items-center space-x-2">
            <Settings className="w-4 h-4" />
            <span>Generate Path</span>
          </button>
        </div>
        
        <div className="mt-6 p-4 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
          <p className="text-center text-gray-600">
            Click "Generate Path" to start your personalized quest!
          </p>
        </div>
      </motion.div>

      {/* Achievements Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="card"
      >
        <div className="flex items-center space-x-2 mb-6">
          <Star className="w-5 h-5 text-yellow-500" />
          <h3 className="text-xl font-bold text-gray-900">My Achievements</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {user.achievements.map((achievement) => (
            <AchievementBadge key={achievement.id} achievement={achievement} />
          ))}
        </div>
      </motion.div>

      {/* My Modules Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="card"
      >
        <div className="flex items-center space-x-2 mb-6">
          <BookOpen className="w-5 h-5 text-edu-green" />
          <h3 className="text-xl font-bold text-gray-900">My Modules</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {user.modules.map((module) => (
            <ModuleCard key={module.id} module={module} />
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
