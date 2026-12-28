import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { getAccess } from './lib/api';

const container = document.getElementById('root');
if (!container) throw new Error('Root element not found');

// Keep the standalone canvas available when the API is offline.
getAccess()
  .catch(() => 'local')
  .then((role) => {
    ReactDOM.createRoot(container).render(
      <React.StrictMode>
        <App viewer={role === 'viewer'} />
      </React.StrictMode>
    );
  });
