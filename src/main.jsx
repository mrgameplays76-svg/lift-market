import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.jsx';
import {ViewBoundary} from './preview5.jsx';
import './index.css';
createRoot(document.getElementById('root')).render(<ViewBoundary onRecover={()=>window.location.reload()}><App/></ViewBoundary>);
