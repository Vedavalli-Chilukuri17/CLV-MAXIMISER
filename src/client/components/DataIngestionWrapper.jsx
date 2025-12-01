import React from 'react';
import DataIngestionContent from './DataIngestionContent.jsx';

// Simple wrapper for direct embedding into existing tab content areas
const DataIngestionTabContent = () => {
  return <DataIngestionContent />;
};

// Alternative component if you need to inject into a specific container
const EmbeddedDataIngestion = ({ containerId }) => {
  React.useEffect(() => {
    if (containerId) {
      const container = document.getElementById(containerId);
      if (container) {
        // Add any specific styling or setup for embedded mode
        container.classList.add('data-ingestion-embedded');
      }
    }
  }, [containerId]);

  return <DataIngestionContent />;
};

export default DataIngestionTabContent;
export { DataIngestionContent, EmbeddedDataIngestion };