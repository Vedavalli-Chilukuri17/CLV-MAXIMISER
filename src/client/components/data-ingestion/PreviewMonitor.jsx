import React, { useState, useEffect } from 'react';

export default function PreviewMonitor({ onNavigate }) {
  const [selectedDataset, setSelectedDataset] = useState('customer_data');
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage] = useState(10);
  const [sortField, setSortField] = useState('');
  const [sortDirection, setSortDirection] = useState('asc');
  const [filterValue, setFilterValue] = useState('');
  const [previewData, setPreviewData] = useState([]);
  const [metadata, setMetadata] = useState({});
  const [loading, setLoading] = useState(true);

  const datasets = [
    { 
      id: 'customer_data', 
      label: 'Customer Master Data',
      table: 'Customer_Master',
      recordCount: 15420,
      lastUpdated: '2024-01-15T10:30:00Z',
      status: 'active'
    },
    { 
      id: 'policy_data', 
      label: 'Policy Records',
      table: 'Policy_Records', 
      recordCount: 8765,
      lastUpdated: '2024-01-15T09:45:00Z',
      status: 'active'
    },
    { 
      id: 'analytics_data', 
      label: 'Analytics Events',
      table: 'Analytics_Events',
      recordCount: 45230,
      lastUpdated: '2024-01-15T11:15:00Z',
      status: 'processing'
    },
    { 
      id: 'engagement_data', 
      label: 'Engagement History',
      table: 'Engagement_History',
      recordCount: 23156,
      lastUpdated: '2024-01-14T16:20:00Z',
      status: 'active'
    }
  ];

  useEffect(() => {
    loadPreviewData();
  }, [selectedDataset, currentPage, sortField, sortDirection]);

  const loadPreviewData = () => {
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const sampleData = generateSampleData(selectedDataset);
      setPreviewData(sampleData.records);
      setMetadata(sampleData.metadata);
      setLoading(false);
    }, 800);
  };

  const generateSampleData = (datasetId) => {
    const baseData = {
      customer_data: {
        metadata: {
          totalRecords: 15420,
          columns: 8,
          lastIngestionDate: '2024-01-15T10:30:00Z',
          source: 'CRM Customer 360',
          qualityScore: 96.6
        },
        records: [
          {
            sys_id: 'cust_001',
            customer_id: 'CUST-789123',
            name: 'Sarah Johnson',
            email: 'sarah.johnson@email.com',
            tier: 'Premium',
            clv_score: 8.7,
            last_interaction: '2024-01-14',
            validation_status: 'valid'
          },
          {
            sys_id: 'cust_002',
            customer_id: 'CUST-456789',
            name: 'Michael Chen',
            email: 'michael.chen@company.com',
            tier: 'Gold',
            clv_score: 7.2,
            last_interaction: '2024-01-13',
            validation_status: 'valid'
          },
          {
            sys_id: 'cust_003',
            customer_id: 'CUST-234567',
            name: 'Emma Wilson',
            email: 'emma.wilson@domain.com',
            tier: 'Silver',
            clv_score: 5.8,
            last_interaction: '2024-01-12',
            validation_status: 'warning'
          }
        ]
      },
      policy_data: {
        metadata: {
          totalRecords: 8765,
          columns: 6,
          lastIngestionDate: '2024-01-15T09:45:00Z',
          source: 'Transaction & Policy Data',
          qualityScore: 94.2
        },
        records: [
          {
            sys_id: 'pol_001',
            policy_id: 'POL-2024-001',
            customer_id: 'CUST-789123',
            product_type: 'Auto Insurance',
            premium_amount: '$1,250.00',
            status: 'Active',
            validation_status: 'valid'
          },
          {
            sys_id: 'pol_002',
            policy_id: 'POL-2024-002',
            customer_id: 'CUST-456789',
            product_type: 'Home Insurance',
            premium_amount: '$890.00',
            status: 'Active',
            validation_status: 'valid'
          }
        ]
      },
      analytics_data: {
        metadata: {
          totalRecords: 45230,
          columns: 7,
          lastIngestionDate: '2024-01-15T11:15:00Z',
          source: 'Google Analytics Data',
          qualityScore: 98.1
        },
        records: [
          {
            sys_id: 'ana_001',
            session_id: 'GA-2024-001',
            customer_id: 'CUST-789123',
            page_views: 15,
            session_duration: '00:12:34',
            conversion_event: 'Quote Request',
            event_value: '$2,500',
            validation_status: 'valid'
          }
        ]
      },
      engagement_data: {
        metadata: {
          totalRecords: 23156,
          columns: 6,
          lastIngestionDate: '2024-01-14T16:20:00Z',
          source: 'Customer Engagement Data',
          qualityScore: 92.8
        },
        records: [
          {
            sys_id: 'eng_001',
            interaction_id: 'INT-2024-001',
            customer_id: 'CUST-789123',
            channel: 'Email',
            interaction_type: 'Newsletter Open',
            timestamp: '2024-01-14T14:30:00Z',
            validation_status: 'valid'
          }
        ]
      }
    };
    
    return baseData[datasetId] || baseData.customer_data;
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filteredData = previewData.filter(record => 
    !filterValue || Object.values(record).some(value => 
      String(value).toLowerCase().includes(filterValue.toLowerCase())
    )
  );

  const paginatedData = filteredData.slice(
    (currentPage - 1) * recordsPerPage,
    currentPage * recordsPerPage
  );

  const totalPages = Math.ceil(filteredData.length / recordsPerPage);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const getValidationStatusIcon = (status) => {
    switch (status) {
      case 'valid': return '✅';
      case 'warning': return '⚠️';
      case 'error': return '❌';
      default: return '❓';
    }
  };

  const currentDataset = datasets.find(d => d.id === selectedDataset);

  return (
    <div className="preview-monitor">
      <div className="clv-card">
        <div className="clv-card-header">
          <div>
            <h2 className="clv-card-title">Data Preview & Metadata Tracking</h2>
            <p className="clv-card-subtitle">
              Monitor ingested records with real-time validation and metadata insights
            </p>
          </div>
          <button 
            className="clv-btn"
            onClick={() => onNavigate('audit')}
          >
            View Audit Logs
          </button>
        </div>

        {/* Dataset Selector */}
        <div className="dataset-selector">
          <div className="clv-form-group">
            <label className="clv-form-label">Select Dataset</label>
            <select 
              className="clv-form-select"
              value={selectedDataset}
              onChange={(e) => setSelectedDataset(e.target.value)}
            >
              {datasets.map(dataset => (
                <option key={dataset.id} value={dataset.id}>
                  {dataset.label} ({dataset.recordCount.toLocaleString()} records)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Metadata Dashboard */}
        {currentDataset && (
          <div className="metadata-dashboard">
            <h3>Dataset Overview: {currentDataset.label}</h3>
            <div className="metadata-cards">
              <div className="metadata-card">
                <div className="metadata-value">{currentDataset.recordCount.toLocaleString()}</div>
                <div className="metadata-label">Total Records</div>
              </div>
              <div className="metadata-card">
                <div className="metadata-value">{metadata.columns || 0}</div>
                <div className="metadata-label">Columns</div>
              </div>
              <div className="metadata-card">
                <div className="metadata-value">{metadata.qualityScore || 0}%</div>
                <div className="metadata-label">Quality Score</div>
              </div>
              <div className="metadata-card">
                <div className="metadata-value">
                  <span className={`clv-status ${currentDataset.status}`}>
                    {currentDataset.status === 'active' && '🟢 Active'}
                    {currentDataset.status === 'processing' && '🟡 Processing'}
                    {currentDataset.status === 'error' && '🔴 Error'}
                  </span>
                </div>
                <div className="metadata-label">Status</div>
              </div>
            </div>
            
            <div className="metadata-details">
              <div className="detail-item">
                <span className="detail-label">Source:</span>
                <span className="detail-value">{metadata.source}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Target Table:</span>
                <span className="detail-value">{currentDataset.table}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Last Updated:</span>
                <span className="detail-value">{formatDate(currentDataset.lastUpdated)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Data Controls */}
        <div className="data-controls">
          <div className="search-filter">
            <input
              type="text"
              className="clv-form-input"
              placeholder="Filter records..."
              value={filterValue}
              onChange={(e) => setFilterValue(e.target.value)}
            />
          </div>
          
          <div className="view-controls">
            <span>Records per page: {recordsPerPage}</span>
            <button 
              className="clv-btn secondary"
              onClick={loadPreviewData}
            >
              🔄 Refresh
            </button>
          </div>
        </div>

        {/* Data Preview Table */}
        <div className="data-preview">
          {loading ? (
            <div className="clv-loading">
              <div className="clv-spinner"></div>
              Loading preview data...
            </div>
          ) : (
            <>
              <div className="table-container">
                <table className="clv-table preview-table">
                  <thead>
                    <tr>
                      {paginatedData.length > 0 && Object.keys(paginatedData[0]).map(field => (
                        <th 
                          key={field}
                          className={field === 'validation_status' ? 'validation-column' : 'sortable'}
                          onClick={() => field !== 'validation_status' && handleSort(field)}
                        >
                          {field.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                          {field === sortField && (
                            <span className="sort-indicator">
                              {sortDirection === 'asc' ? ' ↑' : ' ↓'}
                            </span>
                          )}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedData.map((record, index) => (
                      <tr key={record.sys_id || index}>
                        {Object.entries(record).map(([field, value]) => (
                          <td key={field}>
                            {field === 'validation_status' ? (
                              <span className={`validation-status ${value}`}>
                                {getValidationStatusIcon(value)} {value}
                              </span>
                            ) : (
                              String(value)
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="pagination">
                <div className="pagination-info">
                  Showing {((currentPage - 1) * recordsPerPage) + 1} to {Math.min(currentPage * recordsPerPage, filteredData.length)} of {filteredData.length} records
                  {filteredData.length !== previewData.length && ` (filtered from ${previewData.length})`}
                </div>
                <div className="pagination-controls">
                  <button 
                    className="clv-btn secondary"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(1)}
                  >
                    First
                  </button>
                  <button 
                    className="clv-btn secondary"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                  >
                    Previous
                  </button>
                  <span className="page-indicator">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button 
                    className="clv-btn secondary"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(currentPage + 1)}
                  >
                    Next
                  </button>
                  <button 
                    className="clv-btn secondary"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(totalPages)}
                  >
                    Last
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <style jsx>{`
        .preview-monitor {
          max-width: 1400px;
        }

        .dataset-selector {
          margin: 1.5rem 0;
        }

        .metadata-dashboard {
          margin: 2rem 0;
          padding: 1.5rem;
          background: #f8f9fa;
          border-radius: 4px;
        }

        .metadata-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin: 1rem 0;
        }

        .metadata-card {
          text-align: center;
          padding: 1.5rem;
          background: white;
          border-radius: 4px;
          border: 1px solid #e9ecef;
        }

        .metadata-value {
          font-size: 2rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 0.5rem;
        }

        .metadata-label {
          color: #7f8c8d;
          font-size: 0.9rem;
        }

        .metadata-details {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1rem;
          margin-top: 1rem;
        }

        .detail-item {
          display: flex;
          justify-content: space-between;
          padding: 0.5rem 1rem;
          background: white;
          border-radius: 4px;
          border: 1px solid #e9ecef;
        }

        .detail-label {
          font-weight: 500;
          color: #2c3e50;
        }

        .detail-value {
          color: #7f8c8d;
        }

        .data-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin: 2rem 0 1rem 0;
          gap: 1rem;
        }

        .search-filter {
          flex: 1;
          max-width: 300px;
        }

        .view-controls {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .table-container {
          overflow-x: auto;
          border: 1px solid #e9ecef;
          border-radius: 4px;
        }

        .preview-table {
          margin: 0;
        }

        .sortable {
          cursor: pointer;
          user-select: none;
        }

        .sortable:hover {
          background: #e9ecef;
        }

        .validation-column {
          width: 120px;
        }

        .sort-indicator {
          margin-left: 0.5rem;
          color: #3498db;
        }

        .validation-status {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.8rem;
        }

        .validation-status.valid { color: #27ae60; }
        .validation-status.warning { color: #f39c12; }
        .validation-status.error { color: #e74c3c; }

        .pagination {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 1rem;
          padding: 1rem 0;
          border-top: 1px solid #e9ecef;
        }

        .pagination-info {
          color: #7f8c8d;
          font-size: 0.9rem;
        }

        .pagination-controls {
          display: flex;
          gap: 0.5rem;
          align-items: center;
        }

        .page-indicator {
          padding: 0 1rem;
          color: #2c3e50;
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .data-controls {
            flex-direction: column;
            align-items: stretch;
          }
          
          .pagination {
            flex-direction: column;
            gap: 1rem;
          }
          
          .metadata-cards {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}