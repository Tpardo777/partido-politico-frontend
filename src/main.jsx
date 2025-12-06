// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx'; // ⬅️ Asegúrate de que importa App.jsx

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App /> {/* ⬅️ Renderiza el componente App, que tiene todas tus rutas */}
  </React.StrictMode>,
);