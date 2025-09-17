import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  MessageSquare, 
  Heart,
  Eye,
  Calendar,
  Filter
} from 'lucide-react';
import AnimatedCard from '../components/AnimatedCard';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('sentiment');

  // Chart Data
  const sentimentData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Positive',
        data: [65, 59, 80, 81, 56, 55, 70],
        borderColor: '#10B981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4
      },
      {
        label: 'Negative',
        data: [28, 48, 40, 19, 86, 27, 35],
        borderColor: '#EF4444',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        tension: 0.4
      },
      {
        label: 'Neutral',
        data: [18, 28, 35, 45, 30, 25, 40],
        borderColor: '#F59E0B',
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        tension: 0.4
      }
    ]
  };

  const hazardReportsData = {
    labels: ['Tsunami', 'High Waves', 'Storm Surge', 'Flooding', 'Abnormal Tide', 'Coastal Damage'],
    datasets: [
      {
        label: 'Reports This Week',
        data: [12, 89, 34, 67, 23, 45],
        backgroundColor: [
          'rgba(239, 68, 68, 0.7)',
          'rgba(59, 130, 246, 0.7)',
          'rgba(139, 92, 246, 0.7)',
          'rgba(16, 185, 129, 0.7)',
          'rgba(245, 158, 11, 0.7)',
          'rgba(236, 72, 153, 0.7)'
        ],
        borderColor: [
          '#EF4444',
          '#3B82F6',
          '#8B5CF6',
          '#10B981',
          '#F59E0B',
          '#EC4899'
        ],
        borderWidth: 2
      }
    ]
  };

  const engagementData = {
    labels: ['Reports', 'Social Media', 'Verified Alerts', 'Community Posts'],
    datasets: [
      {
        data: [45, 25, 20, 10],
        backgroundColor: [
          '#3B82F6',
          '#10B981',
          '#F59E0B',
          '#8B5CF6'
        ],
        borderWidth: 0
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: '#E5E7EB'
        }
      }
    },
    scales: {
      x: {
        ticks: {
          color: '#9CA3AF'
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        }
      },
      y: {
        ticks: {
          color: '#9CA3AF'
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        }
      }
    }
  };

  const keyMetrics = [
    { label: 'Total Reports', value: 2847, change: '+12.5%', icon: BarChart3, color: 'text-blue-400' },
    { label: 'Sentiment Score', value: 7.8, change: '+0.3', icon: Heart, color: 'text-green-400' },
    { label: 'Engagement Rate', value: '68%', change: '+5.2%', icon: TrendingUp, color: 'text-purple-400' },
    { label: 'Response Time', value: '4.2m', change: '-0.8m', icon: MessageSquare, color: 'text-orange-400' }
  ];

  const trendingKeywords = [
    { word: 'tsunami', mentions: 234, sentiment: 'negative' },
    { word: 'safety', mentions: 189, sentiment: 'positive' },
    { word: 'evacuation', mentions: 156, sentiment: 'neutral' },
    { word: 'warning', mentions: 145, sentiment: 'negative' },
    { word: 'rescue', mentions: 123, sentiment: 'positive' },
    { word: 'flooding', mentions: 98, sentiment: 'negative' },
    { word: 'alert', mentions: 87, sentiment: 'neutral' },
    { word: 'community', mentions: 76, sentiment: 'positive' }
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
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-teal-200 bg-clip-text text-transparent">
                Analytics & Insights
              </h1>
              <p className="text-xl text-gray-300">
                Data-driven ocean safety intelligence and social media monitoring
              </p>
            </div>
            
            <div className="flex space-x-4 mt-4 md:mt-0">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="bg-white/10 border border-white/20 text-white rounded-xl px-4 py-2 focus:border-teal-400 focus:outline-none"
              >
                <option value="24h">Last 24 Hours</option>
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 3 Months</option>
              </select>
              
              <motion.button
                className="flex items-center space-x-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl border border-white/20 transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                <Filter className="w-4 h-4" />
                <span>Filters</span>
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {keyMetrics.map((metric, index) => (
            <AnimatedCard key={metric.label} delay={index * 0.1}>
              <div className="flex items-center justify-between">
                <div>
                  <div className={`text-2xl font-bold ${metric.color} mb-1`}>
                    {metric.value}
                  </div>
                  <div className="text-gray-300 text-sm">{metric.label}</div>
                  <div className="text-green-400 text-xs mt-1">{metric.change}</div>
                </div>
                <metric.icon className={`w-8 h-8 ${metric.color}`} />
              </div>
            </AnimatedCard>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Charts */}
          <div className="lg:col-span-2 space-y-8">
            {/* Sentiment Analysis */}
            <AnimatedCard>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center">
                  <Heart className="w-6 h-6 mr-3 text-pink-400" />
                  Sentiment Analysis
                </h2>
                <div className="flex space-x-2">
                  {['sentiment', 'mentions', 'engagement'].map(metric => (
                    <button
                      key={metric}
                      onClick={() => setSelectedMetric(metric)}
                      className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                        selectedMetric === metric
                          ? 'bg-teal-500 text-white'
                          : 'bg-white/10 text-gray-300 hover:bg-white/20'
                      }`}
                    >
                      {metric.charAt(0).toUpperCase() + metric.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="h-64">
                <Line data={sentimentData} options={chartOptions} />
              </div>
            </AnimatedCard>

            {/* Hazard Reports Distribution */}
            <AnimatedCard>
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <BarChart3 className="w-6 h-6 mr-3 text-blue-400" />
                Hazard Reports by Type
              </h2>
              <div className="h-64">
                <Bar data={hazardReportsData} options={chartOptions} />
              </div>
            </AnimatedCard>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Engagement Overview */}
            <AnimatedCard>
              <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                <Eye className="w-5 h-5 mr-3 text-green-400" />
                Engagement Overview
              </h3>
              <div className="h-48">
                <Doughnut 
                  data={engagementData} 
                  options={{
                    responsive: true,
                    plugins: {
                      legend: {
                        position: 'bottom',
                        labels: {
                          color: '#E5E7EB',
                          font: {
                            size: 12
                          }
                        }
                      }
                    }
                  }} 
                />
              </div>
            </AnimatedCard>

            {/* Trending Keywords */}
            <AnimatedCard>
              <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                <TrendingUp className="w-5 h-5 mr-3 text-purple-400" />
                Trending Keywords
              </h3>
              <div className="space-y-3">
                {trendingKeywords.map((keyword, index) => (
                  <motion.div
                    key={keyword.word}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between bg-white/5 rounded-lg p-3 hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-white font-medium">#{keyword.word}</span>
                      <span className={`w-2 h-2 rounded-full ${
                        keyword.sentiment === 'positive' ? 'bg-green-400' :
                        keyword.sentiment === 'negative' ? 'bg-red-400' :
                        'bg-yellow-400'
                      }`} />
                    </div>
                    <span className="text-gray-400 text-sm">{keyword.mentions}</span>
                  </motion.div>
                ))}
              </div>
              
              <motion.div
                className="mt-6 p-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl border border-blue-400/20"
                whileHover={{ scale: 1.02 }}
              >
                <h4 className="text-white font-semibold mb-2">AI Insights</h4>
                <p className="text-gray-300 text-sm">
                  Sentiment has improved by 15% this week, with "safety" and "rescue" keywords showing 
                  increased positive engagement. Consider amplifying community success stories.
                </p>
              </motion.div>
            </AnimatedCard>

            {/* Real-time Alerts */}
            <AnimatedCard>
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <Calendar className="w-5 h-5 mr-3 text-orange-400" />
                Real-time Alerts
              </h3>
              <div className="space-y-3">
                <motion.div
                  className="bg-red-500/20 border-l-4 border-red-500 p-3 rounded"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div className="text-red-400 font-semibold text-sm">High Priority</div>
                  <div className="text-white text-sm">Unusual wave pattern detected - Kanyakumari</div>
                  <div className="text-gray-400 text-xs mt-1">2 minutes ago</div>
                </motion.div>
                
                <motion.div
                  className="bg-yellow-500/20 border-l-4 border-yellow-500 p-3 rounded"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  <div className="text-yellow-400 font-semibold text-sm">Medium Priority</div>
                  <div className="text-white text-sm">Storm surge forecast update</div>
                  <div className="text-gray-400 text-xs mt-1">15 minutes ago</div>
                </motion.div>
                
                <motion.div
                  className="bg-blue-500/20 border-l-4 border-blue-500 p-3 rounded"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="text-blue-400 font-semibold text-sm">Information</div>
                  <div className="text-white text-sm">Weather system monitoring active</div>
                  <div className="text-gray-400 text-xs mt-1">1 hour ago</div>
                </motion.div>
              </div>
            </AnimatedCard>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Analytics;