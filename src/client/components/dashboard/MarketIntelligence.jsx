import React, { useState } from 'react';

export default function MarketIntelligence({ refreshing }) {
  const [selectedView, setSelectedView] = useState('overview');

  // Mock data for market intelligence
  const marketData = {
    productBenchmarking: {
      auto: {
        premium: { ours: 1240, competitor: 1180, market: 1210 },
        renewalRate: { ours: 84.2, competitor: 81.7, market: 82.9 },
        claimsRatio: { ours: 0.68, competitor: 0.72, market: 0.70 }
      },
      home: {
        premium: { ours: 890, competitor: 920, market: 905 },
        renewalRate: { ours: 87.1, competitor: 84.3, market: 85.7 },
        claimsRatio: { ours: 0.61, competitor: 0.65, market: 0.63 }
      },
      life: {
        premium: { ours: 2340, competitor: 2280, market: 2310 },
        renewalRate: { ours: 91.4, competitor: 89.8, market: 90.6 },
        claimsRatio: { ours: 0.45, competitor: 0.48, market: 0.46 }
      }
    },
    customerTierDistribution: {
      platinum: { count: 1247, percentage: 4.8, clv: 45680, growth: +12.1 },
      gold: { count: 3892, percentage: 14.9, clv: 28940, growth: +6.8 },
      silver: { count: 8471, percentage: 32.5, clv: 18260, growth: +4.2 },
      bronze: { count: 12658, percentage: 47.8, clv: 9850, growth: +2.1 }
    },
    clvBandDistribution: [
      { range: '$50K+', count: 234, percentage: 0.9, color: '#8e44ad' },
      { range: '$40K-$50K', count: 456, percentage: 1.8, color: '#9b59b6' },
      { range: '$30K-$40K', count: 789, percentage: 3.0, color: '#3498db' },
      { range: '$20K-$30K', count: 1567, percentage: 6.0, color: '#2ecc71' },
      { range: '$15K-$20K', count: 2890, percentage: 11.1, color: '#f39c12' },
      { range: '$10K-$15K', count: 4521, percentage: 17.4, color: '#e67e22' },
      { range: '$5K-$10K', count: 6789, percentage: 26.1, color: '#e74c3c' },
      { range: '<$5K', count: 8722, percentage: 33.6, color: '#95a5a6' }
    ],
    riskFactorAnalysis: {
      credit: {
        low: { count: 12456, percentage: 47.8, impact: 0.12 },
        medium: { count: 10234, percentage: 39.3, impact: 0.28 },
        high: { count: 3378, percentage: 13.0, impact: 0.65 }
      },
      property: {
        low: { count: 14567, percentage: 55.9, impact: 0.08 },
        medium: { count: 8901, percentage: 34.2, impact: 0.22 },
        high: { count: 2600, percentage: 10.0, impact: 0.58 }
      },
      combined: {
        low: { count: 15678, percentage: 60.2, impact: 0.06 },
        medium: { count: 7890, percentage: 30.3, impact: 0.19 },
        high: { count: 2500, percentage: 9.6, impact: 0.72 }
      }
    },
    claimsImpactAnalysis: {
      frequency: {
        auto: { claims: 1247, customers: 15678, rate: 7.95, trend: -0.8 },
        home: { claims: 456, customers: 12890, rate: 3.54, trend: +0.3 },
        life: { claims: 89, customers: 8934, rate: 1.00, trend: -0.2 }
      },
      severity: {
        auto: { avgClaim: 4580, medianClaim: 3240, maxClaim: 45000 },
        home: { avgClaim: 12340, medianClaim: 8900, maxClaim: 125000 },
        life: { avgClaim: 89000, medianClaim: 75000, maxClaim: 500000 }
      },
      financial: {
        totalPaid: 89234567,
        reserved: 12456789,
        recoveries: 3456789,
        netImpact: 98234567
      }
    }
  };

  const handleDrillDown = (section, item) => {
    console.log(`Drilling down into ${section} - ${item}`);
  };

  const renderBenchmarkingChart = (data) => (
    <div className="benchmarking-chart">
      {Object.entries(data).map(([product, metrics]) => (
        <div key={product} className="benchmark-product">
          <h4 className="benchmark-title">{product.charAt(0).toUpperCase() + product.slice(1)} Insurance</h4>
          
          <div className="benchmark-metrics">
            <div className="benchmark-metric">
              <div className="metric-label">Premium ($)</div>
              <div className="metric-bars">
                <div className="metric-bar">
                  <span className="bar-label">Ours</span>
                  <div className="bar-container">
                    <div 
                      className="bar-fill ours"
                      style={{ width: `${(metrics.premium.ours / Math.max(...Object.values(metrics.premium))) * 100}%` }}
                    ></div>
                    <span className="bar-value">${metrics.premium.ours}</span>
                  </div>
                </div>
                <div className="metric-bar">
                  <span className="bar-label">Competitor</span>
                  <div className="bar-container">
                    <div 
                      className="bar-fill competitor"
                      style={{ width: `${(metrics.premium.competitor / Math.max(...Object.values(metrics.premium))) * 100}%` }}
                    ></div>
                    <span className="bar-value">${metrics.premium.competitor}</span>
                  </div>
                </div>
                <div className="metric-bar">
                  <span className="bar-label">Market Avg</span>
                  <div className="bar-container">
                    <div 
                      className="bar-fill market"
                      style={{ width: `${(metrics.premium.market / Math.max(...Object.values(metrics.premium))) * 100}%` }}
                    ></div>
                    <span className="bar-value">${metrics.premium.market}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="benchmark-metric">
              <div className="metric-label">Renewal Rate (%)</div>
              <div className="metric-comparison">
                <div className={`comparison-item ${metrics.renewalRate.ours > metrics.renewalRate.competitor ? 'winning' : 'losing'}`}>
                  <span className="comparison-label">Ours</span>
                  <span className="comparison-value">{metrics.renewalRate.ours}%</span>
                </div>
                <div className="comparison-item">
                  <span className="comparison-label">Competitor</span>
                  <span className="comparison-value">{metrics.renewalRate.competitor}%</span>
                </div>
                <div className="comparison-item">
                  <span className="comparison-label">Market</span>
                  <span className="comparison-value">{metrics.renewalRate.market}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderTierDistribution = (data) => (
    <div className="tier-distribution">
      <div className="tier-chart">
        {Object.entries(data).map(([tier, info]) => (
          <div 
            key={tier}
            className={`tier-segment tier-${tier} clickable`}
            style={{ width: `${info.percentage}%` }}
            onClick={() => handleDrillDown('tier-distribution', tier)}
          >
            <div className="tier-content">
              <div className="tier-name">{tier.charAt(0).toUpperCase() + tier.slice(1)}</div>
              <div className="tier-percentage">{info.percentage}%</div>
              <div className="tier-count">{info.count.toLocaleString()}</div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="tier-details">
        {Object.entries(data).map(([tier, info]) => (
          <div key={tier} className={`tier-detail tier-${tier}`}>
            <div className="detail-tier">{tier.charAt(0).toUpperCase() + tier.slice(1)}</div>
            <div className="detail-clv">${info.clv.toLocaleString()}</div>
            <div className="detail-growth">+{info.growth}%</div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCLVHistogram = (data) => (
    <div className="clv-histogram">
      <div className="histogram-chart">
        {data.map((band, index) => (
          <div 
            key={band.range}
            className="histogram-bar clickable"
            onClick={() => handleDrillDown('clv-bands', band.range)}
          >
            <div 
              className="histogram-fill"
              style={{ 
                height: `${(band.percentage / Math.max(...data.map(d => d.percentage))) * 100}%`,
                backgroundColor: band.color 
              }}
            ></div>
            <div className="histogram-label">
              <div className="histogram-range">{band.range}</div>
              <div className="histogram-count">{band.count.toLocaleString()}</div>
              <div className="histogram-percentage">{band.percentage}%</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderRiskAnalysis = (data) => (
    <div className="risk-analysis">
      {Object.entries(data).map(([category, risks]) => (
        <div key={category} className="risk-category">
          <h4 className="risk-category-title">{category.charAt(0).toUpperCase() + category.slice(1)} Risk</h4>
          <div className="risk-levels">
            {Object.entries(risks).map(([level, info]) => (
              <div 
                key={level}
                className={`risk-level risk-${level} clickable`}
                onClick={() => handleDrillDown('risk-analysis', `${category}-${level}`)}
              >
                <div className="risk-level-header">
                  <span className="risk-level-name">{level.charAt(0).toUpperCase() + level.slice(1)}</span>
                  <span className="risk-percentage">{info.percentage}%</span>
                </div>
                <div className="risk-metrics">
                  <div className="risk-count">{info.count.toLocaleString()} customers</div>
                  <div className="risk-impact">Impact: {(info.impact * 100).toFixed(1)}%</div>
                </div>
                <div className="risk-bar">
                  <div 
                    className="risk-bar-fill"
                    style={{ width: `${info.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  const renderClaimsMatrix = (data) => (
    <div className="claims-matrix">
      <div className="claims-section">
        <h4 className="claims-title">Claims Frequency</h4>
        {Object.entries(data.frequency).map(([product, info]) => (
          <div key={product} className="claims-product">
            <div className="claims-product-header">
              <span className="product-name">{product.charAt(0).toUpperCase() + product.slice(1)}</span>
              <span className={`claims-trend ${info.trend >= 0 ? 'positive' : 'negative'}`}>
                {info.trend >= 0 ? '↗' : '↘'} {Math.abs(info.trend)}%
              </span>
            </div>
            <div className="claims-metrics">
              <div className="claims-rate">{info.rate}% claim rate</div>
              <div className="claims-volume">{info.claims} claims from {info.customers.toLocaleString()} customers</div>
            </div>
          </div>
        ))}
      </div>

      <div className="claims-section">
        <h4 className="claims-title">Claims Severity</h4>
        {Object.entries(data.severity).map(([product, info]) => (
          <div key={product} className="severity-product">
            <div className="severity-header">{product.charAt(0).toUpperCase() + product.slice(1)}</div>
            <div className="severity-metrics">
              <div className="severity-metric">
                <span className="severity-label">Average</span>
                <span className="severity-value">${info.avgClaim.toLocaleString()}</span>
              </div>
              <div className="severity-metric">
                <span className="severity-label">Median</span>
                <span className="severity-value">${info.medianClaim.toLocaleString()}</span>
              </div>
              <div className="severity-metric">
                <span className="severity-label">Maximum</span>
                <span className="severity-value">${info.maxClaim.toLocaleString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="claims-financial">
        <h4 className="claims-title">Financial Impact</h4>
        <div className="financial-grid">
          <div className="financial-item">
            <div className="financial-label">Total Paid</div>
            <div className="financial-value">${(data.financial.totalPaid / 1000000).toFixed(1)}M</div>
          </div>
          <div className="financial-item">
            <div className="financial-label">Reserved</div>
            <div className="financial-value">${(data.financial.reserved / 1000000).toFixed(1)}M</div>
          </div>
          <div className="financial-item">
            <div className="financial-label">Recoveries</div>
            <div className="financial-value">${(data.financial.recoveries / 1000000).toFixed(1)}M</div>
          </div>
          <div className="financial-item financial-total">
            <div className="financial-label">Net Impact</div>
            <div className="financial-value">${(data.financial.netImpact / 1000000).toFixed(1)}M</div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section className="market-intelligence">
      <div className="section-header">
        <h2 className="section-title">Market Intelligence</h2>
        <p className="section-subtitle">Competitive analysis, customer segmentation, and risk assessment</p>
      </div>

      <div className="intelligence-grid">
        {/* Product Benchmarking */}
        <div className="intelligence-card intelligence-card-large">
          <div className="intelligence-header">
            <h3 className="intelligence-title">📊 Product Benchmarking</h3>
            <p className="intelligence-subtitle">Premium, renewal rate, and claims ratio vs competitors</p>
          </div>
          <div className="intelligence-content">
            {renderBenchmarkingChart(marketData.productBenchmarking)}
          </div>
        </div>

        {/* Customer Tier Distribution */}
        <div className="intelligence-card">
          <div className="intelligence-header">
            <h3 className="intelligence-title">🏆 Customer Tier Distribution</h3>
            <p className="intelligence-subtitle">Segmentation with growth analytics</p>
          </div>
          <div className="intelligence-content">
            {renderTierDistribution(marketData.customerTierDistribution)}
          </div>
        </div>

        {/* CLV Band Distribution */}
        <div className="intelligence-card">
          <div className="intelligence-header">
            <h3 className="intelligence-title">💰 CLV Band Distribution</h3>
            <p className="intelligence-subtitle">Customer value histogram</p>
          </div>
          <div className="intelligence-content">
            {renderCLVHistogram(marketData.clvBandDistribution)}
          </div>
        </div>

        {/* Risk Factor Analysis */}
        <div className="intelligence-card intelligence-card-wide">
          <div className="intelligence-header">
            <h3 className="intelligence-title">⚠️ Risk Factor Analysis</h3>
            <p className="intelligence-subtitle">Credit, property, and combined risk scoring</p>
          </div>
          <div className="intelligence-content">
            {renderRiskAnalysis(marketData.riskFactorAnalysis)}
          </div>
        </div>

        {/* Claims Impact Analysis */}
        <div className="intelligence-card intelligence-card-wide">
          <div className="intelligence-header">
            <h3 className="intelligence-title">🔍 Claims Impact Analysis</h3>
            <p className="intelligence-subtitle">Frequency, severity, and financial impact matrix</p>
          </div>
          <div className="intelligence-content">
            {renderClaimsMatrix(marketData.claimsImpactAnalysis)}
          </div>
        </div>
      </div>

      <style jsx>{`
        .market-intelligence {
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

        .intelligence-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }

        .intelligence-card {
          background: white;
          border-radius: 12px;
          padding: 1.5rem;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          border: 1px solid #e9ecef;
          transition: all 0.3s ease;
        }

        .intelligence-card:hover {
          box-shadow: 0 6px 20px rgba(0,0,0,0.15);
        }

        .intelligence-card-large {
          grid-row: span 2;
        }

        .intelligence-card-wide {
          grid-column: span 2;
        }

        .intelligence-header {
          margin-bottom: 1.5rem;
        }

        .intelligence-title {
          font-size: 1.2rem;
          color: #2c3e50;
          margin: 0 0 0.5rem 0;
          font-weight: 600;
        }

        .intelligence-subtitle {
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

        /* Benchmarking Styles */
        .benchmarking-chart {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .benchmark-product {
          border: 1px solid #e9ecef;
          border-radius: 8px;
          padding: 1rem;
        }

        .benchmark-title {
          color: #2c3e50;
          margin: 0 0 1rem 0;
          font-size: 1rem;
          font-weight: 600;
        }

        .benchmark-metrics {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .benchmark-metric {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .metric-label {
          font-weight: 600;
          color: #2c3e50;
          font-size: 0.9rem;
        }

        .metric-bars {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .metric-bar {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
        }

        .bar-label {
          width: 80px;
          color: #7f8c8d;
        }

        .bar-container {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          position: relative;
        }

        .bar-fill {
          height: 20px;
          border-radius: 10px;
          min-width: 20px;
          transition: width 0.3s ease;
        }

        .bar-fill.ours { background: #3498db; }
        .bar-fill.competitor { background: #e74c3c; }
        .bar-fill.market { background: #95a5a6; }

        .bar-value {
          font-weight: 600;
          color: #2c3e50;
          min-width: 50px;
        }

        .metric-comparison {
          display: flex;
          gap: 1rem;
        }

        .comparison-item {
          flex: 1;
          text-align: center;
          padding: 0.5rem;
          border-radius: 6px;
          border: 1px solid #e9ecef;
        }

        .comparison-item.winning {
          border-color: #27ae60;
          background: #e8f5e8;
        }

        .comparison-item.losing {
          border-color: #e74c3c;
          background: #ffebee;
        }

        .comparison-label {
          display: block;
          font-size: 0.8rem;
          color: #7f8c8d;
          margin-bottom: 0.25rem;
        }

        .comparison-value {
          font-weight: 700;
          color: #2c3e50;
        }

        /* Tier Distribution Styles */
        .tier-distribution {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .tier-chart {
          display: flex;
          height: 60px;
          border-radius: 8px;
          overflow: hidden;
        }

        .tier-segment {
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 0.8rem;
          font-weight: 600;
          transition: all 0.2s ease;
          position: relative;
        }

        .tier-segment:hover {
          transform: scaleY(1.1);
          z-index: 2;
        }

        .tier-platinum { background: linear-gradient(135deg, #667eea, #764ba2); }
        .tier-gold { background: linear-gradient(135deg, #f7971e, #ffd200); }
        .tier-silver { background: linear-gradient(135deg, #c0c0c0, #e8e8e8); color: #2c3e50; }
        .tier-bronze { background: linear-gradient(135deg, #cd7f32, #deb887); }

        .tier-content {
          text-align: center;
        }

        .tier-name {
          font-size: 0.75rem;
          margin-bottom: 0.25rem;
        }

        .tier-percentage {
          font-weight: 700;
        }

        .tier-details {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0.5rem;
        }

        .tier-detail {
          text-align: center;
          padding: 0.75rem;
          border-radius: 6px;
          border: 1px solid #e9ecef;
        }

        .detail-tier {
          font-weight: 600;
          color: #2c3e50;
          font-size: 0.85rem;
          margin-bottom: 0.25rem;
        }

        .detail-clv {
          font-weight: 700;
          color: #3498db;
          margin-bottom: 0.25rem;
        }

        .detail-growth {
          font-size: 0.8rem;
          color: #27ae60;
          font-weight: 600;
        }

        /* CLV Histogram Styles */
        .clv-histogram {
          height: 200px;
        }

        .histogram-chart {
          display: flex;
          align-items: end;
          height: 150px;
          gap: 0.25rem;
        }

        .histogram-bar {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .histogram-bar:hover .histogram-fill {
          opacity: 0.8;
          transform: scaleY(1.05);
        }

        .histogram-fill {
          width: 100%;
          transition: all 0.3s ease;
          border-radius: 4px 4px 0 0;
        }

        .histogram-label {
          margin-top: 0.5rem;
          text-align: center;
          font-size: 0.7rem;
          color: #7f8c8d;
        }

        .histogram-range {
          font-weight: 600;
          color: #2c3e50;
        }

        .histogram-count {
          font-size: 0.65rem;
          margin: 0.1rem 0;
        }

        .histogram-percentage {
          font-size: 0.65rem;
        }

        /* Risk Analysis Styles */
        .risk-analysis {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }

        .risk-category {
          border: 1px solid #e9ecef;
          border-radius: 8px;
          padding: 1rem;
        }

        .risk-category-title {
          color: #2c3e50;
          margin: 0 0 1rem 0;
          font-size: 1rem;
          font-weight: 600;
        }

        .risk-levels {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .risk-level {
          padding: 0.75rem;
          border-radius: 6px;
          border: 1px solid #e9ecef;
          transition: all 0.2s ease;
        }

        .risk-level:hover {
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .risk-low { border-left: 4px solid #27ae60; }
        .risk-medium { border-left: 4px solid #f39c12; }
        .risk-high { border-left: 4px solid #e74c3c; }

        .risk-level-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }

        .risk-level-name {
          font-weight: 600;
          color: #2c3e50;
        }

        .risk-percentage {
          font-weight: 700;
          color: #3498db;
        }

        .risk-metrics {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          color: #7f8c8d;
          margin-bottom: 0.5rem;
        }

        .risk-bar {
          height: 4px;
          background: #ecf0f1;
          border-radius: 2px;
          overflow: hidden;
        }

        .risk-bar-fill {
          height: 100%;
          background: #3498db;
          transition: width 0.3s ease;
        }

        /* Claims Matrix Styles */
        .claims-matrix {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .claims-section {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .claims-title {
          color: #2c3e50;
          margin: 0;
          font-size: 1rem;
          font-weight: 600;
          border-bottom: 2px solid #3498db;
          padding-bottom: 0.5rem;
        }

        .claims-product {
          border: 1px solid #e9ecef;
          border-radius: 6px;
          padding: 0.75rem;
        }

        .claims-product-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }

        .product-name {
          font-weight: 600;
          color: #2c3e50;
        }

        .claims-trend {
          font-size: 0.8rem;
          font-weight: 600;
          padding: 0.25rem 0.5rem;
          border-radius: 12px;
        }

        .claims-trend.positive {
          color: #e74c3c;
          background: #ffebee;
        }

        .claims-trend.negative {
          color: #27ae60;
          background: #e8f5e8;
        }

        .claims-metrics {
          font-size: 0.85rem;
          color: #7f8c8d;
        }

        .claims-rate {
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 0.25rem;
        }

        .severity-product {
          border: 1px solid #e9ecef;
          border-radius: 6px;
          padding: 0.75rem;
        }

        .severity-header {
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 0.5rem;
        }

        .severity-metrics {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .severity-metric {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
        }

        .severity-label {
          color: #7f8c8d;
        }

        .severity-value {
          font-weight: 600;
          color: #2c3e50;
        }

        .claims-financial {
          grid-column: span 3;
        }

        .financial-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
          margin-top: 1rem;
        }

        .financial-item {
          text-align: center;
          padding: 1rem;
          border: 1px solid #e9ecef;
          border-radius: 6px;
        }

        .financial-total {
          border-color: #3498db;
          background: #e3f2fd;
        }

        .financial-label {
          font-size: 0.85rem;
          color: #7f8c8d;
          margin-bottom: 0.5rem;
        }

        .financial-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: #2c3e50;
        }

        @media (max-width: 1200px) {
          .intelligence-grid {
            grid-template-columns: 1fr;
          }
          
          .intelligence-card-wide,
          .intelligence-card-large {
            grid-column: span 1;
            grid-row: span 1;
          }
          
          .risk-analysis {
            grid-template-columns: 1fr;
          }
          
          .claims-matrix {
            grid-template-columns: 1fr;
          }
          
          .financial-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .market-intelligence {
            padding: 0 1rem 2rem 1rem;
          }
          
          .tier-details {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .financial-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}