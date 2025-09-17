import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Filter, 
  Calendar, 
  BarChart3, 
  AlertTriangle, 
  Users, 
  Eye,
  Layers,
  Zap,
  TrendingUp
} from 'lucide-react';
import AnimatedCard from '../components/AnimatedCard';

const Dashboard = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [timeRange, setTimeRange] = useState('24h');

  const recentReports = [
    {
      id: 1,
      type: 'High Waves',
      location: 'Marina Beach, Chennai',
      time: '2 hours ago',
      severity: 'high',
      verified: true,
      reports: 12
    },
    {
      id: 2,
      type: 'Coastal Flooding',
      location: 'Digha Beach, West Bengal',
      time: '4 hours ago',
      severity: 'medium',
      verified: false,
      reports: 7
    },
    {
      id: 3,
      type: 'Storm Surge',
      location: 'Puri Beach, Odisha',
      time: '6 hours ago',
      severity: 'critical',
      verified: true,
      reports: 28
    }
  ];

  const socialMediaUpdates = [
    {
      id: 1,
      platform: 'Twitter',
      content: 'High waves observed at Marina Beach. Stay away from the shore! #OceanSafety',
      timestamp: '15 mins ago',
      engagement: 145
    },
    {
      id: 2,
      platform: 'YouTube',
      content: 'Emergency evacuation procedures - Coastal flooding preparedness',
      timestamp: '1 hour ago',
      engagement: 2340
    },
    {
      id: 3,
      platform: 'Facebook',
      content: 'Community alert: Abnormal tide levels reported near Vizag port',
      timestamp: '2 hours ago',
      engagement: 89
    }
  ];

  const stats = [
    { label: 'Active Reports', value: 47, change: '+12%', color: 'text-orange-400' },
    { label: 'Verified Alerts', value: 23, change: '+8%', color: 'text-green-400' },
    { label: 'Social Mentions', value: 1284, change: '+45%', color: 'text-blue-400' },
    { label: 'Response Teams', value: 8, change: '+2', color: 'text-purple-400' }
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
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-teal-200 bg-clip-text text-transparent">
            Ocean Safety Dashboard
          </h1>
          <p className="text-xl text-gray-300">
            Real-time monitoring of ocean hazards and community reports
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <AnimatedCard key={stat.label} delay={index * 0.1}>
              <div className="text-center">
                <div className={`text-3xl font-bold ${stat.color} mb-2`}>
                  {stat.value.toLocaleString()}
                </div>
                <div className="text-gray-300 text-sm mb-1">{stat.label}</div>
                <div className="text-green-400 text-xs">{stat.change}</div>
              </div>
            </AnimatedCard>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Map Area */}
          <div className="lg:col-span-2">
            <AnimatedCard className="h-96 mb-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center">
                  <MapPin className="w-6 h-6 mr-3 text-teal-400" />
                  Interactive Map
                </h2>
                
                <div className="flex space-x-2">
                  <motion.button
                    className="flex items-center space-x-2 px-3 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Layers className="w-4 h-4" />
                    <span className="text-sm">Layers</span>
                  </motion.button>
                  
                  <motion.button
                    className="flex items-center space-x-2 px-3 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Filter className="w-4 h-4" />
                    <span className="text-sm">Filters</span>
                  </motion.button>
                </div>
              </div>

              {/* Simulated Map */}
              <div className="relative h-64 bg-gradient-to-br from-blue-900/50 to-teal-900/50 rounded-xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-teal-500/20"></div>
                
                {/* Animated Markers */}
                {[
                  { x: '30%', y: '40%', type: 'high', pulse: true },
                  { x: '60%', y: '20%', type: 'medium', pulse: false },
                  { x: '75%', y: '60%', type: 'critical', pulse: true },
                  { x: '45%', y: '75%', type: 'low', pulse: false }
                ].map((marker, index) => (
                  <motion.div
                    key={index}
                    className={`absolute w-4 h-4 rounded-full ${
                      marker.type === 'critical' ? 'bg-red-500' :
                      marker.type === 'high' ? 'bg-orange-500' :
                      marker.type === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ left: marker.x, top: marker.y }}
                    animate={marker.pulse ? {
                      scale: [1, 1.5, 1],
                      opacity: [0.8, 1, 0.8]
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                ))}

                {/* Hotspot Glow Effects */}
                <motion.div
                  className="absolute w-24 h-24 bg-red-500/30 rounded-full blur-xl"
                  style={{ left: '70%', top: '55%' }}
                  animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                
                <div className="absolute bottom-4 left-4 text-white text-sm">
                  <div className="bg-black/50 rounded-lg p-2">
                    Live Ocean Hazard Map
                  </div>
                </div>
              </div>
            </AnimatedCard>

            {/* Recent Reports */}
            <AnimatedCard>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white flex items-center">
                  <AlertTriangle className="w-5 h-5 mr-3 text-orange-400" />
                  Recent Reports
                </h3>
                
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="bg-white/10 border border-white/20 text-white rounded-lg px-3 py-2 text-sm focus:border-teal-400 focus:outline-none"
                >
                  <option value="1h">Last Hour</option>
                  <option value="24h">Last 24 Hours</option>
                  <option value="7d">Last 7 Days</option>
                </select>
              </div>

              <div className="space-y-4">
                {recentReports.map(report => (
                  <motion.div
                    key={report.id}
                    className="bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-colors cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-semibold text-white">{report.type}</h4>
                        <p className="text-gray-400 text-sm">{report.location}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {report.verified && (
                          <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded-full text-xs">
                            Verified
                          </span>
                        )}
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          report.severity === 'critical' ? 'bg-red-500/20 text-red-400' :
                          report.severity === 'high' ? 'bg-orange-500/20 text-orange-400' :
                          'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {report.severity}
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-sm text-gray-400">
                      <span>{report.time}</span>
                      <span>{report.reports} reports</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatedCard>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Social Media Feed */}
            <AnimatedCard>
              <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                <TrendingUp className="w-5 h-5 mr-3 text-blue-400" />
                Social Media Stream
              </h3>

              <div className="space-y-4">
                {socialMediaUpdates.map(update => (
                  <motion.div
                    key={update.id}
                    className="bg-white/5 rounded-lg p-3 hover:bg-white/10 transition-colors"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-xs font-medium px-2 py-1 rounded ${
                        update.platform === 'Twitter' ? 'bg-blue-500/20 text-blue-400' :
                        update.platform === 'YouTube' ? 'bg-red-500/20 text-red-400' :
                        'bg-indigo-500/20 text-indigo-400'
                      }`}>
                        {update.platform}
                      </span>
                      <span className="text-xs text-gray-400">{update.timestamp}</span>
                    </div>
                    <p className="text-gray-300 text-sm mb-2">{update.content}</p>
                    <div className="text-xs text-gray-400">
                      {update.engagement} engagements
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatedCard>

            {/* Quick Actions */}
            <AnimatedCard>
              <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                <Zap className="w-5 h-5 mr-3 text-yellow-400" />
                Quick Actions
              </h3>

              <div className="space-y-3">
                <motion.button
                  className="w-full text-left px-4 py-3 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="font-semibold">Emergency Alert</div>
                  <div className="text-sm opacity-80">Broadcast critical warning</div>
                </motion.button>

                <motion.button
                  className="w-full text-left px-4 py-3 bg-orange-500/20 hover:bg-orange-500/30 text-orange-400 rounded-lg transition-colors"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="font-semibold">Deploy Response Team</div>
                  <div className="text-sm opacity-80">Mobilize emergency units</div>
                </motion.button>

                <motion.button
                  className="w-full text-left px-4 py-3 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-colors"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="font-semibold">Update Forecast</div>
                  <div className="text-sm opacity-80">Refresh weather data</div>
                </motion.button>

                <motion.button
                  className="w-full text-left px-4 py-3 bg-green-500/20 hover:bg-green-500/30 text-green-400 rounded-lg transition-colors"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="font-semibold">Community Alert</div>
                  <div className="text-sm opacity-80">Notify coastal areas</div>
                </motion.button>
              </div>
            </AnimatedCard>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;