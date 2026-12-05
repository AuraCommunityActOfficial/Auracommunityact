import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const rootElement = document.getElementById('root');

if (rootElement) {
  const hasPrerenderedContent = rootElement.firstElementChild !== null;
  const appTree = (
    <StrictMode>
      <App />
    </StrictMode>
  );

  if (hasPrerenderedContent) {
    hydrateRoot(rootElement, appTree);
  } else {
    createRoot(rootElement).render(appTree);
  }
}
