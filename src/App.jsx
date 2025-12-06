// src/App.jsx

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Importar todas las páginas
import LoginForm from './components/LoginForm';
import DashboardPage from './pages/DashboardPage';
import PartidosPage from './pages/PartidosPage';
import UsuariosPage from './pages/UsuariosPage'; // Asegúrate de que esta importación exista
import RegisterForm from './components/RegisterForm'; // <-- ¡Añade esta importación!
// Componente de Ruta Privada (Temporalmente desactivado para pruebas)
const PrivateRoute = ({ element: Element, ...rest }) => {
    const isAuthenticated = localStorage.getItem('jwtToken');
    // NOTA: Temporalmente lo hacemos público para poder probar CRUD sin login
    return <Element {...rest} />;
    
    // return isAuthenticated ? <Element {...rest} /> : <Navigate to="/login" replace />;
};

function App() {
    return (
        <Router>
            <Routes>
                {/* 1. Ruta Pública: Login */}
                <Route path="/login" element={<LoginForm />} />
                <Route path="/register" element={<RegisterForm />} />
                
                {/* 2. Rutas del Sistema (Hechas públicas para pruebas) */}
                
                {/* Ruta de Partidos Políticos */}
                <Route 
                    path="/partidos" 
                    element={<PrivateRoute element={PartidosPage} />} 
                />
                
                {/* 🎯 RUTA DE USUARIOS (¡Verificación clave!) 🎯 */}
                <Route 
                    path="/usuarios" 
                    element={<PrivateRoute element={UsuariosPage} />} 
                />

                {/* Ruta del Dashboard */}
                <Route 
                    path="/dashboard" 
                    element={<PrivateRoute element={DashboardPage} />} 
                />
                
                {/* 3. Redirecciones y Fallbacks */}
                
                {/* Ruta principal / redirige directamente al Dashboard (o Login si fuera privado) */}
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                
                {/* Ruta comodín (Fallback): Si no coincide ninguna ruta, redirige al dashboard */}
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
        </Router>
    );
}

export default App;