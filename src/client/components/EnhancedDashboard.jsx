import React, { useState, useEffect } from 'react';
import EnhancedKPIRow from './dashboard/EnhancedKPIRow.jsx';
import DynamicPerformanceMetrics from './dashboard/DynamicPerformanceMetrics.jsx';
import MarketIntelligence from './dashboard/MarketIntelligence.jsx';

export default function EnhancedDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [selectedTimeRange, setSelectedTimeRange] = useState('30d');
  const [refreshing, setRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  useEffect(() => {
    loadDashboardData();
  }, [selectedTimeRange]);

  const loadDashboardData = async () => {
    setRefreshing(true);
    
    // Simulate API call - Replace with actual ServiceNow API calls
    setTimeout(() => {
      const mockData = generateDashboardData();
      setDashboardData(mockData);
      setLastRefresh(new Date());
      setRefreshing(false);
    }, 1200);
  };

  const generateDashboardData = () => {
    return {
      kpis: {
        renewalConversionRate: {
          current: 73.2,
          previous: 71.8,
          trend: 'up',
          target: 75.0,
          confidence: 92,
          historical: [68.5, 69.2, 70.1, 71.8, 73.2]
        },
        churnRate: {
          current: 12.8,
          previous: 14.2,
          trend: 'down',
          target: 10.0,
          projection: 11.5,
          confidence: 87,
          historical: [15.2, 14.8, 14.2, 13.5, 12.8]
        },
        averageCLV: {
          overall: 8742,
          byTier: {
            platinum: 24580,
            gold: 12340,
            silver: 6250,
            bronze: 3420
          },
          trend: 'up',
          growth: 5.1
        },
        campaignROI: {
          current: 4.2,
          previous: 3.8,
          target: 4.5,
          trend: 'up',
          byChannel: {
            email: 3.8,
            app: 5.1,
            call: 2.9,
            advisor: 6.2
          }
        },
        projectedRenewals: {
          next30Days: { count: 1247, value: 2180000, confidence: 94 },
          next60Days: { count: 2834, value: 4920000, confidence: 89 },
          next90Days: { count: 4521, value: 7650000, confidence: 82 }
        }
      },
      performance: {
        renewalPipeline: {
          total: 8602,
          windows: {
            '30d': { prospects: 1247, qualified: 934, negotiation: 623, closed: 412 },
            '60d': { prospects: 2834, qualified: 2012, negotiation: 1456, closed: 891 },
            '90d': { prospects: 4521, qualified: 3234, negotiation: 2187, closed: 1389 }
          }
        },
        highRiskCustomers: {
          total: 342,
          byTier: {
            platinum: 12,
            gold: 45,
            silver: 128,
            bronze: 157
          },
          riskFactors: {
            paymentDelay: 156,
            usageDecline: 89,
            supportTickets: 67,
            competitorActivity: 30
          }
        },
        coverageGaps: {
          crossSellOpportunities: 1834,
          categories: {
            autoToHome: 567,
            homeToUmbrella: 423,
            lifeInsurance: 389,
            businessInsurance: 455
          },
          potentialValue: 12450000
        },
        channelPerformance: {
          app: { conversions: 1247, rate: 18.3, roi: 5.1 },
          email: { conversions: 2134, rate: 12.7, roi: 3.8 },
          call: { conversions: 892, rate: 24.1, roi: 2.9 },
          advisor: { conversions: 567, rate: 31.2, roi: 6.2 }
        }
      },
      marketIntelligence: {
        competitorBenchmarking: {
          premiumComparison: { us: 2340, competitor1: 2180, competitor2: 2450, competitor3: 2290 },
          renewalRates: { us: 73.2, competitor1: 68.5, competitor2: 71.8, competitor3: 69.2 },
          claimsRatio: { us: 0.68, competitor1: 0.72, competitor2: 0.71, competitor3: 0.74 }
        },
        tierDistribution: {
          platinum: 8.2,
          gold: 23.1,
          silver: 45.6,
          bronze: 23.1
        },
        clvBands: {
          'under2k': 18.5,
          '2k-5k': 32.1,
          '5k-10k': 28.4,
          '10k-20k': 15.2,
          'over20k': 5.8
        },
        riskAnalysis: {
          creditRisk: { low: 67.2, medium: 26.8, high: 6.0 },
          propertyRisk: { low: 45.3, medium: 42.1, high: 12.6 },
          combinedRisk: { low: 52.1, medium: 38.9, high: 9.0 }
        }
      }
    };
  };

  const handleTimeRangeChange = (range) => {
    setSelectedTimeRange(range);
  };

  const handleRefresh = () => {
    loadDashboardData();
  };

  if (!dashboardData) {
    return (
      <div className="dashboard-loading">
        <div className="clv-loading">
          <div className="clv-spinner"></div>
          Loading comprehensive dashboard data...
        </div>
      </div>
    );
  }

  return (
    <div className="enhanced-dashboard">
      {/* Dashboard Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <div className="header-title">
            <h1>CLV Analytics Dashboard</h1>
            <p>Real-time insights for renewals, churn, CLV, and market intelligence</p>
          </div>
          <div className="header-controls">
            <div className="time-range-selector">
              <label>Time Range:</label>
              <select 
                value={selectedTimeRange}
                onChange={(e) => handleTimeRangeChange(e.target.value)}
                className="clv-form-select"
              >
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 90 Days</option>
                <option value="1y">Last Year</option>
              </select>
            </div>
            <button 
              className={`clv-btn secondary ${refreshing ? 'loading' : ''}`}
              onClick={handleRefresh}
              disabled={refreshing}
            >
              {refreshing ? '⏳' : '🔄'} Refresh
            </button>
            <div className="last-refresh">
              Last updated: {lastRefresh.toLocaleTimeString()}
            </div>
          </div>
        </div>
      </div>

      {/* Section 1: Enhanced KPI Row */}
      <section className="dashboard-section">
        <div className="section-header">
          <h2>📊 Key Performance Indicators</h2>
          <p>Real-time performance metrics with trend analysis and projections</p>
        </div>
        <EnhancedKPIRow data={dashboardData.kpis} timeRange={selectedTimeRange} />
      </section>

      {/* Section 2: Dynamic Performance Metrics */}
      <section className="dashboard-section">
        <div className="section-header">
          <h2>⚡ Dynamic Performance Metrics</h2>
          <p>Pipeline analysis, risk assessment, and channel performance</p>
        </div>
        <DynamicPerformanceMetrics data={dashboardData.performance} />
      </section>

      {/* Section 3: Market Intelligence */}
      <section className="dashboard-section">
        <div className="section-header">
          <h2>🎯 Market Intelligence</h2>
          <p>Competitive benchmarking, customer segmentation, and risk analysis</p>
        </div>
        <MarketIntelligence data={dashboardData.marketIntelligence} />
      </section>

      <style jsx>{`
        .enhanced-dashboard {
          max-width: 1400px;
          margin: 0 auto;
        }

        .dashboard-loading {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 400px;
        }

        .dashboard-header {
          background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
          color: white;
          padding: 2rem;
          border-radius: 12px;
          margin-bottom: 2rem;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }

        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1.5rem;
        }

        .header-title h1 {
          margin: 0 0 0.5rem 0;
          font-size: 2rem;
          font-weight: 700;
        }

        .header-title p {
          margin: 0;
          opacity: 0.9;
          font-size: 1.1rem;
        }

        .header-controls {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .time-range-selector {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .time-range-selector label {
          font-weight: 500;
          white-space: nowrap;
        }

        .time-range-selector select {
          background: rgba(255,255,255,0.1);
          color: white;
          border: 1px solid rgba(255,255,255,0.3);
          border-radius: 6px;
          padding: 0.5rem 1rem;
          min-width: 140px;
        }

        .time-range-selector select:focus {
          border-color: #3498db;
          box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.3);
        }

        .last-refresh {
          font-size: 0.9rem;
          opacity: 0.8;
          white-space: nowrap;
        }

        .dashboard-section {
          margin-bottom: 3rem;
        }

        .section-header {
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 2px solid #e9ecef;
        }

        .section-header h2 {
          margin: 0 0 0.5rem 0;
          color: #2c3e50;
          font-size: 1.4rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .section-header p {
          margin: 0;
          color: #6c757d;
          font-size: 0.95rem;
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .header-content {
            flex-direction: column;
            align-items: flex-start;
          }
          
          .header-controls {
            width: 100%;
            justify-content: space-between;
          }
        }

        @media (max-width: 768px) {
          .dashboard-header {
            padding: 1.5rem;
          }
          
          .header-title h1 {
            font-size: 1.5rem;
          }
          
          .header-controls {
            flex-direction: column;
            align-items: stretch;
            gap: 1rem;
          }
          
          .time-range-selector {
            justify-content: space-between;
          }
        }
      `}</style>
    </div>
  );
}