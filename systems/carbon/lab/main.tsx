import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { Gallery } from './gallery.tsx';

import './lab.css';

const root = document.getElementById('root');
if (!root) throw new Error('Lab root is missing.');
const query = new URLSearchParams(window.location.search);
const screen = query.get('screen') ?? 'gallery';
const mode = query.get('mode') === 'light' ? 'light' : 'dark';
if (screen !== 'gallery') throw new Error(`Unknown lab screen "${screen}".`);
createRoot(root).render(
  <StrictMode>
    <Gallery mode={mode} />
  </StrictMode>
);
