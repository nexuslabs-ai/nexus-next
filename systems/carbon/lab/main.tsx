import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { Gallery } from './gallery.tsx';
import { Screen } from './screen.tsx';

import './lab.css';

const root = document.getElementById('root');
if (!root) throw new Error('Lab root is missing.');
const query = new URLSearchParams(window.location.search);
const view = query.get('view');
// The `?mode=light` and `?text=200` queries set the starting options, so a
// script needs no clicks.
const mode = query.get('mode') === 'light' ? 'light' : 'dark';
const textSize = query.get('text') === '200' ? '200' : '100';
createRoot(root).render(
  <StrictMode>
    {view === 'screen' ? (
      <Screen mode={mode} textSize={textSize} />
    ) : (
      <Gallery mode={mode} textSize={textSize} />
    )}
  </StrictMode>
);
