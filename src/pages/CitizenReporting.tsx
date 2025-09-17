import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Camera, 
  Upload, 
  AlertTriangle, 
  Waves, 
  Cloud, 
  Eye,
  Save,
  Send,
  X
} from 'lucide-react';
import AnimatedCard from '../components/AnimatedCard';
import WaveAnimation from '../components/WaveAnimation';

const CitizenReporting = () => {
  const [formData, setFormData] = useState({
    location: '',
    coordinates: { lat: '', lng: '' },
    hazardType: '',
    severity: 'medium',
    description: '',
    witnessCount: '',
    timeObserved: ''
  });
  const [files, setFiles] = useState<File[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const hazardTypes = [
    { id: 'tsunami', label: 'Tsunami Warning', icon: Waves, color: 'from-red-500 to-orange-500' },
    { id: 'storm-surge', label: 'Storm Surge', icon: Cloud, color: 'from-purple-500 to-blue-500' },
    { id: 'high-waves', label: 'High Waves', icon: Waves, color: 'from-teal-500 to-cyan-500' },
    { id: 'flooding', label: 'Coastal Flooding', icon: AlertTriangle, color: 'from-blue-500 to-indigo-500' },
    { id: 'abnormal-tide', label: 'Abnormal Tide', icon: Eye, color: 'from-green-500 to-teal-500' },
    { id: 'coastal-damage', label: 'Coastal Damage', icon: AlertTriangle, color: 'from-orange-500 to-red-500' }
  ];

  const severityLevels = [
    { id: 'low', label: 'Low Risk', color: 'text-green-400 border-green-400' },
    { id: 'medium', label: 'Medium Risk', color: 'text-yellow-400 border-yellow-400' },
    { id: 'high', label: 'High Risk', color: 'text-orange-400 border-orange-400' },
    { id: 'critical', label: 'Critical Risk', color: 'text-red-400 border-red-400' }
  ];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const droppedFiles = Array.from(e.dataTransfer.files);
    setFiles(prev => [...prev, ...droppedFiles]);
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', { formData, files });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-24 pb-20 relative"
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
            Report Ocean Hazard
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Your observations help protect coastal communities. Every report contributes to our 
            early warning system and saves lives.
          </p>
          
          {/* Progress Bar */}
          <div className="max-w-md mx-auto bg-white/10 rounded-full h-2 mb-8">
            <motion.div
              className="bg-gradient-to-r from-teal-400 to-blue-400 h-full rounded-full"
              initial={{ width: '33%' }}
              animate={{ width: `${(currentStep / 3) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Step 1: Hazard Type & Location */}
            {currentStep === 1 && (
              <motion.div
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -100, opacity: 0 }}
              >
                <AnimatedCard className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-6">Select Hazard Type</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                    {hazardTypes.map(hazard => (
                      <motion.button
                        key={hazard.id}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, hazardType: hazard.id }))}
                        className={`p-4 rounded-2xl border-2 transition-all duration-300 ${
                          formData.hazardType === hazard.id
                            ? 'border-teal-400 bg-teal-400/20'
                            : 'border-white/20 hover:border-white/40'
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br ${hazard.color} p-3`}>
                          <hazard.icon className="w-full h-full text-white" />
                        </div>
                        <span className="text-white font-medium">{hazard.label}</span>
                      </motion.button>
                    ))}
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white font-medium mb-3">Location Description</label>
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                        placeholder="e.g., Marina Beach, Chennai"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:border-teal-400 focus:outline-none transition-colors"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-white font-medium mb-3">Severity Level</label>
                      <div className="grid grid-cols-2 gap-2">
                        {severityLevels.map(level => (
                          <button
                            key={level.id}
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, severity: level.id }))}
                            className={`px-3 py-2 rounded-lg border-2 transition-all duration-300 ${
                              formData.severity === level.id
                                ? level.color
                                : 'text-gray-400 border-gray-600 hover:border-gray-400'
                            }`}
                          >
                            {level.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </AnimatedCard>

                <div className="text-center">
                  <motion.button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="px-8 py-3 bg-gradient-to-r from-teal-500 to-blue-500 text-white font-semibold rounded-xl hover:from-teal-600 hover:to-blue-600 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Continue to Details
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Details & Media */}
            {currentStep === 2 && (
              <motion.div
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -100, opacity: 0 }}
              >
                <AnimatedCard className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-6">Add Details & Media</h2>
                  
                  <div className="space-y-6 mb-8">
                    <div>
                      <label className="block text-white font-medium mb-3">Detailed Description</label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        placeholder="Describe what you observed, including time, weather conditions, and impact..."
                        rows={4}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:border-teal-400 focus:outline-none transition-colors resize-none"
                      />
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-white font-medium mb-3">Number of Witnesses</label>
                        <input
                          type="number"
                          value={formData.witnessCount}
                          onChange={(e) => setFormData(prev => ({ ...prev, witnessCount: e.target.value }))}
                          placeholder="Approximate count"
                          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:border-teal-400 focus:outline-none transition-colors"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-white font-medium mb-3">Time Observed</label>
                        <input
                          type="datetime-local"
                          value={formData.timeObserved}
                          onChange={(e) => setFormData(prev => ({ ...prev, timeObserved: e.target.value }))}
                          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:border-teal-400 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* File Upload Area */}
                  <div className="mb-8">
                    <label className="block text-white font-medium mb-3">Photos & Videos</label>
                    <div
                      className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 ${
                        dragActive 
                          ? 'border-teal-400 bg-teal-400/10' 
                          : 'border-white/30 hover:border-white/50'
                      }`}
                      onDragEnter={handleDrag}
                      onDragLeave={handleDrag}
                      onDragOver={handleDrag}
                      onDrop={handleDrop}
                    >
                      <Upload className="w-12 h-12 text-white/60 mx-auto mb-4" />
                      <p className="text-white mb-2">Drag & drop files here</p>
                      <p className="text-gray-400 text-sm mb-4">or click to browse</p>
                      <input
                        type="file"
                        multiple
                        accept="image/*,video/*"
                        onChange={(e) => setFiles(prev => [...prev, ...Array.from(e.target.files || [])])}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                    </div>
                    
                    {files.length > 0 && (
                      <div className="mt-4 space-y-2">
                        {files.map((file, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center justify-between bg-white/10 rounded-lg p-3"
                          >
                            <div className="flex items-center space-x-3">
                              <Camera className="w-5 h-5 text-teal-400" />
                              <span className="text-white truncate">{file.name}</span>
                              <span className="text-gray-400 text-sm">
                                ({(file.size / 1024 / 1024).toFixed(2)} MB)
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFile(index)}
                              className="text-red-400 hover:text-red-300"
                            >
                              <X className="w-5 h-5" />
                            </button>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                </AnimatedCard>

                <div className="flex justify-center space-x-4">
                  <motion.button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="px-6 py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Back
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={() => setCurrentStep(3)}
                    className="px-8 py-3 bg-gradient-to-r from-teal-500 to-blue-500 text-white font-semibold rounded-xl hover:from-teal-600 hover:to-blue-600 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Review & Submit
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Review & Submit */}
            {currentStep === 3 && (
              <motion.div
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -100, opacity: 0 }}
              >
                <AnimatedCard className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-6">Review Your Report</h2>
                  
                  <div className="space-y-4 mb-8">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-white/5 rounded-lg p-4">
                        <h3 className="font-semibold text-teal-400 mb-2">Hazard Type</h3>
                        <p className="text-white">
                          {hazardTypes.find(h => h.id === formData.hazardType)?.label || 'Not selected'}
                        </p>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4">
                        <h3 className="font-semibold text-teal-400 mb-2">Severity</h3>
                        <p className="text-white capitalize">{formData.severity} Risk</p>
                      </div>
                    </div>
                    
                    <div className="bg-white/5 rounded-lg p-4">
                      <h3 className="font-semibold text-teal-400 mb-2">Location</h3>
                      <p className="text-white">{formData.location || 'Not specified'}</p>
                    </div>
                    
                    <div className="bg-white/5 rounded-lg p-4">
                      <h3 className="font-semibold text-teal-400 mb-2">Description</h3>
                      <p className="text-white">{formData.description || 'No description provided'}</p>
                    </div>
                    
                    {files.length > 0 && (
                      <div className="bg-white/5 rounded-lg p-4">
                        <h3 className="font-semibold text-teal-400 mb-2">Attachments</h3>
                        <p className="text-white">{files.length} file(s) uploaded</p>
                      </div>
                    )}
                  </div>
                </AnimatedCard>

                <div className="flex justify-center space-x-4">
                  <motion.button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="px-6 py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Back to Edit
                  </motion.button>
                  
                  <motion.button
                    type="button"
                    className="px-6 py-3 bg-gray-600 text-white font-semibold rounded-xl hover:bg-gray-700 transition-all duration-300 flex items-center space-x-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Save className="w-5 h-5" />
                    <span>Save Draft</span>
                  </motion.button>
                  
                  <motion.button
                    type="submit"
                    className="px-8 py-3 bg-gradient-to-r from-coral-500 to-orange-500 text-white font-semibold rounded-xl hover:from-coral-600 hover:to-orange-600 transition-all duration-300 flex items-center space-x-2"
                    style={{ background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)' }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Send className="w-5 h-5" />
                    <span>Submit Report</span>
                  </motion.button>
                </div>
              </motion.div>
            )}
          </form>
        </div>
      </div>

      <WaveAnimation variant="divider" className="absolute bottom-0 left-0 right-0" />
    </motion.div>
  );
};

export default CitizenReporting;