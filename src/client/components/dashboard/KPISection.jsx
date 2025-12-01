import React, { useState } from 'react';

export default function KPISection({ refreshing }) {
  const [selectedKPI, setSelectedKPI] = useState(null);

  // Mock data for KPIs with historical trends
  const kpiData = {
    renewalConversion: {
      current: 84.2,
      target: 85.0,
      trend: +2.1,
      historical: [78.5, 79.2, 81.1, 82.8, 84.2],
      period: 'Last 5 quarters'
    },
    churnRate: {
      current: 12.8,
      target: 10.0,
      trend: -1.4,
      projected: 11.2,
      confidence: 87,
      historical: [15.1, 14.2, 13.6, 12.8],
      period: 'Last 4 quarters'
    },
    avgCLV: {
      overall: 15420,
      trend: +8.3,
      tiers: {
        platinum: { value: 45680, count: 1247, trend: +12.1 },
        gold: { value: 28940, count: 3892, trend: +6.8 },
        silver: { value: 18260, count: 8471, trend: +4.2 },
        bronze: { value: 9850, count: 12658, trend: +2.1 }
      }
    },
    campaignROI: {
      current: 340,
      target: 320,
      trend: +15.2,
      historical: [285, 298, 315, 332, 340],
      topCampaign: { name: 'Premium Renewal', roi: 425 }
    },
    projectedRenewals: {
      next30: { value: 2847, confidence: 92 },
      next60: { value: 5234, confidence: 87 },
      next90: { value: 7891, confidence: 82 },
      total: 15972,
      averageConfidence: 87
    }
  };

  const handleKPIDrillDown = (kpiType) => {
    setSelectedKPI(kpiType);
    // Simulate drill-down navigation
    console.log(`Drilling down into ${kpiType} details`);
  };

  const renderTrendArrow = (trend) => {
    if (trend > 0) return <span className="trend positive">↗ +{trend}%</span>;
    if (trend < 0) return <span className="trend negative">↘ {trend}%</span>;
    return <span className="trend neutral">→ {trend}%</span>;
  };

  const renderMiniChart = (data, color = '#3498db') => (
    <div className="mini-chart">
      <svg width="80" height="30" viewBox="0 0 80 30">
        <path
          d={`M 5,${30 - (data[0] / Math.max(...data)) * 25} ${data.map((val, i) => 
            `L ${5 + (i * 70 / (data.length - 1))},${30 - (val / Math.max(...data)) * 25}`
          ).join(' ')}`}
          fill="none"
          stroke={color}
          strokeWidth="2"
        />
        {data.map((val, i) => (
          <circle
            key={i}
            cx={5 + (i * 70 / (data.length - 1))}
            cy={30 - (val / Math.max(...data)) * 25}
            r="2"
            fill={color}
          />
        ))}
      </svg>
    </div>
  );

  return (
    <section className="kpi-section">
      <div className="section-header">
        <h2 className="section-title">Enhanced Performance KPIs</h2>
        <p className="section-subtitle">Real-time metrics with predictive analytics and historical trends</p>
      </div>

      <div className="kpi-grid">
        {/* Renewal Conversion Rate */}
        <div 
          className="kpi-card clickable"
          onClick={() => handleKPIDrillDown('renewal-conversion')}
        >
          <div className="kpi-header">
            <div className="kpi-icon">📈</div>
            <div className="kpi-meta">
              <h3 className="kpi-title">Renewal Conversion Rate</h3>
              <p className="kpi-period">{kpiData.renewalConversion.period}</p>
            </div>
          </div>
          <div className="kpi-content">
            <div className="kpi-main-value">
              <span className="kpi-value">{kpiData.renewalConversion.current}%</span>
              {renderTrendArrow(kpiData.renewalConversion.trend)}
            </div>
            <div className="kpi-target">
              Target: {kpiData.renewalConversion.target}%
            </div>
            {renderMiniChart(kpiData.renewalConversion.historical, '#27ae60')}
          </div>
        </div>

        {/* Churn Rate */}
        <div 
          className="kpi-card clickable"
          onClick={() => handleKPIDrillDown('churn-rate')}
        >
          <div className="kpi-header">
            <div className="kpi-icon">⚠️</div>
            <div className="kpi-meta">
              <h3 className="kpi-title">Churn Rate</h3>
              <p className="kpi-period">With 90-day projection</p>
            </div>
          </div>
          <div className="kpi-content">
            <div className="kpi-main-value">
              <span className="kpi-value">{kpiData.churnRate.current}%</span>
              {renderTrendArrow(kpiData.churnRate.trend)}
            </div>
            <div className="kpi-projection">
              Projected: {kpiData.churnRate.projected}% ({kpiData.churnRate.confidence}% confidence)
            </div>
            {renderMiniChart(kpiData.churnRate.historical, '#e74c3c')}
          </div>
        </div>

        {/* Average CLV by Tiers */}
        <div 
          className="kpi-card kpi-card-wide clickable"
          onClick={() => handleKPIDrillDown('clv-tiers')}
        >
          <div className="kpi-header">
            <div className="kpi-icon">💎</div>
            <div className="kpi-meta">
              <h3 className="kpi-title">Average CLV by Tiers</h3>
              <p className="kpi-period">Segmented customer value analysis</p>
            </div>
          </div>
          <div className="kpi-content">
            <div className="kpi-main-value">
              <span className="kpi-value">${kpiData.avgCLV.overall.toLocaleString()}</span>
              {renderTrendArrow(kpiData.avgCLV.trend)}
            </div>
            <div className="clv-tiers">
              {Object.entries(kpiData.avgCLV.tiers).map(([tier, data]) => (
                <div key={tier} className={`tier-item tier-${tier}`}>
                  <div className="tier-label">{tier.charAt(0).toUpperCase() + tier.slice(1)}</div>
                  <div className="tier-value">${data.value.toLocaleString()}</div>
                  <div className="tier-count">{data.count.toLocaleString()} customers</div>
                  <div className="tier-trend">{data.trend > 0 ? '+' : ''}{data.trend}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Campaign ROI */}
        <div 
          className="kpi-card clickable"
          onClick={() => handleKPIDrillDown('campaign-roi')}
        >
          <div className="kpi-header">
            <div className="kpi-icon">🎯</div>
            <div className="kpi-meta">
              <h3 className="kpi-title">Campaign ROI</h3>
              <p className="kpi-period">Historical & current performance</p>
            </div>
          </div>
          <div className="kpi-content">
            <div className="kpi-main-value">
              <span className="kpi-value">{kpiData.campaignROI.current}%</span>
              {renderTrendArrow(kpiData.campaignROI.trend)}
            </div>
            <div className="kpi-detail">
              Top: {kpiData.campaignROI.topCampaign.name} ({kpiData.campaignROI.topCampaign.roi}%)
            </div>
            {renderMiniChart(kpiData.campaignROI.historical, '#f39c12')}
          </div>
        </div>

        {/* Projected Renewals */}
        <div 
          className="kpi-card clickable"
          onClick={() => handleKPIDrillDown('projected-renewals')}
        >
          <div className="kpi-header">
            <div className="kpi-icon">🔮</div>
            <div className="kpi-meta">
              <h3 className="kpi-title">Projected Renewals</h3>
              <p className="kpi-period">With confidence intervals</p>
            </div>
          </div>
          <div className="kpi-content">
            <div className="kpi-main-value">
              <span className="kpi-value">{kpiData.projectedRenewals.total.toLocaleString()}</span>
              <span className="confidence">({kpiData.projectedRenewals.averageConfidence}% confidence)</span>
            </div>
            <div className="renewal-forecast">
              <div className="forecast-item">
                <span className="forecast-period">30d:</span>
                <span className="forecast-value">{kpiData.projectedRenewals.next30.value.toLocaleString()}</span>
                <span className="forecast-confidence">({kpiData.projectedRenewals.next30.confidence}%)</span>
              </div>
              <div className="forecast-item">
                <span className="forecast-period">60d:</span>
                <span className="forecast-value">{kpiData.projectedRenewals.next60.value.toLocaleString()}</span>
                <span className="forecast-confidence">({kpiData.projectedRenewals.next60.confidence}%)</span>
              </div>
              <div className="forecast-item">
                <span className="forecast-period">90d:</span>
                <span className="forecast-value">{kpiData.projectedRenewals.next90.value.toLocaleString()}</span>
                <span className="forecast-confidence">({kpiData.projectedRenewals.next90.confidence}%)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .kpi-section {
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

        .kpi-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .kpi-card {
          background: white;
          border-radius: 12px;
          padding: 1.5rem;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          border: 1px solid #e9ecef;
          transition: all 0.3s ease;
          position: relative;
        }

        .kpi-card.clickable {
          cursor: pointer;
        }

        .kpi-card.clickable:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.15);
          border-color: #3498db;
        }

        .kpi-card-wide {
          grid-column: span 2;
        }

        .kpi-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .kpi-icon {
          font-size: 2rem;
          background: #f8f9fa;
          padding: 0.75rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 60px;
          min-height: 60px;
        }

        .kpi-meta {
          flex: 1;
        }

        .kpi-title {
          font-size: 1.1rem;
          color: #2c3e50;
          margin: 0 0 0.25rem 0;
          font-weight: 600;
        }

        .kpi-period {
          font-size: 0.85rem;
          color: #7f8c8d;
          margin: 0;
        }

        .kpi-content {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .kpi-main-value {
          display: flex;
          align-items: baseline;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .kpi-value {
          font-size: 2.2rem;
          font-weight: 700;
          color: #2c3e50;
        }

        .trend {
          font-size: 0.9rem;
          font-weight: 600;
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          white-space: nowrap;
        }

        .trend.positive {
          color: #27ae60;
          background: #e8f5e8;
        }

        .trend.negative {
          color: #e74c3c;
          background: #ffebee;
        }

        .trend.neutral {
          color: #7f8c8d;
          background: #f8f9fa;
        }

        .kpi-target,
        .kpi-projection,
        .kpi-detail {
          font-size: 0.9rem;
          color: #7f8c8d;
        }

        .confidence {
          font-size: 0.9rem;
          color: #7f8c8d;
          font-weight: 500;
        }

        .mini-chart {
          margin-top: 0.5rem;
          opacity: 0.8;
        }

        .clv-tiers {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
          margin-top: 0.5rem;
        }

        .tier-item {
          text-align: center;
          padding: 0.75rem;
          border-radius: 8px;
          border: 2px solid transparent;
          transition: all 0.2s;
        }

        .tier-item:hover {
          transform: translateY(-1px);
        }

        .tier-platinum {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .tier-gold {
          background: linear-gradient(135deg, #f7971e 0%, #ffd200 100%);
          color: white;
        }

        .tier-silver {
          background: linear-gradient(135deg, #c0c0c0 0%, #e8e8e8 100%);
          color: #2c3e50;
        }

        .tier-bronze {
          background: linear-gradient(135deg, #cd7f32 0%, #deb887 100%);
          color: white;
        }

        .tier-label {
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 0.25rem;
          opacity: 0.9;
        }

        .tier-value {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 0.25rem;
        }

        .tier-count {
          font-size: 0.75rem;
          opacity: 0.8;
          margin-bottom: 0.25rem;
        }

        .tier-trend {
          font-size: 0.8rem;
          font-weight: 600;
          opacity: 0.9;
        }

        .renewal-forecast {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .forecast-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.5rem;
          background: #f8f9fa;
          border-radius: 6px;
        }

        .forecast-period {
          font-weight: 600;
          color: #2c3e50;
          min-width: 30px;
        }

        .forecast-value {
          font-weight: 600;
          color: #3498db;
        }

        .forecast-confidence {
          font-size: 0.85rem;
          color: #7f8c8d;
        }

        @media (max-width: 1200px) {
          .kpi-card-wide {
            grid-column: span 1;
          }
          
          .clv-tiers {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .kpi-section {
            padding: 0 1rem 2rem 1rem;
          }
          
          .kpi-grid {
            grid-template-columns: 1fr;
          }
          
          .clv-tiers {
            grid-template-columns: 1fr;
          }
          
          .kpi-header {
            flex-direction: column;
            text-align: center;
          }
          
          .kpi-main-value {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}