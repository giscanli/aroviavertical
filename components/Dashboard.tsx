'use client';

import { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import StatsOverview from './StatsOverview';
import CompanyList from './CompanyList';
import ContactHistory from './ContactHistory';
import EmailTemplates from './EmailTemplates';
import Header from './Header';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/stats');
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Stats fetch error:', error);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <StatsOverview stats={stats} />;
      case 'companies':
        return <CompanyList onUpdate={fetchStats} />;
      case 'history':
        return <ContactHistory />;
      case 'templates':
        return <EmailTemplates />;
      default:
        return <StatsOverview stats={stats} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">
        <Header />
        <div className="flex-1 overflow-y-auto p-6">{renderContent()}</div>
      </div>
    </div>
  );
}

