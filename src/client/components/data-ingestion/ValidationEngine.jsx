import React, { useState, useEffect } from 'react';

export default function ValidationEngine({ onNavigate }) {
  const [validationJobs, setValidationJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [validationResults, setValidationResults] = useState(null);
  const [loading, setLoading] = useState(false);

  // Sample validation jobs
  useEffect(() => {
    const sampleJobs = [
      {
        id: 'job_001',
        fileName: 'customer_data_2024.csv',
        source: 'CRM Customer 360',
        uploadTime: new Date(Date.now() - 3600000).toISOString(),
        status: 'completed',
        recordCount: 15420,
        validRecords: 14890,
        invalidRecords: 530,
        qualityScore: 96.6
      },
      {
        id: 'job_002', 
        fileName: 'policy_transactions_q4.xlsx',
        source: 'Transaction & Policy Data',
        uploadTime: new Date(Date.now() - 1800000).toISOString(),
        status: 'processing',
        recordCount: 8765,
        validRecords: null,
        invalidRecords: null,
        qualityScore: null
      },
      {
        id: 'job_003',
        fileName: 'analytics_events.csv',
        source: 'Google Analytics Data',
        uploadTime: new Date(Date.now() - 7200000).toISOString(),
        status: 'failed',
        recordCount: 0,
        validRecords: 0,
        invalidRecords: 0,
        qualityScore: 0,
        error: 'Invalid file format detected'
      }
    ];
    setValidationJobs(sampleJobs);
  }, []);

  const handleJobSelect = (job) => {
    setSelectedJob(job);
    setLoading(true);
    
    // Simulate loading validation details
    setTimeout(() => {
      if (job.status === 'completed') {
        setValidationResults({
          summary: {
            totalRecords: job.recordCount,
            validRecords: job.validRecords,
            invalidRecords: job.invalidRecords,
            duplicateRecords: 89,
            missingValues: 367,
            formatErrors: 74
          },
          validationRules: [
            {
              rule: 'Required Fields Check',
              passed: 14890,
              failed: 530,
              status: 'warning',
              details: 'Customer ID, Email fields missing in some records'
            },
            {
              rule: 'Data Type Validation',
              passed: 15346,
              failed: 74,
              status: 'success',
              details: 'Invalid date formats in transaction_date field'
            },
            {
              rule: 'Duplicate Detection',
              passed: 15331,
              failed: 89,
              status: 'info',
              details: 'Duplicate customer records based on email address'
            },
            {
              rule: 'Reference Table Check',
              passed: 15120,
              failed: 300,
              status: 'warning',
              details: 'Invalid customer tier codes found'
            }
          ],
          qualityMetrics: {
            completeness: 97.6,
            consistency: 95.2,
            accuracy: 98.1,
            validity: 96.8
          }
        });
      }
      setLoading(false);
    }, 1000);
  };

  const retryValidation = (jobId) => {
    setValidationJobs(jobs => 
      jobs.map(job => 
        job.id === jobId 
          ? { ...job, status: 'processing' }
          : job
      )
    );
    
    setTimeout(() => {
      setValidationJobs(jobs => 
        jobs.map(job => 
          job.id === jobId 
            ? { 
                ...job, 
                status: 'completed',
                validRecords: Math.floor(job.recordCount * 0.95),
                invalidRecords: Math.ceil(job.recordCount * 0.05),
                qualityScore: 95.2
              }
            : job
        )
      );
    }, 3000);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return '✅';
      case 'processing': return '⏳';
      case 'failed': return '❌';
      case 'pending': return '⏸️';
      default: return '❓';
    }
  };

  const getRuleStatusColor = (status) => {
    switch (status) {
      case 'success': return '#27ae60';
      case 'warning': return '#f39c12'; 
      case 'error': return '#e74c3c';
      case 'info': return '#3498db';
      default: return '#95a5a6';
    }
  };

  return (
    <div className="validation-engine">
      <div className="clv-card">
        <div className="clv-card-header">
          <div>
            <h2 className="clv-card-title">Data Processing & Validation</h2>
            <p className="clv-card-subtitle">
              Automated file parsing, validation rules, and data quality monitoring
            </p>
          </div>
          <button 
            className="clv-btn"
            onClick={() => onNavigate('upload')}
          >
            Upload New Data
          </button>
        </div>

        {/* Validation Jobs List */}
        <div className="validation-jobs">
          <h3>Recent Validation Jobs</h3>
          <div className="jobs-table">
            {validationJobs.map(job => (
              <div 
                key={job.id} 
                className={`job-row ${selectedJob?.id === job.id ? 'selected' : ''}`}
                onClick={() => handleJobSelect(job)}
              >
                <div className="job-basic-info">
                  <span className="job-status">
                    {getStatusIcon(job.status)}
                  </span>
                  <div className="job-details">
                    <div className="job-name">{job.fileName}</div>
                    <div className="job-meta">
                      {job.source} • {formatDate(job.uploadTime)}
                    </div>
                  </div>
                </div>
                
                <div className="job-metrics">
                  <div className="metric">
                    <span className="metric-label">Records</span>
                    <span className="metric-value">{job.recordCount.toLocaleString()}</span>
                  </div>
                  
                  {job.status === 'completed' && (
                    <>
                      <div className="metric">
                        <span className="metric-label">Valid</span>
                        <span className="metric-value success">
                          {job.validRecords.toLocaleString()}
                        </span>
                      </div>
                      <div className="metric">
                        <span className="metric-label">Invalid</span>
                        <span className="metric-value error">
                          {job.invalidRecords.toLocaleString()}
                        </span>
                      </div>
                      <div className="metric">
                        <span className="metric-label">Quality Score</span>
                        <span className="metric-value">{job.qualityScore}%</span>
                      </div>
                    </>
                  )}
                  
                  {job.status === 'processing' && (
                    <div className="processing-indicator">
                      <div className="clv-spinner"></div>
                      <span>Processing...</span>
                    </div>
                  )}
                  
                  {job.status === 'failed' && (
                    <div className="error-info">
                      <span className="error-text">{job.error}</span>
                      <button 
                        className="clv-btn warning"
                        onClick={(e) => {
                          e.stopPropagation();
                          retryValidation(job.id);
                        }}
                      >
                        Retry
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Validation Results Detail */}
        {selectedJob && (
          <div className="validation-results">
            <h3>Validation Results: {selectedJob.fileName}</h3>
            
            {loading && (
              <div className="clv-loading">
                <div className="clv-spinner"></div>
                Loading validation details...
              </div>
            )}

            {!loading && validationResults && (
              <>
                {/* Summary Cards */}
                <div className="results-summary">
                  <div className="summary-card">
                    <div className="summary-number">{validationResults.summary.totalRecords.toLocaleString()}</div>
                    <div className="summary-label">Total Records</div>
                  </div>
                  <div className="summary-card success">
                    <div className="summary-number">{validationResults.summary.validRecords.toLocaleString()}</div>
                    <div className="summary-label">Valid Records</div>
                  </div>
                  <div className="summary-card error">
                    <div className="summary-number">{validationResults.summary.invalidRecords.toLocaleString()}</div>
                    <div className="summary-label">Invalid Records</div>
                  </div>
                  <div className="summary-card warning">
                    <div className="summary-number">{validationResults.summary.duplicateRecords}</div>
                    <div className="summary-label">Duplicates</div>
                  </div>
                </div>

                {/* Validation Rules */}
                <div className="validation-rules">
                  <h4>Validation Rules Results</h4>
                  {validationResults.validationRules.map((rule, index) => (
                    <div key={index} className="rule-result">
                      <div className="rule-header">
                        <span className="rule-name">{rule.rule}</span>
                        <span 
                          className="rule-status" 
                          style={{ color: getRuleStatusColor(rule.status) }}
                        >
                          ●
                        </span>
                      </div>
                      <div className="rule-metrics">
                        <span className="passed">✓ {rule.passed.toLocaleString()} passed</span>
                        <span className="failed">✗ {rule.failed.toLocaleString()} failed</span>
                      </div>
                      <div className="rule-details">{rule.details}</div>
                    </div>
                  ))}
                </div>

                {/* Quality Metrics */}
                <div className="quality-metrics">
                  <h4>Data Quality Metrics</h4>
                  <div className="metrics-grid">
                    {Object.entries(validationResults.qualityMetrics).map(([key, value]) => (
                      <div key={key} className="quality-metric">
                        <div className="metric-name">{key.charAt(0).toUpperCase() + key.slice(1)}</div>
                        <div className="metric-bar">
                          <div 
                            className="metric-fill"
                            style={{ 
                              width: `${value}%`,
                              background: value >= 95 ? '#27ae60' : value >= 85 ? '#f39c12' : '#e74c3c'
                            }}
                          ></div>
                        </div>
                        <div className="metric-percentage">{value}%</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="validation-actions">
                  <button 
                    className="clv-btn success"
                    onClick={() => onNavigate('preview')}
                  >
                    Preview Data
                  </button>
                  <button 
                    className="clv-btn"
                    onClick={() => onNavigate('audit')}
                  >
                    View Audit Log
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <style jsx>{`
        .validation-engine {
          max-width: 1200px;
        }

        .validation-jobs {
          margin: 2rem 0;
        }

        .jobs-table {
          border: 1px solid #e9ecef;
          border-radius: 4px;
          overflow: hidden;
        }

        .job-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          border-bottom: 1px solid #e9ecef;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .job-row:hover {
          background: #f8f9fa;
        }

        .job-row.selected {
          background: #e3f2fd;
          border-left: 4px solid #3498db;
        }

        .job-basic-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .job-status {
          font-size: 1.2rem;
        }

        .job-name {
          font-weight: 500;
          color: #2c3e50;
        }

        .job-meta {
          font-size: 0.9rem;
          color: #7f8c8d;
        }

        .job-metrics {
          display: flex;
          gap: 2rem;
          align-items: center;
        }

        .metric {
          text-align: center;
        }

        .metric-label {
          display: block;
          font-size: 0.8rem;
          color: #7f8c8d;
        }

        .metric-value {
          display: block;
          font-weight: 500;
          color: #2c3e50;
        }

        .metric-value.success { color: #27ae60; }
        .metric-value.error { color: #e74c3c; }

        .processing-indicator {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #3498db;
        }

        .error-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .error-text {
          color: #e74c3c;
          font-size: 0.9rem;
        }

        .validation-results {
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid #e9ecef;
        }

        .results-summary {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin: 1rem 0 2rem 0;
        }

        .summary-card {
          text-align: center;
          padding: 1.5rem;
          background: #f8f9fa;
          border-radius: 4px;
          border-left: 4px solid #3498db;
        }

        .summary-card.success { border-color: #27ae60; }
        .summary-card.error { border-color: #e74c3c; }
        .summary-card.warning { border-color: #f39c12; }

        .summary-number {
          font-size: 2rem;
          font-weight: 600;
          color: #2c3e50;
        }

        .summary-label {
          margin-top: 0.5rem;
          color: #7f8c8d;
        }

        .validation-rules {
          margin: 2rem 0;
        }

        .rule-result {
          padding: 1rem;
          border: 1px solid #e9ecef;
          border-radius: 4px;
          margin-bottom: 1rem;
        }

        .rule-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }

        .rule-name {
          font-weight: 500;
          color: #2c3e50;
        }

        .rule-status {
          font-size: 1.2rem;
        }

        .rule-metrics {
          display: flex;
          gap: 1rem;
          margin-bottom: 0.5rem;
        }

        .passed { color: #27ae60; }
        .failed { color: #e74c3c; }

        .rule-details {
          font-size: 0.9rem;
          color: #7f8c8d;
          font-style: italic;
        }

        .quality-metrics {
          margin: 2rem 0;
        }

        .metrics-grid {
          display: grid;
          gap: 1rem;
        }

        .quality-metric {
          display: grid;
          grid-template-columns: 120px 1fr 60px;
          gap: 1rem;
          align-items: center;
        }

        .metric-name {
          font-weight: 500;
          color: #2c3e50;
        }

        .metric-bar {
          height: 8px;
          background: #ecf0f1;
          border-radius: 4px;
          overflow: hidden;
        }

        .metric-fill {
          height: 100%;
          border-radius: 4px;
          transition: width 0.3s;
        }

        .metric-percentage {
          text-align: right;
          font-weight: 500;
          color: #2c3e50;
        }

        .validation-actions {
          display: flex;
          gap: 1rem;
          justify-content: flex-end;
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid #e9ecef;
        }
      `}</style>
    </div>
  );
}