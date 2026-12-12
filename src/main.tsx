import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles.css';
import { verifyPortalContainer } from './parentGuard';

const root = document.getElementById('root')!;
root.textContent = 'Opening your workspace…';
void verifyPortalContainer().then((allowed) => {
  if (!allowed) {
    const message = document.createElement('p'),
      link = document.createElement('a');
    message.textContent = 'Open the training portal using its official address.';
    link.href = 'https://vipulshahi-ai.github.io/hcl-training-portal/';
    link.target = '_top';
    link.textContent = 'Open HCL Training Portal';
    root.replaceChildren(message, link);
    return;
  }
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
});
