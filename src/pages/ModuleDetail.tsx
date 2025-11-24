import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Brain, Gamepad2, Play, Clock, Star } from 'lucide-react';

const ModuleDetail: React.FC = () => {
  const { subject } = useParams<{ subject: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'learn' | 'quiz' | 'play'>('learn');

  const moduleData = {
    physics: {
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
      ]
    },
    chemistry: {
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
      ]
    },
    biology: {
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
      ]
    },
    mathematics: {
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
      ]
    }
  };

  const currentModule = moduleData[subject as keyof typeof moduleData];

  if (!currentModule) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Module Not Found</h2>
        <button onClick={() => navigate('/modules')} className="btn-primary">
          Back to Modules
        </button>
      </div>
    );
  }

  const tabs = [
    { id: 'learn', label: 'Learn', icon: BookOpen, color: 'bg-blue-500' },
    { id: 'quiz', label: 'Quiz', icon: Brain, color: 'bg-purple-500' },
    { id: 'play', label: 'Play', icon: Gamepad2, color: 'bg-green-500' }
  ];

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => navigate('/modules')}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Modules</span>
      </motion.button>

      {/* Module Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`bg-gradient-to-r ${currentModule.color} rounded-2xl p-8 text-white`}
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-4">
              <span className="bg-white bg-opacity-20 text-white text-sm px-3 py-1 rounded-full">
                {currentModule.subject}
              </span>
              <span className="bg-white bg-opacity-20 text-white text-sm px-3 py-1 rounded-full">
                {currentModule.difficulty}
              </span>
            </div>
            <h1 className="text-3xl font-bold mb-4">{currentModule.title}</h1>
            <p className="text-white text-opacity-90 text-lg mb-6">{currentModule.description}</p>
            
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>{currentModule.duration}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5" />
                <span>{currentModule.rating}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Learning Options Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="card"
      >
        <div className="flex space-x-1 mb-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'learn' | 'quiz' | 'play')}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? `${tab.color} text-white shadow-lg` 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="min-h-96">
          {activeTab === 'learn' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h3 className="text-xl font-bold text-gray-900">Learning Topics</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentModule.topics.map((topic, index) => (
                  <div key={index} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <div className="w-8 h-8 bg-edu-green rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <span className="font-medium text-gray-900">{topic}</span>
                  </div>
                ))}
              </div>
              <button className="w-full btn-primary flex items-center justify-center space-x-2">
                <Play className="w-4 h-4" />
                <span>Start Learning</span>
              </button>
              {subject === 'mathematics' && (
                <button
                  onClick={() => navigate(`/game?module=mathematics&mode=game`)}
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                >
                  <Gamepad2 className="w-4 h-4" />
                  <span>Play Math Shooter</span>
                </button>
              )}
            </motion.div>
          )}

          {activeTab === 'quiz' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h3 className="text-xl font-bold text-gray-900">Test Your Knowledge</h3>
              <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-6">
                <div className="text-center">
                  <Brain className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Ready for the Challenge?</h4>
                  <p className="text-gray-600 mb-4">
                    Test your understanding with interactive quizzes and earn points!
                  </p>
                  <div className="flex justify-center space-x-4 text-sm text-gray-600">
                    <span>• 10 Questions</span>
                    <span>• 15 Minutes</span>
                    <span>• Multiple Choice</span>
                  </div>
                </div>
              </div>
              <button className="w-full bg-purple-500 hover:bg-purple-600 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                <Brain className="w-4 h-4" />
                <span>Start Quiz</span>
              </button>
            </motion.div>
          )}

          {activeTab === 'play' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h3 className="text-xl font-bold text-gray-900">Gamified Learning</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6">
                  <Gamepad2 className="w-8 h-8 text-green-500 mb-4" />
                  <h4 className="font-semibold text-gray-900 mb-2">Interactive Simulations</h4>
                  <p className="text-gray-600 text-sm mb-4">
                    Hands-on experiments and virtual labs to reinforce learning.
                  </p>
                  <button className="w-full bg-green-500 hover:bg-green-600 text-white text-sm py-2 px-4 rounded-lg transition-colors">
                    Launch Simulation
                  </button>
                </div>
                
                <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-6">
                  <Star className="w-8 h-8 text-yellow-500 mb-4" />
                  <h4 className="font-semibold text-gray-900 mb-2">Achievement Games</h4>
                  <p className="text-gray-600 text-sm mb-4">
                    Complete challenges and unlock achievements as you learn.
                  </p>
                  <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white text-sm py-2 px-4 rounded-lg transition-colors">
                    Start Game
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default ModuleDetail;
