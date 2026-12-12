import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { Gallery } from './gallery.tsx';
import { Screen } from './screen.tsx';

import './lab.css';

const root = document.getElementById('root');
if (!root) throw new Error('Lab root is missing.');
const query = new URLSearchParams(window.location.search);
const view = query.get('view');
const mode = query.get('mode') === 'light' ? 'light' : 'dark';
createRoot(root).render(
  <StrictMode>
    {view === 'screen' ? <Screen /> : <Gallery mode={mode} />}
  </StrictMode>
);
