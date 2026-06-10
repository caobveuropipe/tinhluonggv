import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { trackAction } from './tracking.ts';

// Ghi nhận sự kiện mở ứng dụng (được tính là 1 request)
trackAction('app_open');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
