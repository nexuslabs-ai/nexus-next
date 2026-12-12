import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { Gallery } from './gallery.tsx';

import './lab.css';

const root = document.getElementById('root');
if (!root) throw new Error('Lime lab root is missing.');
createRoot(root).render(
  <StrictMode>
    <Gallery />
  </StrictMode>
);
