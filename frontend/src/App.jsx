import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CRMProvider } from './context/CRMContext';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './pages/Dashboard';
import Contacts from './pages/Contacts';
import Leads from './pages/Leads';
import Tasks from './pages/Tasks';

import './index.css';

function App() {
  return (
    <CRMProvider>
      <Router>
        <div className="app-container">
          <Sidebar />
          <main className="main-content">
            <TopBar />
            <div className="page-wrapper">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/contacts" element={<Contacts />} />
                <Route path="/leads" element={<Leads />} />
                <Route path="/tasks" element={<Tasks />} />
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </div>
          </main>
        </div>
        
        <style dangerouslySetInnerHTML={{ __html: `
          .app-container {
            display: flex;
            min-height: 100vh;
          }
          .main-content {
            flex: 1;
            display: flex;
            flex-direction: column;
            background-color: var(--bg-main);
            overflow-x: hidden;
          }
          .page-wrapper {
            padding: 2rem;
            flex: 1;
          }
          @media (max-width: 768px) {
            .page-wrapper {
              padding: 1rem;
            }
          }
        `}} />
      </Router>
    </CRMProvider>
  );
}

export default App;
