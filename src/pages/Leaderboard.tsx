import React from 'react';
import { motion } from 'framer-motion';
import { Crown } from 'lucide-react';
import useStore from '../store/useStore';

const Leaderboard: React.FC = () => {
  const { user } = useStore();

  // Mock leaderboard data
  const leaderboardData = [
    {
      id: '1',
      name: user.name,
      score: user.score,
      avatar: user.avatar,
      rank: 1
    },
    {
      id: '2',
      name: 'Priya',
      score: 95,
      avatar: '/api/placeholder/40/40',
      rank: 2
    },
    {
      id: '3',
      name: 'Carlos',
      score: 88,
      avatar: '/api/placeholder/40/40',
      rank: 3
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Leaderboard</h1>
      </motion.div>

      {/* Local Leaderboard Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="card"
      >
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Local Leaderboard</h2>
          <p className="text-gray-600">
            See how you rank among your peers. Scores are stored on this device.
          </p>
        </div>

        {/* Leaderboard Entries */}
        <div className="space-y-4">
          {leaderboardData.map((entry, index) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className={`flex items-center p-4 rounded-xl ${
                entry.rank === 1 
                  ? 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-2 border-yellow-200' 
                  : 'bg-gray-50 border border-gray-200'
              }`}
            >
              {/* Rank and Crown */}
              <div className="flex items-center space-x-3 mr-4">
                {entry.rank === 1 ? (
                  <Crown className="w-6 h-6 text-yellow-500" />
                ) : (
                  <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-gray-600">{entry.rank}</span>
                  </div>
                )}
              </div>

              {/* Avatar */}
              <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center mr-4">
                <span className="text-lg font-medium text-gray-600">
                  {entry.name.charAt(0)}
                </span>
              </div>

              {/* Name */}
              <div className="flex-1">
                <div className="font-semibold text-gray-900">{entry.name}</div>
                {entry.rank === 1 && (
                  <div className="text-sm text-yellow-600 font-medium">Champion!</div>
                )}
              </div>

              {/* Score Bar */}
              <div className="flex-1 max-w-xs">
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full transition-all duration-500 ${
                      entry.rank === 1 ? 'bg-gradient-to-r from-yellow-400 to-yellow-500' : 'bg-edu-green'
                    }`}
                    style={{ width: `${entry.score}%` }}
                  ></div>
                </div>
              </div>

              {/* Score */}
              <div className="ml-4">
                <span className="text-2xl font-bold text-gray-900">{entry.score}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievement Message */}
        {user.score === 100 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-6 p-4 bg-gradient-to-r from-edu-green to-edu-dark-green rounded-xl text-white text-center"
          >
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Crown className="w-6 h-6" />
              <span className="text-xl font-bold">Perfect Score!</span>
            </div>
            <p className="text-edu-light-green">
              You've achieved the highest possible score! Keep up the excellent work! 🌟
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default Leaderboard;
