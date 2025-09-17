import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import CitizenReporting from './pages/CitizenReporting';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Community from './pages/Community';
import Admin from './pages/Admin';
import ChatBot from './components/ChatBot';
import LanguageSwitcher from './components/LanguageSwitcher';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-teal-900">
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/report" element={<CitizenReporting />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/community" element={<Community />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </AnimatePresence>
        <ChatBot />
        <LanguageSwitcher />
      </div>
    </Router>
  );
}

export default App;