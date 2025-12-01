import React, { useState, useRef } from 'react';

export default function UploadCenter({ onNavigate }) {
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState(null);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [sourceMapping, setSourceMapping] = useState('');
  const fileInputRef = useRef(null);

  const supportedFormats = ['.csv', '.xlsx', '.xls'];
  const maxFileSize = 10 * 1024 * 1024; // 10MB

  const dataSources = [
    { id: 'crm360', label: 'CRM Customer 360', table: 'Customer_Master' },
    { id: 'policy', label: 'Transaction & Policy Data', table: 'Policy_Records' },
    { id: 'analytics', label: 'Google Analytics Data', table: 'Analytics_Events' },
    { id: 'credit', label: 'External/Credit Bureau Data', table: 'Credit_Scores' },
    { id: 'engagement', label: 'Customer Engagement Data', table: 'Engagement_History' }
  ];

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFiles = (fileList) => {
    const files = Array.from(fileList);
    const validFiles = files.filter(file => {
      const extension = '.' + file.name.split('.').pop().toLowerCase();
      const isValidFormat = supportedFormats.includes(extension);
      const isValidSize = file.size <= maxFileSize;
      
      if (!isValidFormat) {
        alert(`File ${file.name} is not a supported format. Please use CSV or Excel files.`);
        return false;
      }
      if (!isValidSize) {
        alert(`File ${file.name} exceeds the maximum size of 10MB.`);
        return false;
      }
      return true;
    });
    
    setSelectedFiles(validFiles);
  };

  const handleFileInput = (e) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  const simulateUpload = () => {
    if (selectedFiles.length === 0 || !sourceMapping) {
      alert('Please select files and choose a data source mapping.');
      return;
    }

    setUploadStatus('processing');
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploadStatus('completed');
          setTimeout(() => {
            onNavigate('validation');
          }, 1500);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const removeFile = (index) => {
    setSelectedFiles(files => files.filter((_, i) => i !== index));
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="upload-center">
      <div className="clv-card">
        <div className="clv-card-header">
          <div>
            <h2 className="clv-card-title">Multi-Source Data Upload</h2>
            <p className="clv-card-subtitle">
              Upload customer-related datasets from multiple sources for processing and validation
            </p>
          </div>
        </div>

        {/* File Upload Area */}
        <div 
          className={`upload-area ${dragActive ? 'drag-active' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="upload-content">
            <div className="upload-icon">📁</div>
            <h3>Drag and drop your files here</h3>
            <p>or</p>
            <button 
              className="clv-btn"
              onClick={() => fileInputRef.current?.click()}
            >
              Browse Files
            </button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".csv,.xlsx,.xls"
              onChange={handleFileInput}
              style={{ display: 'none' }}
            />
          </div>
          <div className="upload-info">
            <p><strong>Supported formats:</strong> CSV, Excel (.xlsx, .xls)</p>
            <p><strong>Maximum file size:</strong> 10MB per file</p>
          </div>
        </div>

        {/* Selected Files */}
        {selectedFiles.length > 0 && (
          <div className="selected-files">
            <h3>Selected Files ({selectedFiles.length})</h3>
            {selectedFiles.map((file, index) => (
              <div key={index} className="file-item">
                <div className="file-info">
                  <span className="file-name">{file.name}</span>
                  <span className="file-size">{formatFileSize(file.size)}</span>
                  <span className="file-type">{file.type || 'Unknown'}</span>
                </div>
                <button 
                  className="clv-btn danger"
                  onClick={() => removeFile(index)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Source Mapping */}
        <div className="source-mapping">
          <div className="clv-form-group">
            <label className="clv-form-label">Data Source Mapping</label>
            <select 
              className="clv-form-select"
              value={sourceMapping}
              onChange={(e) => setSourceMapping(e.target.value)}
            >
              <option value="">Select data source type...</option>
              {dataSources.map(source => (
                <option key={source.id} value={source.id}>
                  {source.label} → {source.table}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Upload Progress */}
        {uploadStatus && (
          <div className="upload-progress-section">
            <div className="progress-header">
              <span>Upload Progress</span>
              <span className={`clv-status ${uploadStatus}`}>
                {uploadStatus === 'processing' && '⏳ Processing'}
                {uploadStatus === 'completed' && '✅ Completed'}
                {uploadStatus === 'failed' && '❌ Failed'}
              </span>
            </div>
            <div className="clv-progress">
              <div 
                className={`clv-progress-bar ${uploadStatus}`}
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
            <p>{uploadProgress}% complete</p>
          </div>
        )}

        {/* Upload Button */}
        <div className="upload-actions">
          <button 
            className="clv-btn success"
            onClick={simulateUpload}
            disabled={selectedFiles.length === 0 || !sourceMapping || uploadStatus === 'processing'}
          >
            {uploadStatus === 'processing' ? 'Uploading...' : 'Start Upload'}
          </button>
          
          <button 
            className="clv-btn secondary"
            onClick={() => onNavigate('validation')}
          >
            View Validation Engine
          </button>
        </div>
      </div>

      {/* Data Source Information */}
      <div className="clv-card">
        <div className="clv-card-header">
          <h3 className="clv-card-title">Supported Data Sources</h3>
        </div>
        <div className="data-sources-grid">
          {dataSources.map(source => (
            <div key={source.id} className="data-source-card">
              <h4>{source.label}</h4>
              <p><strong>Target Table:</strong> {source.table}</p>
              <div className="source-fields">
                {source.id === 'crm360' && (
                  <span>Customer profiles, tiers, engagement metrics</span>
                )}
                {source.id === 'policy' && (
                  <span>Renewals, claims, coverage details</span>
                )}
                {source.id === 'analytics' && (
                  <span>Traffic, behavior, conversion data</span>
                )}
                {source.id === 'credit' && (
                  <span>Risk scores, financial indicators</span>
                )}
                {source.id === 'engagement' && (
                  <span>Interaction history, touchpoints</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .upload-center {
          max-width: 1000px;
        }

        .upload-area {
          border: 2px dashed #bdc3c7;
          border-radius: 8px;
          padding: 2rem;
          text-align: center;
          margin: 1.5rem 0;
          background: #f8f9fa;
          transition: all 0.2s;
        }

        .upload-area.drag-active {
          border-color: #3498db;
          background: #e3f2fd;
        }

        .upload-content h3 {
          margin: 1rem 0 0.5rem 0;
          color: #2c3e50;
        }

        .upload-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .upload-info {
          margin-top: 1rem;
          font-size: 0.9rem;
          color: #7f8c8d;
        }

        .selected-files {
          margin: 1.5rem 0;
          padding: 1rem;
          background: #f8f9fa;
          border-radius: 4px;
        }

        .file-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem;
          background: white;
          border-radius: 4px;
          margin-bottom: 0.5rem;
          border: 1px solid #e9ecef;
        }

        .file-info {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .file-name {
          font-weight: 500;
          color: #2c3e50;
        }

        .file-size,
        .file-type {
          font-size: 0.9rem;
          color: #7f8c8d;
        }

        .source-mapping {
          margin: 1.5rem 0;
        }

        .upload-progress-section {
          margin: 1.5rem 0;
          padding: 1rem;
          background: #f8f9fa;
          border-radius: 4px;
        }

        .progress-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }

        .upload-actions {
          display: flex;
          gap: 1rem;
          justify-content: flex-end;
          margin-top: 1.5rem;
        }

        .data-sources-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1rem;
          margin-top: 1rem;
        }

        .data-source-card {
          padding: 1rem;
          border: 1px solid #e9ecef;
          border-radius: 4px;
          background: #f8f9fa;
        }

        .data-source-card h4 {
          margin: 0 0 0.5rem 0;
          color: #2c3e50;
        }

        .source-fields {
          font-size: 0.9rem;
          color: #7f8c8d;
          font-style: italic;
        }
      `}</style>
    </div>
  );
}