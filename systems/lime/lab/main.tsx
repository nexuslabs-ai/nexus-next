import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { Gallery } from './gallery.tsx';
import { Screen } from './screen.tsx';

import './lab.css';

const root = document.getElementById('root');
if (!root) throw new Error('Lime lab root is missing.');
const view = new URLSearchParams(window.location.search).get('view');
createRoot(root).render(
  <StrictMode>{view === 'screen' ? <Screen /> : <Gallery />}</StrictMode>
);
