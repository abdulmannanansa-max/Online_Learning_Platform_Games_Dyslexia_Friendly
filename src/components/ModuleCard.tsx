import React from 'react';
import { motion } from 'framer-motion';
import { Module } from '../store/useStore';

interface ModuleCardProps {
  module: Module;
}

const ModuleCard: React.FC<ModuleCardProps> = ({ module }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
    >
      {/* Module Image */}
      <div className="h-32 bg-gradient-to-br from-edu-light-green to-edu-green relative">
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="absolute top-3 left-3">
          <span className="bg-black text-white text-xs px-2 py-1 rounded-full">
            {module.subject}
          </span>
        </div>
      </div>
      
      {/* Module Content */}
      <div className="p-4">
        <h4 className="font-bold text-gray-900 mb-2">{module.title}</h4>
        
        {/* Progress Bar */}
        <div className="mb-3">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Progress</span>
            <span>{module.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-edu-green h-2 rounded-full transition-all duration-300"
              style={{ width: `${module.progress}%` }}
            ></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ModuleCard;
