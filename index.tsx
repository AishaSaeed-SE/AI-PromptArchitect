
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

/**
 * The application relies on process.env.API_KEY being provided by the environment.
 * As per guidelines, this is assumed to be pre-configured and valid.
 * Conflicting global shims for 'process' have been removed to resolve TypeScript duplication errors.
 */

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
