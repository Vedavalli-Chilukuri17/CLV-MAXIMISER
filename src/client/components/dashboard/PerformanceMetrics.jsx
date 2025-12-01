import React, { useState } from 'react';

export default function PerformanceMetrics({ refreshing }) {
  const [selectedMetric, setSelectedMetric] = useState(null);

  // Mock data for performance metrics
  const performanceData = {
    renewalPipeline: {
      days30: { total: 2847, converted: 2416, rate: 84.9, value: '$12.8M' },
      days60: { total: 5234, converted: 4387, rate: 83.8, value: '$24.1M' },
      days90: { total: 7891, converted: 6523, rate: 82.7, value: '$36.7M' }
    },
    highRiskCustomers: {
      platinum: { count: 23, risk: 'high', value: '$1.2M' },
      gold: { count: 87, risk: 'medium', value: '$2.8M' },
      silver: { count: 156, risk: 'medium', value: '$3.1M' },
      bronze: { count: 234, risk: 'low', value: '$1.9M' }
    },
    coverageGaps: {
      auto: { opportunities: 1247, potential: '$8.4M', conversion: 23.8 },
      home: { opportunities: 892, potential: '$12.7M', conversion: 31.2 },
      life: { opportunities: 456, potential: '$15.9M', conversion: 18.4 },
      commercial: { opportunities: 234, potential: '$22.1M', conversion: 41.7 }
    },
    channelPerformance: {
      app: { conversions: 2847, total: 3521, rate: 80.9, revenue: '$14.2M' },
      email: { conversions: 1893, total: 4782, rate: 39.6, revenue: '$8.7M' },
      call: { conversions: 945, total: 1205, rate: 78.4, revenue: '$18.9M' },
      advisor: { conversions: 1567, total: 1789, rate: 87.6, revenue: '$23.4M' }
    },
    crossSellUpsell: {
      crossSell: { attempts: 4521, successes: 1847, rate: 40.8, revenue: '$12.4M', trend: +8.2 },
      upsell: { attempts: 2341, successes: 1456, rate: 62.2, revenue: '$18.9M', trend: +12.7 }
    }
  };

  const handleDrillDown = (metric, segment) => {
    setSelectedMetric({ metric, segment });
    console.log(`Drilling down into ${metric} - ${segment}`);
  };

  const renderFunnelChart = (data) => (
    <div className="funnel-chart">
      {Object.entries(data).map(([period, info], index) => (
        <div key={period} className="funnel-stage" style={{ width: `${100 - (index * 15)}%` }}>
          <div className="funnel-content">
            <div className="funnel-period">{period.replace('days', '')} Days</div>
            <div className="funnel-total">{info.total.toLocaleString()}</div>
            <div className="funnel-converted">{info.converted.toLocaleString()} converted</div>
            <div className="funnel-rate">{info.rate}%</div>
            <div className="funnel-value">{info.value}</div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderHeatMap = (data) => (
    <div className="risk-heatmap">
      {Object.entries(data).map(([tier, info]) => (
        <div 
          key={tier} 
          className={`risk-cell risk-${info.risk} clickable`}
          onClick={() => handleDrillDown('high-risk', tier)}
        >
          <div className="risk-tier">{tier.charAt(0).toUpperCase() + tier.slice(1)}</div>
          <div className="risk-count">{info.count} customers</div>
          <div className="risk-value">{info.value}</div>
          <div className={`risk-indicator risk-${info.risk}`}>
            {info.risk === 'high' && '🔴'}
            {info.risk === 'medium' && '🟡'}
            {info.risk === 'low' && '🟢'}
          </div>
        </div>
      ))}
    </div>
  );

  const renderOpportunityMatrix = (data) => (
    <div className="opportunity-matrix">
      {Object.entries(data).map(([product, info]) => (
        <div 
          key={product} 
          className="opportunity-card clickable"
          onClick={() => handleDrillDown('coverage-gaps', product)}
        >
          <div className="opportunity-header">
            <div className="opportunity-title">{product.charAt(0).toUpperCase() + product.slice(1)}</div>
            <div className="opportunity-conversion">{info.conversion}%</div>
          </div>
          <div className="opportunity-metrics">
            <div className="opportunity-count">{info.opportunities} opportunities</div>
            <div className="opportunity-potential">{info.potential} potential</div>
          </div>
          <div className="opportunity-bar">
            <div 
              className="opportunity-fill"
              style={{ width: `${info.conversion}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderChannelChart = (data) => (
    <div className="channel-chart">
      {Object.entries(data).map(([channel, info]) => (
        <div 
          key={channel} 
          className="channel-bar clickable"
          onClick={() => handleDrillDown('channel-performance', channel)}
        >
          <div className="channel-header">
            <div className="channel-name">
              {channel === 'app' && '📱 App'}
              {channel === 'email' && '📧 Email'}
              {channel === 'call' && '📞 Call'}
              {channel === 'advisor' && '👤 Advisor'}
            </div>
            <div className="channel-rate">{info.rate}%</div>
          </div>
          <div className="channel-metrics">
            <div className="channel-conversions">
              {info.conversions.toLocaleString()} / {info.total.toLocaleString()}
            </div>
            <div className="channel-revenue">{info.revenue}</div>
          </div>
          <div className="channel-bar-chart">
            <div 
              className="channel-fill"
              style={{ width: `${info.rate}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <section className="performance-metrics">
      <div className="section-header">
        <h2 className="section-title">Dynamic Performance Metrics</h2>
        <p className="section-subtitle">Pipeline analysis, risk assessment, and channel performance</p>
      </div>

      <div className="metrics-grid">
        {/* Renewal Pipeline Funnel */}
        <div className="metric-card metric-card-large">
          <div className="metric-header">
            <h3 className="metric-title">🔄 Renewal Pipeline Funnel</h3>
            <p className="metric-subtitle">30/60/90-day segmented conversion tracking</p>
          </div>
          <div className="metric-content">
            {renderFunnelChart(performanceData.renewalPipeline)}
          </div>
        </div>

        {/* High-Risk Customer Snapshots */}
        <div className="metric-card">
          <div className="metric-header">
            <h3 className="metric-title">⚠️ High-Risk Customers</h3>
            <p className="metric-subtitle">Tier-based risk assessment heatmap</p>
          </div>
          <div className="metric-content">
            {renderHeatMap(performanceData.highRiskCustomers)}
          </div>
        </div>

        {/* Coverage Gap Opportunities */}
        <div className="metric-card">
          <div className="metric-header">
            <h3 className="metric-title">🎯 Coverage Gap Opportunities</h3>
            <p className="metric-subtitle">Cross-sell identification matrix</p>
          </div>
          <div className="metric-content">
            {renderOpportunityMatrix(performanceData.coverageGaps)}
          </div>
        </div>

        {/* Channel Performance Analysis */}
        <div className="metric-card metric-card-large">
          <div className="metric-header">
            <h3 className="metric-title">📊 Channel Performance Analysis</h3>
            <p className="metric-subtitle">Conversion rates across all touchpoints</p>
          </div>
          <div className="metric-content">
            {renderChannelChart(performanceData.channelPerformance)}
          </div>
        </div>

        {/* Cross-Sell/Upsell Performance */}
        <div className="metric-card metric-card-wide">
          <div className="metric-header">
            <h3 className="metric-title">💰 Cross-Sell/Upsell Performance</h3>
            <p className="metric-subtitle">Conversion tracking with trend analysis</p>
          </div>
          <div className="metric-content">
            <div className="cross-sell-grid">
              <div 
                className="cross-sell-item clickable"
                onClick={() => handleDrillDown('cross-sell', 'performance')}
              >
                <div className="cross-sell-type">Cross-Sell</div>
                <div className="cross-sell-rate">
                  {performanceData.crossSellUpsell.crossSell.rate}%
                  <span className="cross-sell-trend positive">
                    +{performanceData.crossSellUpsell.crossSell.trend}%
                  </span>
                </div>
                <div className="cross-sell-metrics">
                  <div>{performanceData.crossSellUpsell.crossSell.successes.toLocaleString()} / {performanceData.crossSellUpsell.crossSell.attempts.toLocaleString()}</div>
                  <div className="cross-sell-revenue">{performanceData.crossSellUpsell.crossSell.revenue}</div>
                </div>
              </div>
              
              <div 
                className="cross-sell-item clickable"
                onClick={() => handleDrillDown('upsell', 'performance')}
              >
                <div className="cross-sell-type">Upsell</div>
                <div className="cross-sell-rate">
                  {performanceData.crossSellUpsell.upsell.rate}%
                  <span className="cross-sell-trend positive">
                    +{performanceData.crossSellUpsell.upsell.trend}%
                  </span>
                </div>
                <div className="cross-sell-metrics">
                  <div>{performanceData.crossSellUpsell.upsell.successes.toLocaleString()} / {performanceData.crossSellUpsell.upsell.attempts.toLocaleString()}</div>
                  <div className="cross-sell-revenue">{performanceData.crossSellUpsell.upsell.revenue}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .performance-metrics {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 2rem 2rem 2rem;
        }

        .section-header {
          margin-bottom: 2rem;
          text-align: center;
        }

        .section-title {
          font-size: 1.8rem;
          color: #2c3e50;
          margin: 0 0 0.5rem 0;
          font-weight: 600;
        }

        .section-subtitle {
          color: #7f8c8d;
          margin: 0;
          font-size: 1rem;
        }

        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .metric-card {
          background: white;
          border-radius: 12px;
          padding: 1.5rem;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          border: 1px solid #e9ecef;
          transition: all 0.3s ease;
        }

        .metric-card:hover {
          box-shadow: 0 6px 20px rgba(0,0,0,0.15);
        }

        .metric-card-large {
          grid-row: span 2;
        }

        .metric-card-wide {
          grid-column: span 2;
        }

        .metric-header {
          margin-bottom: 1.5rem;
        }

        .metric-title {
          font-size: 1.2rem;
          color: #2c3e50;
          margin: 0 0 0.5rem 0;
          font-weight: 600;
        }

        .metric-subtitle {
          font-size: 0.9rem;
          color: #7f8c8d;
          margin: 0;
        }

        .clickable {
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .clickable:hover {
          transform: translateY(-1px);
        }

        /* Funnel Chart Styles */
        .funnel-chart {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          align-items: center;
        }

        .funnel-stage {
          background: linear-gradient(135deg, #3498db, #2980b9);
          color: white;
          border-radius: 8px;
          padding: 1rem;
          text-align: center;
          position: relative;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .funnel-stage:hover {
          transform: scale(1.02);
          box-shadow: 0 4px 15px rgba(52, 152, 219, 0.3);
        }

        .funnel-content {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .funnel-period {
          font-weight: 600;
          font-size: 1rem;
        }

        .funnel-total {
          font-size: 1.5rem;
          font-weight: 700;
        }

        .funnel-converted {
          font-size: 0.9rem;
          opacity: 0.9;
        }

        .funnel-rate {
          font-size: 1.1rem;
          font-weight: 600;
          color: #f1c40f;
        }

        .funnel-value {
          font-size: 0.9rem;
          opacity: 0.9;
        }

        /* Risk Heatmap Styles */
        .risk-heatmap {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }

        .risk-cell {
          padding: 1rem;
          border-radius: 8px;
          text-align: center;
          position: relative;
          border: 2px solid transparent;
          transition: all 0.2s ease;
        }

        .risk-cell:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }

        .risk-high {
          background: linear-gradient(135deg, #e74c3c, #c0392b);
          color: white;
        }

        .risk-medium {
          background: linear-gradient(135deg, #f39c12, #e67e22);
          color: white;
        }

        .risk-low {
          background: linear-gradient(135deg, #27ae60, #229954);
          color: white;
        }

        .risk-tier {
          font-weight: 600;
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
          text-transform: uppercase;
        }

        .risk-count {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 0.25rem;
        }

        .risk-value {
          font-size: 0.9rem;
          opacity: 0.9;
        }

        .risk-indicator {
          position: absolute;
          top: 0.5rem;
          right: 0.5rem;
          font-size: 1.2rem;
        }

        /* Opportunity Matrix Styles */
        .opportunity-matrix {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .opportunity-card {
          padding: 1rem;
          border: 1px solid #e9ecef;
          border-radius: 8px;
          transition: all 0.2s ease;
        }

        .opportunity-card:hover {
          border-color: #3498db;
          box-shadow: 0 2px 8px rgba(52, 152, 219, 0.15);
        }

        .opportunity-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }

        .opportunity-title {
          font-weight: 600;
          color: #2c3e50;
        }

        .opportunity-conversion {
          font-weight: 700;
          color: #3498db;
          font-size: 1.1rem;
        }

        .opportunity-metrics {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.75rem;
          font-size: 0.9rem;
          color: #7f8c8d;
        }

        .opportunity-bar {
          height: 6px;
          background: #ecf0f1;
          border-radius: 3px;
          overflow: hidden;
        }

        .opportunity-fill {
          height: 100%;
          background: linear-gradient(90deg, #3498db, #2980b9);
          transition: width 0.3s ease;
        }

        /* Channel Chart Styles */
        .channel-chart {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .channel-bar {
          padding: 1rem;
          border: 1px solid #e9ecef;
          border-radius: 8px;
          transition: all 0.2s ease;
        }

        .channel-bar:hover {
          border-color: #3498db;
          box-shadow: 0 2px 8px rgba(52, 152, 219, 0.15);
        }

        .channel-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }

        .channel-name {
          font-weight: 600;
          color: #2c3e50;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .channel-rate {
          font-weight: 700;
          color: #27ae60;
          font-size: 1.1rem;
        }

        .channel-metrics {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.75rem;
          font-size: 0.9rem;
          color: #7f8c8d;
        }

        .channel-revenue {
          font-weight: 600;
          color: #2c3e50;
        }

        .channel-bar-chart {
          height: 6px;
          background: #ecf0f1;
          border-radius: 3px;
          overflow: hidden;
        }

        .channel-fill {
          height: 100%;
          background: linear-gradient(90deg, #27ae60, #229954);
          transition: width 0.3s ease;
        }

        /* Cross-Sell Styles */
        .cross-sell-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        .cross-sell-item {
          text-align: center;
          padding: 1.5rem;
          border: 1px solid #e9ecef;
          border-radius: 8px;
          transition: all 0.2s ease;
        }

        .cross-sell-item:hover {
          border-color: #3498db;
          box-shadow: 0 4px 12px rgba(52, 152, 219, 0.15);
        }

        .cross-sell-type {
          font-size: 1.1rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 0.75rem;
        }

        .cross-sell-rate {
          font-size: 2rem;
          font-weight: 700;
          color: #3498db;
          margin-bottom: 0.5rem;
          display: flex;
          align-items: baseline;
          justify-content: center;
          gap: 0.5rem;
        }

        .cross-sell-trend {
          font-size: 0.9rem;
          padding: 0.25rem 0.5rem;
          border-radius: 12px;
          background: #e8f5e8;
          color: #27ae60;
          font-weight: 600;
        }

        .cross-sell-metrics {
          font-size: 0.9rem;
          color: #7f8c8d;
        }

        .cross-sell-revenue {
          font-weight: 600;
          color: #2c3e50;
          margin-top: 0.25rem;
        }

        @media (max-width: 1200px) {
          .metrics-grid {
            grid-template-columns: 1fr;
          }
          
          .metric-card-wide,
          .metric-card-large {
            grid-column: span 1;
            grid-row: span 1;
          }
        }

        @media (max-width: 768px) {
          .performance-metrics {
            padding: 0 1rem 2rem 1rem;
          }
          
          .risk-heatmap {
            grid-template-columns: 1fr;
          }
          
          .cross-sell-grid {
            grid-template-columns: 1fr;
          }
          
          .funnel-stage {
            width: 100% !important;
          }
        }
      `}</style>
    </section>
  );
}