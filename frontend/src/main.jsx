import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// 💡 CONCEPT: BrowserRouter listens to the browser URL bar
import { BrowserRouter } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ToastProvider>
        <App />
      </ToastProvider>
    </BrowserRouter>
  </StrictMode>,
);