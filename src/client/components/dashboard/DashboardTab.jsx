import React, { useState, useEffect } from 'react';
import KPISection from './KPISection.jsx';
import PerformanceMetrics from './PerformanceMetrics.jsx';
import MarketIntelligence from './MarketIntelligence.jsx';

export default function DashboardTab() {
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    // Simulate data refresh
    setTimeout(() => {
      setLastUpdated(new Date());
      setRefreshing(false);
    }, 1500);
  };

  const formatTime = (date) => {
    return date.toLocaleString([], { 
      month: 'short',
      day: 'numeric',
      hour: '2-digit', 
      minute: '2-digit'
    });
  };

  return (
    <div className="dashboard-tab">
      {/* Dashboard Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <div className="header-info">
            <h1 className="dashboard-title">CLV Maximizer Dashboard</h1>
            <p className="dashboard-subtitle">
              Comprehensive view of customer lifetime value, renewals, and performance metrics
            </p>
            <div className="last-updated">
              <span className="update-label">Last updated:</span>
              <span className="update-time">{formatTime(lastUpdated)}</span>
            </div>
          </div>
          <div className="header-actions">
            <button 
              className="clv-btn secondary"
              onClick={handleRefresh}
              disabled={refreshing}
            >
              {refreshing ? '🔄 Refreshing...' : '🔄 Refresh'}
            </button>
            <button className="clv-btn">
              📊 Export Report
            </button>
            <button className="clv-btn">
              ⚙️ Settings
            </button>
          </div>
        </div>
      </div>

      {/* Section 1: Enhanced KPI Row */}
      <KPISection refreshing={refreshing} />

      {/* Section 2: Dynamic Performance Metrics */}
      <PerformanceMetrics refreshing={refreshing} />

      {/* Section 3: Market Intelligence */}
      <MarketIntelligence refreshing={refreshing} />

      <style jsx>{`
        .dashboard-tab {
          padding: 0;
          background: #f8f9fa;
          min-height: 100vh;
        }

        .dashboard-header {
          background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%);
          color: white;
          padding: 2rem;
          margin-bottom: 2rem;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }

        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          max-width: 1400px;
          margin: 0 auto;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .header-info {
          flex: 1;
          min-width: 300px;
        }

        .dashboard-title {
          margin: 0 0 0.5rem 0;
          font-size: 2.5rem;
          font-weight: 300;
          text-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }

        .dashboard-subtitle {
          margin: 0 0 1rem 0;
          font-size: 1.1rem;
          opacity: 0.9;
          font-weight: 300;
        }

        .last-updated {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.9rem;
          opacity: 0.8;
        }

        .update-label {
          font-weight: 500;
        }

        .update-time {
          background: rgba(255,255,255,0.2);
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-family: monospace;
        }

        .header-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .header-actions .clv-btn {
          background: rgba(255,255,255,0.2);
          border: 1px solid rgba(255,255,255,0.3);
          backdrop-filter: blur(10px);
        }

        .header-actions .clv-btn:hover {
          background: rgba(255,255,255,0.3);
          transform: translateY(-1px);
        }

        @media (max-width: 768px) {
          .dashboard-header {
            padding: 1.5rem 1rem;
          }
          
          .dashboard-title {
            font-size: 2rem;
          }
          
          .header-content {
            flex-direction: column;
            align-items: stretch;
            text-align: center;
          }
          
          .header-actions {
            justify-content: center;
            margin-top: 1rem;
          }
        }
      `}</style>
    </div>
  );
}