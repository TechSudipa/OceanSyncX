import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  Award, 
  Star, 
  Trophy, 
  Target,
  Shield,
  TrendingUp,
  Medal,
  Crown,
  Gift,
  BookOpen,
  Video
} from 'lucide-react';
import AnimatedCard from '../components/AnimatedCard';

const Community = () => {
  const [activeTab, setActiveTab] = useState('leaderboard');

  const topContributors = [
    { 
      rank: 1, 
      name: 'Priya Sharma', 
      location: 'Chennai', 
      reports: 89, 
      accuracy: 96, 
      level: 'Ocean Guardian',
      avatar: '👩‍🦱',
      badges: ['🌊', '🏆', '⭐', '🎯']
    },
    { 
      rank: 2, 
      name: 'Rajesh Kumar', 
      location: 'Mumbai', 
      reports: 74, 
      accuracy: 94, 
      level: 'Wave Watcher',
      avatar: '👨‍💼',
      badges: ['🌊', '🏆', '⭐']
    },
    { 
      rank: 3, 
      name: 'Anjali Nair', 
      location: 'Kochi', 
      reports: 67, 
      accuracy: 98, 
      level: 'Coastal Hero',
      avatar: '👩‍💻',
      badges: ['🌊', '🏆', '🎯']
    }
  ];

  const achievements = [
    { 
      title: 'First Reporter', 
      description: 'Submit your first hazard report',
      icon: '🎯',
      progress: 100,
      unlocked: true
    },
    { 
      title: 'Accuracy Expert', 
      description: 'Maintain 95%+ accuracy for 30 days',
      icon: '🎖️',
      progress: 85,
      unlocked: false
    },
    { 
      title: 'Community Leader', 
      description: 'Help verify 50 community reports',
      icon: '👑',
      progress: 60,
      unlocked: false
    },
    { 
      title: 'Life Saver', 
      description: 'Report critical hazards that save lives',
      icon: '💙',
      progress: 100,
      unlocked: true
    },
    { 
      title: 'Ocean Guardian', 
      description: 'Complete 100 verified reports',
      icon: '🛡️',
      progress: 75,
      unlocked: false
    },
    { 
      title: 'Social Advocate', 
      description: 'Share safety content 25 times',
      icon: '📢',
      progress: 45,
      unlocked: false
    }
  ];

  const safetyResources = [
    {
      title: 'Tsunami Safety Guide',
      type: 'Interactive Guide',
      icon: BookOpen,
      color: 'from-blue-500 to-teal-500',
      duration: '10 min read',
      completed: false
    },
    {
      title: 'Storm Surge Preparedness',
      type: 'Video Tutorial',
      icon: Video,
      color: 'from-purple-500 to-pink-500',
      duration: '15 min watch',
      completed: true
    },
    {
      title: 'Coastal Flooding Response',
      type: 'Emergency Protocol',
      icon: Shield,
      color: 'from-orange-500 to-red-500',
      duration: '8 min read',
      completed: false
    },
    {
      title: 'Community Alert Systems',
      type: 'Technology Guide',
      icon: Target,
      color: 'from-green-500 to-emerald-500',
      duration: '12 min read',
      completed: true
    }
  ];

  const communityStats = [
    { label: 'Active Members', value: '12,847', change: '+234', icon: Users },
    { label: 'Reports This Month', value: '3,456', change: '+15%', icon: TrendingUp },
    { label: 'Lives Saved', value: '15,234', change: '+89', icon: Shield },
    { label: 'Accuracy Rate', value: '96.7%', change: '+0.3%', icon: Target }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-24 pb-20"
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-teal-200 bg-clip-text text-transparent">
            Community Hub
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Join thousands of coastal guardians protecting communities through collaborative ocean safety reporting
          </p>
        </motion.div>

        {/* Community Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {communityStats.map((stat, index) => (
            <AnimatedCard key={stat.label} delay={index * 0.1}>
              <div className="text-center">
                <stat.icon className="w-8 h-8 text-teal-400 mx-auto mb-3" />
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-300 text-sm mb-1">{stat.label}</div>
                <div className="text-green-400 text-xs">{stat.change}</div>
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2 flex space-x-2">
            {[
              { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
              { id: 'achievements', label: 'Achievements', icon: Award },
              { id: 'resources', label: 'Safety Resources', icon: BookOpen }
            ].map(tab => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-teal-500 text-white shadow-lg'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <tab.icon className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'leaderboard' && (
            <motion.div
              key="leaderboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto"
            >
              <AnimatedCard>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-bold text-white flex items-center">
                    <Trophy className="w-6 h-6 mr-3 text-yellow-400" />
                    Top Contributors This Month
                  </h2>
                  
                  <div className="flex space-x-2">
                    <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-sm">
                      Monthly Leaderboard
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  {topContributors.map((contributor, index) => (
                    <motion.div
                      key={contributor.rank}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`relative bg-gradient-to-r p-6 rounded-2xl border ${
                        contributor.rank === 1
                          ? 'from-yellow-500/20 to-orange-500/20 border-yellow-500/30'
                          : contributor.rank === 2
                          ? 'from-gray-400/20 to-gray-600/20 border-gray-400/30'
                          : contributor.rank === 3
                          ? 'from-orange-600/20 to-yellow-600/20 border-orange-500/30'
                          : 'from-white/5 to-white/10 border-white/10'
                      }`}
                    >
                      <div className="flex items-center space-x-6">
                        <div className="relative">
                          <div className={`text-4xl ${
                            contributor.rank === 1 ? 'text-6xl' : contributor.rank === 2 ? 'text-5xl' : 'text-4xl'
                          }`}>
                            {contributor.avatar}
                          </div>
                          <div className={`absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                            contributor.rank === 1 ? 'bg-yellow-500' :
                            contributor.rank === 2 ? 'bg-gray-400' : 'bg-orange-500'
                          }`}>
                            {contributor.rank}
                          </div>
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-xl font-bold text-white">{contributor.name}</h3>
                            <div className="flex space-x-1">
                              {contributor.badges.map((badge, i) => (
                                <span key={i} className="text-lg">{badge}</span>
                              ))}
                            </div>
                          </div>
                          
                          <p className="text-gray-300 mb-3">{contributor.location}</p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex space-x-6">
                              <div>
                                <span className="text-teal-400 text-2xl font-bold">{contributor.reports}</span>
                                <p className="text-gray-400 text-sm">Reports</p>
                              </div>
                              <div>
                                <span className="text-green-400 text-2xl font-bold">{contributor.accuracy}%</span>
                                <p className="text-gray-400 text-sm">Accuracy</p>
                              </div>
                            </div>
                            
                            <div className="text-right">
                              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                contributor.rank === 1 ? 'bg-yellow-500/20 text-yellow-400' :
                                contributor.rank === 2 ? 'bg-gray-400/20 text-gray-300' :
                                'bg-orange-500/20 text-orange-400'
                              }`}>
                                {contributor.level}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-8 text-center">
                  <motion.button
                    className="px-8 py-3 bg-gradient-to-r from-teal-500 to-blue-500 text-white font-semibold rounded-xl hover:from-teal-600 hover:to-blue-600 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Full Rankings
                  </motion.button>
                </div>
              </AnimatedCard>
            </motion.div>
          )}

          {activeTab === 'achievements' && (
            <motion.div
              key="achievements"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-6xl mx-auto"
            >
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {achievements.map((achievement, index) => (
                  <AnimatedCard key={achievement.title} delay={index * 0.1}>
                    <div className={`relative p-6 rounded-2xl border-2 transition-all duration-300 ${
                      achievement.unlocked
                        ? 'border-teal-400 bg-teal-500/10'
                        : 'border-gray-600 bg-gray-800/20'
                    }`}>
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-4xl">{achievement.icon}</div>
                        {achievement.unlocked && (
                          <motion.div
                            className="bg-teal-500 text-white px-2 py-1 rounded-full text-xs font-bold"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.3 }}
                          >
                            UNLOCKED
                          </motion.div>
                        )}
                      </div>
                      
                      <h3 className={`text-lg font-bold mb-2 ${
                        achievement.unlocked ? 'text-white' : 'text-gray-400'
                      }`}>
                        {achievement.title}
                      </h3>
                      
                      <p className={`text-sm mb-4 ${
                        achievement.unlocked ? 'text-gray-300' : 'text-gray-500'
                      }`}>
                        {achievement.description}
                      </p>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className={achievement.unlocked ? 'text-teal-400' : 'text-gray-400'}>
                            Progress
                          </span>
                          <span className={achievement.unlocked ? 'text-teal-400' : 'text-gray-400'}>
                            {achievement.progress}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <motion.div
                            className={`h-2 rounded-full ${
                              achievement.unlocked ? 'bg-teal-500' : 'bg-gray-600'
                            }`}
                            initial={{ width: 0 }}
                            animate={{ width: `${achievement.progress}%` }}
                            transition={{ duration: 1, delay: index * 0.1 }}
                          />
                        </div>
                      </div>
                    </div>
                  </AnimatedCard>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'resources' && (
            <motion.div
              key="resources"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-6xl mx-auto"
            >
              <div className="grid md:grid-cols-2 gap-8">
                {safetyResources.map((resource, index) => (
                  <AnimatedCard key={resource.title} delay={index * 0.1}>
                    <div className="group cursor-pointer">
                      <div className={`w-full h-40 bg-gradient-to-r ${resource.color} rounded-2xl mb-4 flex items-center justify-center relative overflow-hidden`}>
                        <resource.icon className="w-16 h-16 text-white/90 group-hover:scale-110 transition-transform duration-300" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                        {resource.completed && (
                          <div className="absolute top-4 right-4 bg-green-500 text-white p-2 rounded-full">
                            <Star className="w-4 h-4" />
                          </div>
                        )}
                      </div>
                      
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-xl font-bold text-white group-hover:text-teal-300 transition-colors">
                            {resource.title}
                          </h3>
                          <span className="text-gray-400 text-sm">{resource.duration}</span>
                        </div>
                        
                        <p className="text-teal-400 text-sm mb-3">{resource.type}</p>
                        
                        <div className="flex items-center justify-between">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            resource.completed 
                              ? 'bg-green-500/20 text-green-400' 
                              : 'bg-blue-500/20 text-blue-400'
                          }`}>
                            {resource.completed ? 'Completed' : 'Start Learning'}
                          </span>
                          
                          <motion.div
                            className="text-teal-400 opacity-0 group-hover:opacity-100 transition-opacity"
                            whileHover={{ scale: 1.1 }}
                          >
                            <span className="text-sm">Click to {resource.completed ? 'review' : 'learn'} →</span>
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </AnimatedCard>
                ))}
              </div>
              
              <div className="mt-12 text-center">
                <motion.div
                  className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl p-8 border border-blue-400/20"
                  whileHover={{ scale: 1.02 }}
                >
                  <Gift className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-4">Educational Rewards Program</h3>
                  <p className="text-gray-300 mb-6">
                    Complete safety resources to earn exclusive badges, unlock advanced reporting tools, 
                    and gain recognition as a certified Ocean Safety Expert.
                  </p>
                  <motion.button
                    className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Learn More About Rewards
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Community;