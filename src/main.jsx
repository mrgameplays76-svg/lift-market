import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.jsx';
import {ViewBoundary} from './preview5.jsx';
import './index.css';
createRoot(document.getElementById('root')).render(<ViewBoundary onRecover={()=>window.location.reload()}><App/></ViewBoundary>);

if(import.meta.env.PROD&&'serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register(import.meta.env.BASE_URL+'sw.js').catch(()=>{}));
