import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { IMG } from './data/images';
import './index.css';

const root = document.documentElement.style;
root.setProperty('--hero', `url(${IMG.hero})`);
root.setProperty('--spring', `url(${IMG.spring})`);
root.setProperty('--leaf', `url(${IMG.leaf})`);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
