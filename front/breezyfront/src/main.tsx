// @ts-expect-error react
import React from 'react';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// @ts-expect-error react
import './index.css';
import App from './App.tsx';
import './i18n';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <App />
    </StrictMode>,
);
