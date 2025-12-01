import React, { useState, useEffect } from 'react';
import UploadCenter from './data-ingestion/UploadCenter.jsx';
import ValidationEngine from './data-ingestion/ValidationEngine.jsx';
import PreviewMonitor from './data-ingestion/PreviewMonitor.jsx';
import AuditLogs from './data-ingestion/AuditLogs.jsx';
import Settings from './data-ingestion/Settings.jsx';

// This component can be embedded directly into an existing tab structure
export default function DataIngestionContent() {
  const [activeSection, setActiveSection] = useState('upload');
  
  const navigateToSection = (section) => {
    setActiveSection(section);
  };

  const sections = [
    { id: 'upload', label: 'Upload Center', icon: '📁', description: 'Upload and manage data files' },
    { id: 'validation', label: 'Validation', icon: '✅', description: 'Data quality and validation' },
    { id: 'preview', label: 'Preview', icon: '👁️', description: 'Monitor and preview data' },
    { id: 'audit', label: 'Audit Logs', icon: '📋', description: 'Track all activities' },
    { id: 'settings', label: 'Settings', icon: '⚙️', description: 'Configure system settings' }
  ];

  const renderSectionContent = () => {
    switch(activeSection) {
      case 'validation':
        return <ValidationEngine onNavigate={navigateToSection} />;
      case 'preview':
        return <PreviewMonitor onNavigate={navigateToSection} />;
      case 'audit':
        return <AuditLogs onNavigate={navigateToSection} />;
      case 'settings':
        return <Settings onNavigate={navigateToSection} />;
      default:
        return <UploadCenter onNavigate={navigateToSection} />;
    }
  };

  // Auto-detect if this is inside an existing tab structure and adjust styling accordingly
  useEffect(() => {
    const existingTabContainer = document.querySelector('.tab-content, .tab-pane, [role="tabpanel"]');
    if (existingTabContainer) {
      document.body.classList.add('embedded-data-ingestion');
    }
  }, []);

  return (
    <div className="data-ingestion-content">
      {/* Data Ingestion Header */}
      <div className="data-ingestion-header">
        <div className="header-content">
          <h2>Data Ingestion & Management</h2>
          <p>Complete data pipeline management - from upload to validation and monitoring</p>
        </div>
        <div className="header-stats">
          <div className="stat-item">
            <span className="stat-value">15,420</span>
            <span className="stat-label">Records Processed</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">96.8%</span>
            <span className="stat-label">Quality Score</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">5</span>
            <span className="stat-label">Active Sources</span>
          </div>
        </div>
      </div>

      {/* Section Navigation */}
      <div className="data-ingestion-nav">
        {sections.map(section => (
          <button
            key={section.id}
            className={`section-btn ${activeSection === section.id ? 'active' : ''}`}
            onClick={() => setActiveSection(section.id)}
            title={section.description}
          >
            <span className="section-icon">{section.icon}</span>
            <div className="section-text">
              <span className="section-label">{section.label}</span>
              <small className="section-desc">{section.description}</small>
            </div>
          </button>
        ))}
      </div>

      {/* Section Content */}
      <div className="section-content">
        {renderSectionContent()}
      </div>

      <style jsx>{`
        .data-ingestion-content {
          max-width: 1400px;
          width: 100%;
        }

        .data-ingestion-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          padding: 1.5rem;
          background: linear-gradient(135deg, #3498db 0%, #2c3e50 100%);
          color: white;
          border-radius: 8px;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .header-content h2 {
          margin: 0 0 0.5rem 0;
          font-size: 1.5rem;
          font-weight: 600;
        }

        .header-content p {
          margin: 0;
          opacity: 0.9;
          font-size: 0.95rem;
        }

        .header-stats {
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
        }

        .stat-item {
          text-align: center;
          min-width: 80px;
        }

        .stat-value {
          display: block;
          font-size: 1.5rem;
          font-weight: 700;
          line-height: 1.2;
        }

        .stat-label {
          display: block;
          font-size: 0.8rem;
          opacity: 0.8;
          margin-top: 0.25rem;
        }

        .data-ingestion-nav {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 0.75rem;
          margin-bottom: 2rem;
        }

        .section-btn {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background: white;
          border: 2px solid #e9ecef;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
          text-align: left;
          position: relative;
          overflow: hidden;
        }

        .section-btn:hover {
          border-color: #3498db;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(52, 152, 219, 0.2);
        }

        .section-btn.active {
          border-color: #3498db;
          background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);
          color: white;
          box-shadow: 0 4px 16px rgba(52, 152, 219, 0.3);
        }

        .section-icon {
          font-size: 2rem;
          min-width: 2rem;
        }

        .section-text {
          flex: 1;
        }

        .section-label {
          display: block;
          font-weight: 600;
          font-size: 1rem;
          margin-bottom: 0.25rem;
        }

        .section-desc {
          display: block;
          opacity: 0.7;
          font-size: 0.8rem;
          line-height: 1.3;
        }

        .section-btn.active .section-desc {
          opacity: 0.9;
        }

        .section-content {
          background: white;
          border-radius: 8px;
          min-height: 400px;
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .data-ingestion-nav {
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          }
          
          .header-stats {
            gap: 1rem;
          }
        }

        @media (max-width: 768px) {
          .data-ingestion-header {
            flex-direction: column;
            text-align: center;
          }
          
          .header-stats {
            justify-content: center;
          }
          
          .data-ingestion-nav {
            grid-template-columns: 1fr;
          }
          
          .section-btn {
            flex-direction: column;
            text-align: center;
          }
        }

        @media (max-width: 480px) {
          .data-ingestion-nav {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .section-text {
            display: none;
          }
          
          .section-btn {
            aspect-ratio: 1;
            justify-content: center;
            padding: 0.75rem;
          }
          
          .section-icon {
            font-size: 1.5rem;
          }
        }

        /* Embedded mode adjustments */
        :global(.embedded-data-ingestion) .data-ingestion-content {
          padding: 0;
        }
        
        :global(.embedded-data-ingestion) .data-ingestion-header {
          margin: -1.5rem -1.5rem 2rem -1.5rem;
        }
      `}</style>
    </div>
  );
}

// Alternative export for direct embedding in existing tab systems
export { DataIngestionContent };