import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/fraunces/opsz.css';
import '@fontsource-variable/fraunces/opsz-italic.css';
import '@fontsource-variable/archivo/wght.css';
import '@fontsource/dm-mono/latin-400.css';
import '@fontsource/dm-mono/latin-500.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/home.css';
import HomePage from './HomePage.jsx';

const root = document.getElementById('root');
const app = <HomePage />;
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
