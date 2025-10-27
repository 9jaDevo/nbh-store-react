import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// Import theme styles - commenting out temporarily due to missing image references
// import './assets/css/index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
