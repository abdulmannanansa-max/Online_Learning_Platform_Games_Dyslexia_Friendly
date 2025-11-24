import React from 'react';
import { motion } from 'framer-motion';
import { Achievement } from '../store/useStore';

interface AchievementBadgeProps {
  achievement: Achievement;
}

const AchievementBadge: React.FC<AchievementBadgeProps> = ({ achievement }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="flex flex-col items-center p-4 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl border border-yellow-200"
    >
      <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center mb-3">
        <span className="text-2xl">{achievement.icon}</span>
      </div>
      <h4 className="font-semibold text-gray-900 text-center">{achievement.title}</h4>
    </motion.div>
  );
};

export default AchievementBadge;
