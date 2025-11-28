import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import SessionBuilder from './components/SessionBuilder';
import PublicCheckout from './components/PublicCheckout';
import Docs from './components/Docs';
import StrategyDocs from './components/StrategyDocs';
import LandingPage from './components/LandingPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/checkout/:id" element={<PublicCheckout />} />

        {/* Authenticated Dashboard Routes */}
        <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
        <Route path="/create" element={<Layout><SessionBuilder /></Layout>} />
        <Route path="/docs" element={<Layout><Docs /></Layout>} />
        <Route path="/strategy" element={<Layout><StrategyDocs /></Layout>} />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
