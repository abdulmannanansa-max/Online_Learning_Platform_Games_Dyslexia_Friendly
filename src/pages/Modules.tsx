import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Play } from 'lucide-react';

const Modules: React.FC = () => {
  const navigate = useNavigate();

  const stemModules = [
    {
      id: 'physics',
      title: 'Basics of Force and Motion',
      subject: 'Physics',
      description: 'Understand the fundamental concepts of force, motion, and energy in our daily lives.',
      image: '/api/placeholder/300/200',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'chemistry',
      title: 'Introduction to the Periodic Table',
      subject: 'Chemistry',
      description: 'Learn how to read the periodic table and understand chemical elements.',
      image: '/api/placeholder/300/200',
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'biology',
      title: 'The Basics of Cell Biology',
      subject: 'Biology',
      description: 'Explore the structure and function of cells, the basic units of life.',
      image: '/api/placeholder/300/200',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'mathematics',
      title: 'Introduction to Algebra',
      subject: 'Mathematics',
      description: 'Learn the basics of algebraic expressions and solve equations step by step.',
      image: '/api/placeholder/300/200',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const handleModuleClick = (moduleId: string) => {
    navigate(`/modules/${moduleId}`);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">STEM Modules</h1>
        <p className="text-gray-600 text-lg">
          Explore our collection of interactive modules. Choose one to begin your quest!
        </p>
      </motion.div>

      {/* Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stemModules.map((module, index) => (
          <motion.div
            key={module.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer"
            onClick={() => handleModuleClick(module.id)}
          >
            {/* Module Image */}
            <div className={`h-48 bg-gradient-to-br ${module.color} relative`}>
              <div className="absolute inset-0 bg-black bg-opacity-20"></div>
              <div className="absolute top-4 left-4">
                <span className="bg-black text-white text-sm px-3 py-1 rounded-full px-4 py-2">
                  {module.subject}
                </span>
              </div>
            </div>
            
            {/* Module Content */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">{module.title}</h3>
              <p className="text-gray-600 mb-4 line-clamp-2">{module.description}</p>
              
              <button
                className="w-full btn-primary flex items-center justify-center space-x-2"
              >
                <Play className="w-4 h-4" />
                <span>Start Learning</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Modules;
