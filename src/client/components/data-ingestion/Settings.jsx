import React, { useState, useEffect } from 'react';

export default function Settings({ onNavigate }) {
  const [settings, setSettings] = useState({
    general: {
      maxFileSize: '10',
      maxFilesPerUpload: '5',
      supportedFormats: ['csv', 'xlsx', 'xls'],
      autoValidation: true,
      realTimeUpdates: true,
      retentionPeriod: '90'
    },
    validation: {
      requiredFieldsCheck: true,
      dataTypeValidation: true,
      duplicateDetection: true,
      referenceTableCheck: true,
      customRulesEnabled: false,
      qualityScoreThreshold: '85'
    },
    notifications: {
      emailNotifications: true,
      uploadComplete: true,
      validationErrors: true,
      qualityWarnings: false,
      systemErrors: true,
      emailAddress: 'emma.thompson@company.com'
    },
    dataSources: [
      {
        id: 'crm360',
        name: 'CRM Customer 360',
        table: 'Customer_Master',
        enabled: true,
        autoMapping: true,
        fieldMappings: {
          'customer_id': 'customer_id',
          'name': 'full_name',
          'email': 'email_address',
          'tier': 'customer_tier'
        }
      },
      {
        id: 'policy',
        name: 'Transaction & Policy Data', 
        table: 'Policy_Records',
        enabled: true,
        autoMapping: true,
        fieldMappings: {
          'policy_id': 'policy_number',
          'customer_id': 'customer_id',
          'product_type': 'product_category',
          'premium_amount': 'premium'
        }
      },
      {
        id: 'analytics',
        name: 'Google Analytics Data',
        table: 'Analytics_Events',
        enabled: false,
        autoMapping: false,
        fieldMappings: {}
      }
    ]
  });

  const [activeTab, setActiveTab] = useState('general');
  const [saveLoading, setSaveLoading] = useState(false);
  const [testConnectionLoading, setTestConnectionLoading] = useState({});

  const handleSettingChange = (category, setting, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [setting]: value
      }
    }));
  };

  const handleDataSourceChange = (sourceId, field, value) => {
    setSettings(prev => ({
      ...prev,
      dataSources: prev.dataSources.map(source =>
        source.id === sourceId 
          ? { ...source, [field]: value }
          : source
      )
    }));
  };

  const handleFieldMappingChange = (sourceId, sourceField, targetField) => {
    setSettings(prev => ({
      ...prev,
      dataSources: prev.dataSources.map(source =>
        source.id === sourceId 
          ? { 
              ...source, 
              fieldMappings: {
                ...source.fieldMappings,
                [sourceField]: targetField
              }
            }
          : source
      )
    }));
  };

  const saveSettings = async () => {
    setSaveLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setSaveLoading(false);
      alert('Settings saved successfully!');
    }, 1500);
  };

  const testTableConnection = async (table) => {
    setTestConnectionLoading(prev => ({ ...prev, [table]: true }));
    
    // Simulate connection test
    setTimeout(() => {
      setTestConnectionLoading(prev => ({ ...prev, [table]: false }));
      alert(`Connection to ${table} table: SUCCESS`);
    }, 2000);
  };

  const resetToDefaults = () => {
    if (confirm('Are you sure you want to reset all settings to defaults? This action cannot be undone.')) {
      // Reset to default settings
      setSettings({
        general: {
          maxFileSize: '10',
          maxFilesPerUpload: '5',
          supportedFormats: ['csv', 'xlsx', 'xls'],
          autoValidation: true,
          realTimeUpdates: true,
          retentionPeriod: '90'
        },
        validation: {
          requiredFieldsCheck: true,
          dataTypeValidation: true,
          duplicateDetection: true,
          referenceTableCheck: true,
          customRulesEnabled: false,
          qualityScoreThreshold: '85'
        },
        notifications: {
          emailNotifications: true,
          uploadComplete: true,
          validationErrors: true,
          qualityWarnings: false,
          systemErrors: true,
          emailAddress: 'emma.thompson@company.com'
        },
        dataSources: settings.dataSources // Keep existing data sources
      });
    }
  };

  const tabs = [
    { id: 'general', label: 'General', icon: '⚙️' },
    { id: 'validation', label: 'Validation Rules', icon: '✓' },
    { id: 'dataSources', label: 'Data Sources', icon: '🔗' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' }
  ];

  return (
    <div className="settings">
      <div className="clv-card">
        <div className="clv-card-header">
          <div>
            <h2 className="clv-card-title">System Settings</h2>
            <p className="clv-card-subtitle">
              Configure data ingestion parameters, validation rules, and system preferences
            </p>
          </div>
          <div className="header-actions">
            <button 
              className="clv-btn secondary"
              onClick={resetToDefaults}
            >
              Reset to Defaults
            </button>
            <button 
              className="clv-btn success"
              onClick={saveSettings}
              disabled={saveLoading}
            >
              {saveLoading ? '⏳ Saving...' : '💾 Save Changes'}
            </button>
          </div>
        </div>

        {/* Settings Tabs */}
        <div className="settings-tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`settings-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="tab-icon">{tab.icon}</span>
              <span className="tab-label">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="settings-content">
          
          {/* General Settings */}
          {activeTab === 'general' && (
            <div className="settings-section">
              <h3>General Configuration</h3>
              
              <div className="settings-grid">
                <div className="setting-item">
                  <label className="clv-form-label">Maximum File Size (MB)</label>
                  <input
                    type="number"
                    className="clv-form-input"
                    value={settings.general.maxFileSize}
                    onChange={(e) => handleSettingChange('general', 'maxFileSize', e.target.value)}
                    min="1"
                    max="100"
                  />
                  <small className="setting-help">Maximum size for uploaded files</small>
                </div>

                <div className="setting-item">
                  <label className="clv-form-label">Max Files Per Upload</label>
                  <input
                    type="number"
                    className="clv-form-input"
                    value={settings.general.maxFilesPerUpload}
                    onChange={(e) => handleSettingChange('general', 'maxFilesPerUpload', e.target.value)}
                    min="1"
                    max="20"
                  />
                  <small className="setting-help">Number of files that can be uploaded simultaneously</small>
                </div>

                <div className="setting-item">
                  <label className="clv-form-label">Data Retention Period (days)</label>
                  <input
                    type="number"
                    className="clv-form-input"
                    value={settings.general.retentionPeriod}
                    onChange={(e) => handleSettingChange('general', 'retentionPeriod', e.target.value)}
                    min="30"
                    max="365"
                  />
                  <small className="setting-help">How long to keep audit logs and processed data</small>
                </div>
              </div>

              <div className="setting-toggles">
                <div className="setting-toggle">
                  <input
                    type="checkbox"
                    id="autoValidation"
                    checked={settings.general.autoValidation}
                    onChange={(e) => handleSettingChange('general', 'autoValidation', e.target.checked)}
                  />
                  <label htmlFor="autoValidation">
                    <strong>Auto-start Validation</strong>
                    <br />
                    <small>Automatically begin validation after file upload completes</small>
                  </label>
                </div>

                <div className="setting-toggle">
                  <input
                    type="checkbox"
                    id="realTimeUpdates"
                    checked={settings.general.realTimeUpdates}
                    onChange={(e) => handleSettingChange('general', 'realTimeUpdates', e.target.checked)}
                  />
                  <label htmlFor="realTimeUpdates">
                    <strong>Real-time Updates</strong>
                    <br />
                    <small>Show live progress and status updates during processing</small>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Validation Rules */}
          {activeTab === 'validation' && (
            <div className="settings-section">
              <h3>Validation Configuration</h3>
              
              <div className="validation-settings">
                <div className="setting-item">
                  <label className="clv-form-label">Quality Score Threshold (%)</label>
                  <input
                    type="number"
                    className="clv-form-input"
                    value={settings.validation.qualityScoreThreshold}
                    onChange={(e) => handleSettingChange('validation', 'qualityScoreThreshold', e.target.value)}
                    min="50"
                    max="100"
                  />
                  <small className="setting-help">Minimum quality score required for data approval</small>
                </div>
              </div>

              <div className="validation-rules">
                <h4>Active Validation Rules</h4>
                
                {Object.entries({
                  requiredFieldsCheck: 'Required Fields Check',
                  dataTypeValidation: 'Data Type Validation',
                  duplicateDetection: 'Duplicate Detection',
                  referenceTableCheck: 'Reference Table Validation',
                  customRulesEnabled: 'Custom Business Rules'
                }).map(([key, label]) => (
                  <div key={key} className="validation-rule">
                    <input
                      type="checkbox"
                      id={key}
                      checked={settings.validation[key]}
                      onChange={(e) => handleSettingChange('validation', key, e.target.checked)}
                    />
                    <label htmlFor={key} className="rule-label">
                      <strong>{label}</strong>
                      <br />
                      <small className="rule-description">
                        {key === 'requiredFieldsCheck' && 'Verify all mandatory fields are populated'}
                        {key === 'dataTypeValidation' && 'Check data types match expected formats'}
                        {key === 'duplicateDetection' && 'Identify duplicate records within datasets'}
                        {key === 'referenceTableCheck' && 'Validate against reference lookup tables'}
                        {key === 'customRulesEnabled' && 'Apply custom business logic validation'}
                      </small>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Data Sources */}
          {activeTab === 'dataSources' && (
            <div className="settings-section">
              <h3>Data Source Configuration</h3>
              
              {settings.dataSources.map(source => (
                <div key={source.id} className="data-source-config">
                  <div className="source-header">
                    <div className="source-info">
                      <h4>{source.name}</h4>
                      <span className="source-table">→ {source.table}</span>
                    </div>
                    <div className="source-controls">
                      <input
                        type="checkbox"
                        id={`enabled-${source.id}`}
                        checked={source.enabled}
                        onChange={(e) => handleDataSourceChange(source.id, 'enabled', e.target.checked)}
                      />
                      <label htmlFor={`enabled-${source.id}`}>Enabled</label>
                      
                      <button
                        className="clv-btn secondary"
                        onClick={() => testTableConnection(source.table)}
                        disabled={testConnectionLoading[source.table]}
                      >
                        {testConnectionLoading[source.table] ? '⏳' : '🔗'} Test Connection
                      </button>
                    </div>
                  </div>

                  {source.enabled && (
                    <div className="source-details">
                      <div className="mapping-section">
                        <h5>Field Mappings</h5>
                        <div className="field-mappings">
                          {Object.entries(source.fieldMappings).map(([sourceField, targetField]) => (
                            <div key={sourceField} className="field-mapping">
                              <span className="source-field">{sourceField}</span>
                              <span className="mapping-arrow">→</span>
                              <input
                                type="text"
                                className="clv-form-input target-field"
                                value={targetField}
                                onChange={(e) => handleFieldMappingChange(source.id, sourceField, e.target.value)}
                                placeholder="Target field name"
                              />
                            </div>
                          ))}
                        </div>
                        
                        <div className="auto-mapping">
                          <input
                            type="checkbox"
                            id={`autoMapping-${source.id}`}
                            checked={source.autoMapping}
                            onChange={(e) => handleDataSourceChange(source.id, 'autoMapping', e.target.checked)}
                          />
                          <label htmlFor={`autoMapping-${source.id}`}>
                            Enable automatic field mapping detection
                          </label>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Notifications */}
          {activeTab === 'notifications' && (
            <div className="settings-section">
              <h3>Notification Preferences</h3>
              
              <div className="notification-settings">
                <div className="setting-item">
                  <label className="clv-form-label">Email Address</label>
                  <input
                    type="email"
                    className="clv-form-input"
                    value={settings.notifications.emailAddress}
                    onChange={(e) => handleSettingChange('notifications', 'emailAddress', e.target.value)}
                    placeholder="Enter email for notifications"
                  />
                </div>

                <div className="notification-toggles">
                  <div className="setting-toggle">
                    <input
                      type="checkbox"
                      id="emailNotifications"
                      checked={settings.notifications.emailNotifications}
                      onChange={(e) => handleSettingChange('notifications', 'emailNotifications', e.target.checked)}
                    />
                    <label htmlFor="emailNotifications">
                      <strong>Enable Email Notifications</strong>
                    </label>
                  </div>

                  {settings.notifications.emailNotifications && (
                    <>
                      {Object.entries({
                        uploadComplete: 'Upload Complete',
                        validationErrors: 'Validation Errors',
                        qualityWarnings: 'Data Quality Warnings',
                        systemErrors: 'System Errors'
                      }).map(([key, label]) => (
                        <div key={key} className="setting-toggle sub-toggle">
                          <input
                            type="checkbox"
                            id={key}
                            checked={settings.notifications[key]}
                            onChange={(e) => handleSettingChange('notifications', key, e.target.checked)}
                          />
                          <label htmlFor={key}>{label}</label>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .settings {
          max-width: 1200px;
        }

        .header-actions {
          display: flex;
          gap: 1rem;
        }

        .settings-tabs {
          display: flex;
          border-bottom: 2px solid #e9ecef;
          margin: 1rem 0;
        }

        .settings-tab {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem 1.5rem;
          background: none;
          border: none;
          cursor: pointer;
          color: #7f8c8d;
          transition: all 0.2s;
          border-bottom: 2px solid transparent;
        }

        .settings-tab:hover {
          background: #f8f9fa;
          color: #2c3e50;
        }

        .settings-tab.active {
          color: #3498db;
          border-bottom-color: #3498db;
          background: #f8f9fa;
        }

        .tab-icon {
          font-size: 1.1rem;
        }

        .settings-content {
          padding: 2rem 0;
        }

        .settings-section h3 {
          margin: 0 0 1.5rem 0;
          color: #2c3e50;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid #e9ecef;
        }

        .settings-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .setting-item {
          display: flex;
          flex-direction: column;
        }

        .setting-help {
          margin-top: 0.25rem;
          color: #7f8c8d;
          font-size: 0.8rem;
        }

        .setting-toggles,
        .validation-rules,
        .notification-toggles {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .setting-toggle {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
          padding: 1rem;
          background: #f8f9fa;
          border-radius: 4px;
          border: 1px solid #e9ecef;
        }

        .setting-toggle input[type="checkbox"] {
          margin-top: 0.25rem;
        }

        .setting-toggle.sub-toggle {
          margin-left: 2rem;
          background: white;
        }

        .validation-rule {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
          padding: 1rem;
          border: 1px solid #e9ecef;
          border-radius: 4px;
        }

        .validation-rule input[type="checkbox"] {
          margin-top: 0.25rem;
        }

        .rule-label {
          flex: 1;
        }

        .rule-description {
          color: #7f8c8d;
        }

        .data-source-config {
          border: 1px solid #e9ecef;
          border-radius: 4px;
          margin-bottom: 1.5rem;
        }

        .source-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          background: #f8f9fa;
          border-bottom: 1px solid #e9ecef;
        }

        .source-info h4 {
          margin: 0;
          color: #2c3e50;
        }

        .source-table {
          color: #7f8c8d;
          font-size: 0.9rem;
        }

        .source-controls {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .source-details {
          padding: 1rem;
        }

        .mapping-section h5 {
          margin: 0 0 1rem 0;
          color: #2c3e50;
        }

        .field-mappings {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .field-mapping {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          gap: 1rem;
          align-items: center;
        }

        .source-field {
          padding: 0.5rem;
          background: #e9ecef;
          border-radius: 4px;
          font-family: monospace;
          color: #2c3e50;
        }

        .mapping-arrow {
          color: #7f8c8d;
          text-align: center;
        }

        .target-field {
          margin: 0;
        }

        .auto-mapping {
          padding: 1rem;
          background: #f8f9fa;
          border-radius: 4px;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        @media (max-width: 768px) {
          .header-actions {
            flex-direction: column;
          }
          
          .settings-tabs {
            flex-direction: column;
          }
          
          .settings-grid {
            grid-template-columns: 1fr;
          }
          
          .source-header {
            flex-direction: column;
            gap: 1rem;
            align-items: stretch;
          }
          
          .field-mapping {
            grid-template-columns: 1fr;
            text-align: center;
          }
          
          .mapping-arrow {
            order: -1;
          }
        }
      `}</style>
    </div>
  );
}