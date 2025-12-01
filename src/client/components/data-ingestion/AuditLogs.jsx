import React, { useState, useEffect } from 'react';

export default function AuditLogs({ onNavigate }) {
  const [auditLogs, setAuditLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [filters, setFilters] = useState({
    dateRange: 'today',
    source: 'all',
    status: 'all',
    user: 'all'
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage] = useState(15);
  const [loading, setLoading] = useState(true);
  const [exportLoading, setExportLoading] = useState(false);

  useEffect(() => {
    loadAuditLogs();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filters, auditLogs]);

  const loadAuditLogs = () => {
    setLoading(true);
    
    // Simulate API call to load audit logs
    setTimeout(() => {
      const sampleLogs = generateSampleAuditLogs();
      setAuditLogs(sampleLogs);
      setLoading(false);
    }, 800);
  };

  const generateSampleAuditLogs = () => {
    const users = ['Emma Thompson', 'John Smith', 'Sarah Johnson', 'Michael Chen'];
    const sources = ['CRM Customer 360', 'Transaction & Policy Data', 'Google Analytics Data', 'External/Credit Bureau Data'];
    const statuses = ['success', 'warning', 'error'];
    const events = [
      'File Upload Started',
      'File Upload Completed', 
      'Validation Started',
      'Validation Completed',
      'Data Mapping Applied',
      'Records Inserted',
      'Duplicate Detection Run',
      'Quality Check Completed',
      'Export Initiated',
      'Backup Created'
    ];
    
    const logs = [];
    for (let i = 0; i < 150; i++) {
      const timestamp = new Date(Date.now() - (i * 1800000)); // 30 minutes apart
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const user = users[Math.floor(Math.random() * users.length)];
      const source = sources[Math.floor(Math.random() * sources.length)];
      const event = events[Math.floor(Math.random() * events.length)];
      
      logs.push({
        id: `log_${String(i + 1).padStart(3, '0')}`,
        timestamp: timestamp.toISOString(),
        user,
        event,
        source,
        status,
        fileName: `data_file_${Math.floor(Math.random() * 1000)}.csv`,
        recordsAffected: Math.floor(Math.random() * 10000) + 100,
        details: generateLogDetails(event, status),
        duration: Math.floor(Math.random() * 300) + 10 // seconds
      });
    }
    
    return logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  };

  const generateLogDetails = (event, status) => {
    const details = {
      'File Upload Started': 'Initiating upload process',
      'File Upload Completed': status === 'success' ? 'Upload successful' : 'Upload failed - network error',
      'Validation Started': 'Running validation rules',
      'Validation Completed': status === 'success' ? 'All validation rules passed' : 'Validation warnings detected',
      'Data Mapping Applied': 'Column mapping applied successfully',
      'Records Inserted': status === 'success' ? 'All records inserted' : 'Some records failed insertion',
      'Duplicate Detection Run': 'Duplicate check completed',
      'Quality Check Completed': 'Data quality assessment finished',
      'Export Initiated': 'Export process started',
      'Backup Created': 'Data backup completed'
    };
    
    return details[event] || 'Operation completed';
  };

  const applyFilters = () => {
    let filtered = [...auditLogs];
    
    // Date range filter
    const now = new Date();
    if (filters.dateRange === 'today') {
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      filtered = filtered.filter(log => new Date(log.timestamp) >= today);
    } else if (filters.dateRange === 'week') {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      filtered = filtered.filter(log => new Date(log.timestamp) >= weekAgo);
    } else if (filters.dateRange === 'month') {
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      filtered = filtered.filter(log => new Date(log.timestamp) >= monthAgo);
    }
    
    // Source filter
    if (filters.source !== 'all') {
      filtered = filtered.filter(log => log.source === filters.source);
    }
    
    // Status filter
    if (filters.status !== 'all') {
      filtered = filtered.filter(log => log.status === filters.status);
    }
    
    // User filter
    if (filters.user !== 'all') {
      filtered = filtered.filter(log => log.user === filters.user);
    }
    
    setFilteredLogs(filtered);
    setCurrentPage(1); // Reset to first page when filters change
  };

  const handleFilterChange = (filterKey, value) => {
    setFilters(prev => ({
      ...prev,
      [filterKey]: value
    }));
  };

  const exportLogs = async () => {
    setExportLoading(true);
    
    // Simulate export process
    setTimeout(() => {
      // Create CSV content
      const headers = ['Timestamp', 'User', 'Event', 'Source', 'Status', 'File Name', 'Records Affected', 'Duration (s)', 'Details'];
      const csvContent = [
        headers.join(','),
        ...filteredLogs.map(log => [
          log.timestamp,
          log.user,
          log.event,
          log.source,
          log.status,
          log.fileName,
          log.recordsAffected,
          log.duration,
          `"${log.details}"`
        ].join(','))
      ].join('\n');
      
      // Create and trigger download
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `audit_logs_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
      
      setExportLoading(false);
    }, 1500);
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success': return '✅';
      case 'warning': return '⚠️';
      case 'error': return '❌';
      default: return '❓';
    }
  };

  const formatDuration = (seconds) => {
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${remainingSeconds}s`;
  };

  // Pagination
  const totalPages = Math.ceil(filteredLogs.length / recordsPerPage);
  const startIndex = (currentPage - 1) * recordsPerPage;
  const endIndex = startIndex + recordsPerPage;
  const currentLogs = filteredLogs.slice(startIndex, endIndex);

  // Get unique values for filter dropdowns
  const uniqueUsers = [...new Set(auditLogs.map(log => log.user))].sort();
  const uniqueSources = [...new Set(auditLogs.map(log => log.source))].sort();

  return (
    <div className="audit-logs">
      <div className="clv-card">
        <div className="clv-card-header">
          <div>
            <h2 className="clv-card-title">Audit & Logging</h2>
            <p className="clv-card-subtitle">
              Comprehensive ingestion event tracking for compliance and monitoring
            </p>
          </div>
          <div className="header-actions">
            <button 
              className="clv-btn"
              onClick={loadAuditLogs}
            >
              🔄 Refresh
            </button>
            <button 
              className="clv-btn success"
              onClick={exportLogs}
              disabled={exportLoading}
            >
              {exportLoading ? '⏳ Exporting...' : '📥 Export CSV'}
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="audit-filters">
          <div className="filter-group">
            <label className="clv-form-label">Date Range</label>
            <select 
              className="clv-form-select"
              value={filters.dateRange}
              onChange={(e) => handleFilterChange('dateRange', e.target.value)}
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">Last 7 Days</option>
              <option value="month">Last 30 Days</option>
            </select>
          </div>
          
          <div className="filter-group">
            <label className="clv-form-label">Data Source</label>
            <select 
              className="clv-form-select"
              value={filters.source}
              onChange={(e) => handleFilterChange('source', e.target.value)}
            >
              <option value="all">All Sources</option>
              {uniqueSources.map(source => (
                <option key={source} value={source}>{source}</option>
              ))}
            </select>
          </div>
          
          <div className="filter-group">
            <label className="clv-form-label">Status</label>
            <select 
              className="clv-form-select"
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="success">Success</option>
              <option value="warning">Warning</option>
              <option value="error">Error</option>
            </select>
          </div>
          
          <div className="filter-group">
            <label className="clv-form-label">User</label>
            <select 
              className="clv-form-select"
              value={filters.user}
              onChange={(e) => handleFilterChange('user', e.target.value)}
            >
              <option value="all">All Users</option>
              {uniqueUsers.map(user => (
                <option key={user} value={user}>{user}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="audit-summary">
          <div className="summary-stat">
            <div className="stat-value">{filteredLogs.length.toLocaleString()}</div>
            <div className="stat-label">Total Events</div>
          </div>
          <div className="summary-stat success">
            <div className="stat-value">
              {filteredLogs.filter(log => log.status === 'success').length.toLocaleString()}
            </div>
            <div className="stat-label">Successful</div>
          </div>
          <div className="summary-stat warning">
            <div className="stat-value">
              {filteredLogs.filter(log => log.status === 'warning').length.toLocaleString()}
            </div>
            <div className="stat-label">Warnings</div>
          </div>
          <div className="summary-stat error">
            <div className="stat-value">
              {filteredLogs.filter(log => log.status === 'error').length.toLocaleString()}
            </div>
            <div className="stat-label">Errors</div>
          </div>
        </div>

        {/* Audit Logs Table */}
        <div className="logs-table-container">
          {loading ? (
            <div className="clv-loading">
              <div className="clv-spinner"></div>
              Loading audit logs...
            </div>
          ) : (
            <>
              <table className="clv-table audit-table">
                <thead>
                  <tr>
                    <th>Timestamp</th>
                    <th>User</th>
                    <th>Event</th>
                    <th>Source</th>
                    <th>Status</th>
                    <th>File</th>
                    <th>Records</th>
                    <th>Duration</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {currentLogs.map(log => (
                    <tr key={log.id}>
                      <td className="timestamp-cell">
                        {formatTimestamp(log.timestamp)}
                      </td>
                      <td className="user-cell">{log.user}</td>
                      <td className="event-cell">{log.event}</td>
                      <td className="source-cell">{log.source}</td>
                      <td className="status-cell">
                        <span className={`audit-status ${log.status}`}>
                          {getStatusIcon(log.status)} {log.status}
                        </span>
                      </td>
                      <td className="file-cell">{log.fileName}</td>
                      <td className="records-cell">
                        {log.recordsAffected.toLocaleString()}
                      </td>
                      <td className="duration-cell">
                        {formatDuration(log.duration)}
                      </td>
                      <td className="details-cell">{log.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Pagination */}
              <div className="audit-pagination">
                <div className="pagination-info">
                  Showing {startIndex + 1} to {Math.min(endIndex, filteredLogs.length)} of {filteredLogs.length.toLocaleString()} events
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
                  <span className="page-info">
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
        .audit-logs {
          max-width: 1400px;
        }

        .header-actions {
          display: flex;
          gap: 1rem;
        }

        .audit-filters {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin: 1.5rem 0;
          padding: 1rem;
          background: #f8f9fa;
          border-radius: 4px;
        }

        .filter-group {
          display: flex;
          flex-direction: column;
        }

        .audit-summary {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 1rem;
          margin: 1.5rem 0;
        }

        .summary-stat {
          text-align: center;
          padding: 1rem;
          background: white;
          border-radius: 4px;
          border-left: 4px solid #3498db;
        }

        .summary-stat.success { border-color: #27ae60; }
        .summary-stat.warning { border-color: #f39c12; }
        .summary-stat.error { border-color: #e74c3c; }

        .stat-value {
          font-size: 1.5rem;
          font-weight: 600;
          color: #2c3e50;
        }

        .stat-label {
          margin-top: 0.25rem;
          color: #7f8c8d;
          font-size: 0.9rem;
        }

        .logs-table-container {
          overflow-x: auto;
          border: 1px solid #e9ecef;
          border-radius: 4px;
        }

        .audit-table {
          margin: 0;
          font-size: 0.9rem;
        }

        .audit-table th {
          background: #2c3e50;
          color: white;
          font-weight: 500;
        }

        .timestamp-cell {
          white-space: nowrap;
          font-family: monospace;
          min-width: 160px;
        }

        .user-cell {
          font-weight: 500;
          min-width: 120px;
        }

        .event-cell {
          font-weight: 500;
          color: #2c3e50;
          min-width: 180px;
        }

        .source-cell {
          color: #7f8c8d;
          min-width: 200px;
        }

        .status-cell {
          min-width: 100px;
        }

        .audit-status {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .audit-status.success { color: #27ae60; }
        .audit-status.warning { color: #f39c12; }
        .audit-status.error { color: #e74c3c; }

        .file-cell {
          font-family: monospace;
          color: #7f8c8d;
          min-width: 200px;
        }

        .records-cell {
          text-align: right;
          font-weight: 500;
          min-width: 80px;
        }

        .duration-cell {
          font-family: monospace;
          text-align: right;
          color: #7f8c8d;
          min-width: 80px;
        }

        .details-cell {
          max-width: 300px;
          color: #7f8c8d;
          font-style: italic;
        }

        .audit-pagination {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          background: #f8f9fa;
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

        .page-info {
          padding: 0 1rem;
          font-weight: 500;
          color: #2c3e50;
        }

        @media (max-width: 768px) {
          .header-actions {
            flex-direction: column;
          }
          
          .audit-filters {
            grid-template-columns: 1fr;
          }
          
          .audit-summary {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .audit-pagination {
            flex-direction: column;
            gap: 1rem;
          }
        }
      `}</style>
    </div>
  );
}