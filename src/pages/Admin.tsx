import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Eye, 
  FileText,
  Users,
  Settings,
  BarChart3,
  AlertTriangle,
  Camera,
  MapPin,
  Calendar,
  Lock
} from 'lucide-react';
import AnimatedCard from '../components/AnimatedCard';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('verification');
  const [selectedReport, setSelectedReport] = useState(null);

  const pendingReports = [
    {
      id: 1,
      type: 'High Waves',
      location: 'Marina Beach, Chennai',
      submittedBy: 'Priya Sharma',
      timestamp: '2 hours ago',
      severity: 'high',
      trustScore: 0.85,
      hasMedia: true,
      coordinates: { lat: 13.0487, lng: 80.2785 },
      description: 'Unusually high waves observed, approximately 4-5 meters height, causing water to splash onto the promenade.',
      status: 'pending'
    },
    {
      id: 2,
      type: 'Coastal Flooding',
      location: 'Digha Beach, West Bengal',
      submittedBy: 'Rajesh Kumar',
      timestamp: '4 hours ago',
      severity: 'medium',
      trustScore: 0.72,
      hasMedia: false,
      coordinates: { lat: 21.6263, lng: 87.5065 },
      description: 'Water level rising above normal, flooding the beach access road and nearby parking areas.',
      status: 'pending'
    },
    {
      id: 3,
      type: 'Storm Surge',
      location: 'Puri Beach, Odisha',
      submittedBy: 'Anjali Nair',
      timestamp: '6 hours ago',
      severity: 'critical',
      trustScore: 0.91,
      hasMedia: true,
      coordinates: { lat: 19.8135, lng: 85.8312 },
      description: 'Storm surge with strong winds, waves reaching 6+ meters, immediate evacuation recommended for coastal areas.',
      status: 'pending'
    }
  ];

  const verificationQueue = [
    { id: 1, reporter: 'User #2847', reports: 23, accuracy: 94, status: 'Trusted' },
    { id: 2, reporter: 'User #3152', reports: 8, accuracy: 67, status: 'Review' },
    { id: 3, reporter: 'User #2945', reports: 45, accuracy: 98, status: 'Expert' }
  ];

  const systemStats = [
    { label: 'Pending Reports', value: 23, change: '+5', icon: Clock, color: 'text-yellow-400' },
    { label: 'Verified Today', value: 47, change: '+12', icon: CheckCircle, color: 'text-green-400' },
    { label: 'Active Moderators', value: 8, change: '0', icon: Shield, color: 'text-blue-400' },
    { label: 'System Alerts', value: 3, change: '+1', icon: AlertTriangle, color: 'text-red-400' }
  ];

  const handleVerification = (reportId: number, action: 'approve' | 'reject') => {
    console.log(`${action} report ${reportId}`);
    // Handle verification logic
  };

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
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-teal-200 bg-clip-text text-transparent flex items-center">
                <Shield className="w-12 h-12 mr-4 text-teal-400" />
                Admin Dashboard
              </h1>
              <p className="text-xl text-gray-300">
                Moderate reports, verify content, and maintain system integrity
              </p>
            </div>
            
            <div className="bg-red-500/20 text-red-400 px-4 py-2 rounded-xl border border-red-500/30 flex items-center space-x-2">
              <Lock className="w-4 h-4" />
              <span className="text-sm font-medium">Restricted Access</span>
            </div>
          </div>
        </motion.div>

        {/* System Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {systemStats.map((stat, index) => (
            <AnimatedCard key={stat.label} delay={index * 0.1}>
              <div className="flex items-center justify-between">
                <div>
                  <div className={`text-2xl font-bold ${stat.color} mb-1`}>
                    {stat.value}
                  </div>
                  <div className="text-gray-300 text-sm">{stat.label}</div>
                  <div className={`text-xs mt-1 ${
                    stat.change.startsWith('+') ? 'text-green-400' : 
                    stat.change.startsWith('-') ? 'text-red-400' : 'text-gray-400'
                  }`}>
                    {stat.change !== '0' ? stat.change : 'No change'}
                  </div>
                </div>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2 flex space-x-2">
            {[
              { id: 'verification', label: 'Report Verification', icon: CheckCircle },
              { id: 'users', label: 'User Management', icon: Users },
              { id: 'analytics', label: 'System Analytics', icon: BarChart3 },
              { id: 'settings', label: 'Settings', icon: Settings }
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
        {activeTab === 'verification' && (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Pending Reports List */}
            <div className="lg:col-span-2">
              <AnimatedCard>
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                  <Clock className="w-6 h-6 mr-3 text-yellow-400" />
                  Pending Verification ({pendingReports.length})
                </h2>

                <div className="space-y-4">
                  {pendingReports.map(report => (
                    <motion.div
                      key={report.id}
                      className={`bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-colors cursor-pointer border-l-4 ${
                        report.severity === 'critical' ? 'border-red-500' :
                        report.severity === 'high' ? 'border-orange-500' :
                        'border-yellow-500'
                      }`}
                      onClick={() => setSelectedReport(report)}
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold text-white text-lg">{report.type}</h3>
                          <p className="text-gray-400 text-sm flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {report.location}
                          </p>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          {report.hasMedia && (
                            <Camera className="w-4 h-4 text-blue-400" />
                          )}
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            report.severity === 'critical' ? 'bg-red-500/20 text-red-400' :
                            report.severity === 'high' ? 'bg-orange-500/20 text-orange-400' :
                            'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {report.severity}
                          </span>
                        </div>
                      </div>

                      <p className="text-gray-300 text-sm mb-3 line-clamp-2">
                        {report.description}
                      </p>

                      <div className="flex justify-between items-center text-sm text-gray-400 mb-4">
                        <span>By {report.submittedBy} • {report.timestamp}</span>
                        <div className="flex items-center space-x-2">
                          <span>Trust Score:</span>
                          <div className={`font-medium ${
                            report.trustScore >= 0.8 ? 'text-green-400' :
                            report.trustScore >= 0.6 ? 'text-yellow-400' :
                            'text-red-400'
                          }`}>
                            {(report.trustScore * 100).toFixed(0)}%
                          </div>
                        </div>
                      </div>

                      <div className="flex space-x-3">
                        <motion.button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleVerification(report.id, 'approve');
                          }}
                          className="flex-1 bg-green-500/20 hover:bg-green-500/30 text-green-400 py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span>Approve</span>
                        </motion.button>
                        
                        <motion.button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleVerification(report.id, 'reject');
                          }}
                          className="flex-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <XCircle className="w-4 h-4" />
                          <span>Reject</span>
                        </motion.button>
                        
                        <motion.button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedReport(report);
                          }}
                          className="bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 py-2 px-4 rounded-lg transition-colors flex items-center justify-center"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Eye className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </AnimatedCard>
            </div>

            {/* Report Details Sidebar */}
            <div>
              <AnimatedCard>
                {selectedReport ? (
                  <div>
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                      <FileText className="w-5 h-5 mr-3 text-teal-400" />
                      Report Details
                    </h3>
                    
                    <div className="space-y-4">
                      <div className="bg-white/5 rounded-lg p-3">
                        <h4 className="text-teal-400 font-semibold text-sm mb-1">Type & Severity</h4>
                        <div className="flex items-center justify-between">
                          <span className="text-white">{selectedReport.type}</span>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            selectedReport.severity === 'critical' ? 'bg-red-500/20 text-red-400' :
                            selectedReport.severity === 'high' ? 'bg-orange-500/20 text-orange-400' :
                            'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {selectedReport.severity}
                          </span>
                        </div>
                      </div>

                      <div className="bg-white/5 rounded-lg p-3">
                        <h4 className="text-teal-400 font-semibold text-sm mb-1">Location</h4>
                        <p className="text-white text-sm">{selectedReport.location}</p>
                        <p className="text-gray-400 text-xs">
                          {selectedReport.coordinates.lat.toFixed(4)}, {selectedReport.coordinates.lng.toFixed(4)}
                        </p>
                      </div>

                      <div className="bg-white/5 rounded-lg p-3">
                        <h4 className="text-teal-400 font-semibold text-sm mb-1">Reporter</h4>
                        <p className="text-white text-sm">{selectedReport.submittedBy}</p>
                        <p className="text-gray-400 text-xs">Trust Score: {(selectedReport.trustScore * 100).toFixed(0)}%</p>
                      </div>

                      <div className="bg-white/5 rounded-lg p-3">
                        <h4 className="text-teal-400 font-semibold text-sm mb-1">Description</h4>
                        <p className="text-white text-sm leading-relaxed">{selectedReport.description}</p>
                      </div>

                      <div className="bg-white/5 rounded-lg p-3">
                        <h4 className="text-teal-400 font-semibold text-sm mb-1">Metadata</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-400">Timestamp:</span>
                            <span className="text-white">{selectedReport.timestamp}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Media:</span>
                            <span className="text-white">{selectedReport.hasMedia ? 'Yes' : 'No'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Status:</span>
                            <span className="text-yellow-400">Pending</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 space-y-3">
                      <motion.button
                        onClick={() => handleVerification(selectedReport.id, 'approve')}
                        className="w-full bg-green-500/20 hover:bg-green-500/30 text-green-400 py-3 rounded-lg transition-colors font-semibold"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Approve & Publish
                      </motion.button>
                      
                      <motion.button
                        onClick={() => handleVerification(selectedReport.id, 'reject')}
                        className="w-full bg-red-500/20 hover:bg-red-500/30 text-red-400 py-3 rounded-lg transition-colors font-semibold"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Reject Report
                      </motion.button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <FileText className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-400">Select a report to view details</p>
                  </div>
                )}
              </AnimatedCard>

              {/* Quick Actions */}
              <AnimatedCard className="mt-6">
                <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <motion.button
                    className="w-full text-left px-4 py-3 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-colors"
                    whileHover={{ scale: 1.02 }}
                  >
                    Bulk Approve Low-Risk Reports
                  </motion.button>
                  
                  <motion.button
                    className="w-full text-left px-4 py-3 bg-orange-500/20 hover:bg-orange-500/30 text-orange-400 rounded-lg transition-colors"
                    whileHover={{ scale: 1.02 }}
                  >
                    Review Flagged Content
                  </motion.button>
                  
                  <motion.button
                    className="w-full text-left px-4 py-3 bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 rounded-lg transition-colors"
                    whileHover={{ scale: 1.02 }}
                  >
                    Export Daily Report
                  </motion.button>
                </div>
              </AnimatedCard>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <AnimatedCard>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Users className="w-6 h-6 mr-3 text-blue-400" />
              User Management
            </h2>
            <p className="text-gray-400 mb-6">Manage user trust scores, roles, and verification status</p>
            
            <div className="space-y-4">
              {verificationQueue.map(user => (
                <div key={user.id} className="bg-white/5 rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-white">{user.reporter}</h3>
                    <p className="text-gray-400 text-sm">{user.reports} reports • {user.accuracy}% accuracy</p>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      user.status === 'Expert' ? 'bg-green-500/20 text-green-400' :
                      user.status === 'Trusted' ? 'bg-blue-500/20 text-blue-400' :
                      'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {user.status}
                    </span>
                    
                    <motion.button
                      className="bg-teal-500/20 hover:bg-teal-500/30 text-teal-400 px-4 py-2 rounded-lg transition-colors"
                      whileHover={{ scale: 1.05 }}
                    >
                      View Profile
                    </motion.button>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedCard>
        )}

        {activeTab === 'analytics' && (
          <div className="grid md:grid-cols-2 gap-8">
            <AnimatedCard>
              <h3 className="text-xl font-bold text-white mb-4">System Performance</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Average Response Time</span>
                  <span className="text-green-400 font-bold">3.2 minutes</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Verification Accuracy</span>
                  <span className="text-blue-400 font-bold">97.8%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">False Positive Rate</span>
                  <span className="text-red-400 font-bold">1.2%</span>
                </div>
              </div>
            </AnimatedCard>
            
            <AnimatedCard>
              <h3 className="text-xl font-bold text-white mb-4">Recent Activity</h3>
              <div className="space-y-3">
                <div className="text-sm">
                  <span className="text-green-400">✓</span> Report #2847 verified by Moderator A
                </div>
                <div className="text-sm">
                  <span className="text-red-400">✗</span> Report #2846 rejected - insufficient evidence
                </div>
                <div className="text-sm">
                  <span className="text-blue-400">!</span> New user registered from Chennai
                </div>
              </div>
            </AnimatedCard>
          </div>
        )}

        {activeTab === 'settings' && (
          <AnimatedCard>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Settings className="w-6 h-6 mr-3 text-gray-400" />
              System Settings
            </h2>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Auto-Verification Thresholds</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Low Risk Auto-Approve:</span>
                      <span className="text-green-400">85% Trust Score</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">High Risk Manual Review:</span>
                      <span className="text-orange-400">All Reports</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Notification Settings</h3>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span className="text-gray-300 text-sm">Critical alerts via SMS</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span className="text-gray-300 text-sm">Daily digest emails</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedCard>
        )}
      </div>
    </motion.div>
  );
};

export default Admin;