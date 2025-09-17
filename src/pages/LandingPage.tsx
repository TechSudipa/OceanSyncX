import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  AlertTriangle, 
  Users, 
  MapPin, 
  BarChart3, 
  Shield, 
  Waves, 
  ChevronDown,
  Eye,
  Brain,
  Zap,
  Globe,
  Award
} from 'lucide-react';
import WaveAnimation from '../components/WaveAnimation';
import AnimatedCard from '../components/AnimatedCard';
import StatsCounter from '../components/StatsCounter';

const LandingPage = () => {
  const hazardTypes = [
    { name: 'Tsunami', color: 'from-red-500 to-orange-500', icon: Waves },
    { name: 'Storm Surge', color: 'from-blue-500 to-purple-500', icon: AlertTriangle },
    { name: 'High Waves', color: 'from-teal-500 to-cyan-500', icon: Waves },
    { name: 'Coastal Flooding', color: 'from-indigo-500 to-blue-500', icon: MapPin }
  ];

  const howItWorksSteps = [
    { 
      icon: Eye, 
      title: 'Report', 
      description: 'Citizens report ocean hazards with geotagged photos and descriptions',
      color: 'from-blue-500 to-teal-400'
    },
    { 
      icon: Brain, 
      title: 'Analyze', 
      description: 'AI processes reports and social media for sentiment and verification',
      color: 'from-purple-500 to-pink-400'
    },
    { 
      icon: Zap, 
      title: 'Respond', 
      description: 'Authorities receive real-time alerts and deploy emergency response',
      color: 'from-orange-500 to-red-400'
    },
    { 
      icon: Shield, 
      title: 'Save Lives', 
      description: 'Early warning systems protect coastal communities effectively',
      color: 'from-green-500 to-emerald-400'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative"
    >
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <WaveAnimation variant="hero" className="absolute inset-0" />
        
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className="inline-flex items-center justify-center p-2 bg-white/10 backdrop-blur-md rounded-full mb-6">
              <span className="text-teal-300 text-sm font-medium px-4 py-2">
                Powered by INCOIS - Ministry of Earth Sciences
              </span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white via-blue-100 to-teal-200 bg-clip-text text-transparent">
                OceanSyncX
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-4xl mx-auto leading-relaxed">
              Crowdsourced Ocean Hazard Reporting & Social Media Analytics
            </p>
            
            <p className="text-lg text-gray-300 mb-12 max-w-3xl mx-auto">
              Advanced AI-powered platform connecting coastal communities, emergency responders, 
              and researchers for real-time ocean hazard monitoring and response.
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
          >
            <Link to="/report">
              <motion.button
                className="px-8 py-4 bg-gradient-to-r from-coral-500 to-orange-500 hover:from-coral-600 hover:to-orange-600 text-white font-semibold rounded-2xl shadow-lg transform transition-all duration-300"
                style={{ background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)' }}
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(255, 107, 107, 0.3)' }}
                whileTap={{ scale: 0.95 }}
              >
                Report Hazard
              </motion.button>
            </Link>
            
            <Link to="/dashboard">
              <motion.button
                className="px-8 py-4 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white font-semibold rounded-2xl border border-white/20 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Dashboard
              </motion.button>
            </Link>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-white/60 cursor-pointer"
            onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <ChevronDown className="w-8 h-8 mx-auto" />
            <p className="text-sm mt-2">Scroll to explore</p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-slate-800/50 backdrop-blur-md">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatsCounter end={50000} label="Reports Submitted" />
            <StatsCounter end={15000} label="Lives Saved" />
            <StatsCounter end={500} label="Coastal Communities" />
            <StatsCounter end={99.9} label="Accuracy Rate" suffix="%" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-teal-200 bg-clip-text text-transparent">
              Protecting Our Coasts
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Advanced technology meets community engagement to create the world's most 
              comprehensive ocean hazard monitoring system.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {hazardTypes.map((hazard, index) => (
              <AnimatedCard
                key={hazard.name}
                delay={index * 0.2}
                className="text-center group"
              >
                <div className={`w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${hazard.color} p-5 group-hover:scale-110 transition-transform duration-300`}>
                  <hazard.icon className="w-full h-full text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{hazard.name}</h3>
                <p className="text-gray-400">Real-time monitoring and early warning system</p>
              </AnimatedCard>
            ))}
          </div>
        </div>

        <WaveAnimation variant="divider" className="absolute bottom-0 left-0 right-0" />
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gradient-to-b from-blue-900/50 to-slate-900/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-teal-300 to-blue-300 bg-clip-text text-transparent">
              How It Works
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Four simple steps that create a powerful network of ocean safety
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorksSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative"
              >
                <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 hover:bg-white/10 transition-all duration-300 group border border-white/10">
                  <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${step.color} p-4 group-hover:scale-110 transition-transform duration-300`}>
                    <step.icon className="w-full h-full text-white" />
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-4">
                      <span className="bg-white/10 text-white text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center mr-3">
                        {index + 1}
                      </span>
                      <h3 className="text-2xl font-bold text-white">{step.title}</h3>
                    </div>
                    <p className="text-gray-300 leading-relaxed">{step.description}</p>
                  </div>
                </div>
                
                {index < howItWorksSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <motion.div
                      className="w-8 h-0.5 bg-gradient-to-r from-teal-400 to-blue-400"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: (index + 1) * 0.2 }}
                    />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-teal-200 bg-clip-text text-transparent">
              Join the Ocean Safety Network
            </h2>
            <p className="text-xl text-gray-300 mb-12">
              Be part of a community that protects millions of lives along our coastlines. 
              Every report matters, every voice counts.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/report">
                <motion.button
                  className="px-10 py-5 text-lg font-semibold rounded-2xl shadow-xl"
                  style={{ background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)' }}
                  whileHover={{ scale: 1.05, boxShadow: '0 25px 50px rgba(255, 107, 107, 0.4)' }}
                  whileTap={{ scale: 0.95 }}
                >
                  Start Reporting Now
                </motion.button>
              </Link>
              
              <Link to="/community">
                <motion.button
                  className="px-10 py-5 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white text-lg font-semibold rounded-2xl border border-white/20"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Join Community
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default LandingPage;