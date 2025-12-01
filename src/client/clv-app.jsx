import React, { useState, useEffect } from 'react';
import DataIngestionTab from './components/DataIngestionTab.jsx';
import './clv-dashboard.css';

export default function CLVApp() {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [user] = useState('Emma Thompson');
  const [lastUpdated, setLastUpdated] = useState(new Date());

  useEffect(() => {
    // Check if we should default to data ingestion tab based on URL or existing structure
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || 'dashboard';
      setCurrentTab(hash);
    };
    
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    
    // If there's an existing data ingestion tab in the DOM, start there
    const existingDataIngestionTab = document.querySelector('[data-tab="data-ingestion"]');
    if (existingDataIngestionTab) {
      setCurrentTab('data-ingestion');
    }
    
    // Update timestamp every minute
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 60000);
    
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      clearInterval(interval);
    };
  }, []);

  const navigateToTab = (tab) => {
    window.location.hash = tab;
    setCurrentTab(tab);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit', 
      hour12: true 
    });
  };

  const renderTabContent = () => {
    switch(currentTab) {
      case 'data-ingestion':
        return <DataIngestionTab />;
      case 'customer-intelligence':
        return (
          <div className="clv-card">
            <div className="clv-card-header">
              <h2 className="clv-card-title">Customer Intelligence</h2>
              <p className="clv-card-subtitle">Advanced analytics and customer insights</p>
            </div>
            <div className="coming-soon">
              <h3>🧠 Customer Intelligence Dashboard</h3>
              <p>Advanced customer analytics, segmentation, and predictive insights coming soon...</p>
            </div>
          </div>
        );
      case 'campaign':
        return (
          <div className="clv-card">
            <div className="clv-card-header">
              <h2 className="clv-card-title">Campaign Management</h2>
              <p className="clv-card-subtitle">Create and manage targeted marketing campaigns</p>
            </div>
            <div className="coming-soon">
              <h3>📊 Campaign Management</h3>
              <p>Campaign creation, targeting, and performance tracking coming soon...</p>
            </div>
          </div>
        );
      case 'model':
        return (
          <div className="clv-card">
            <div className="clv-card-header">
              <h2 className="clv-card-title">Model Management</h2>
              <p className="clv-card-subtitle">CLV models and machine learning algorithms</p>
            </div>
            <div className="coming-soon">
              <h3>🤖 Model Management</h3>
              <p>CLV model training, evaluation, and deployment coming soon...</p>
            </div>
          </div>
        );
      default: // dashboard
        return (
          <div className="clv-card">
            <div className="clv-card-header">
              <h2 className="clv-card-title">CLV Dashboard Overview</h2>
              <p className="clv-card-subtitle">Customer Lifetime Value analytics and insights</p>
            </div>
            
            {/* Dashboard Overview */}
            <div className="dashboard-overview">
              <div className="overview-cards">
                <div className="overview-card">
                  <div className="card-icon">👥</div>
                  <div className="card-content">
                    <h3>Total Customers</h3>
                    <div className="card-value">15,420</div>
                    <div className="card-change positive">+2.3% vs last month</div>
                  </div>
                </div>
                
                <div className="overview-card">
                  <div className="card-icon">💰</div>
                  <div className="card-content">
                    <h3>Average CLV</h3>
                    <div className="card-value">$8,742</div>
                    <div className="card-change positive">+5.1% vs last month</div>
                  </div>
                </div>
                
                <div className="overview-card">
                  <div className="card-icon">🎯</div>
                  <div className="card-content">
                    <h3>High-Value Customers</h3>
                    <div className="card-value">1,847</div>
                    <div className="card-change positive">+8.7% vs last month</div>
                  </div>
                </div>
                
                <div className="overview-card">
                  <div className="card-icon">📈</div>
                  <div className="card-content">
                    <h3>Revenue Prediction</h3>
                    <div className="card-value">$2.1M</div>
                    <div className="card-change positive">+12.4% vs forecast</div>
                  </div>
                </div>
              </div>
              
              <div className="quick-actions">
                <h3>Quick Actions</h3>
                <div className="action-buttons">
                  <button 
                    className="clv-btn"
                    onClick={() => navigateToTab('data-ingestion')}
                  >
                    📁 Upload New Data
                  </button>
                  <button 
                    className="clv-btn secondary"
                    onClick={() => navigateToTab('customer-intelligence')}
                  >
                    🧠 View Customer Insights
                  </button>
                  <button 
                    className="clv-btn success"
                    onClick={() => navigateToTab('campaign')}
                  >
                    📊 Create Campaign
                  </button>
                  <button 
                    className="clv-btn warning"
                    onClick={() => navigateToTab('model')}
                  >
                    🤖 Manage Models
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  // If existing tab structure is detected, just render data ingestion content
  const existingTabStructure = document.querySelector('.tab-container, .nav-tabs, [data-tab]');
  if (existingTabStructure) {
    return <DataIngestionTab />;
  }

  return (
    <div className="clv-app">
      <nav className="clv-nav">
        <div className="clv-nav-brand">
          <h1>CLV Maximizer</h1>
          <span className="clv-nav-subtitle">Customer Lifetime Value Platform</span>
        </div>
        
        <div className="clv-nav-tabs">
          <button 
            className={currentTab === 'dashboard' ? 'active' : ''}
            onClick={() => navigateToTab('dashboard')}
          >
            🏠 Dashboard
          </button>
          <button 
            className={currentTab === 'data-ingestion' ? 'active' : ''}
            onClick={() => navigateToTab('data-ingestion')}
            data-tab="data-ingestion"
          >
            📁 Data Ingestion
          </button>
          <button 
            className={currentTab === 'customer-intelligence' ? 'active' : ''}
            onClick={() => navigateToTab('customer-intelligence')}
          >
            🧠 Customer Intelligence
          </button>
          <button 
            className={currentTab === 'campaign' ? 'active' : ''}
            onClick={() => navigateToTab('campaign')}
          >
            📊 Campaign
          </button>
          <button 
            className={currentTab === 'model' ? 'active' : ''}
            onClick={() => navigateToTab('model')}
          >
            🤖 Model
          </button>
        </div>

        <div className="clv-nav-user">
          <span className="clv-user-name">{user}</span>
          <span className="clv-last-updated">
            Last updated: {formatTime(lastUpdated)}
          </span>
        </div>
      </nav>
      
      <main className="clv-main-content">
        {renderTabContent()}
      </main>
    </div>
  );
}