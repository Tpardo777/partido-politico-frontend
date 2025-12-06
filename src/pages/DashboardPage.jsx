// src/pages/DashboardPage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom'; // Importar useNavigate para la navegación programática
import Header from '../components/shared/Header'; 

function DashboardPage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-100">
            <Header />
            
            <main className="p-8">
                <h2 className="text-3xl font-semibold text-gray-800 mb-6">
                    Panel de Administración
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    {/* Card 1: Partidos Políticos - Usando navigate en onClick */}
                    <div 
                        className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition duration-300 cursor-pointer"
                        onClick={() => navigate('/partidos')} // Hacemos toda la tarjeta clicable
                    >
                        <h3 className="text-xl font-bold text-blue-600">Partidos Políticos</h3>
                        <p className="text-gray-600 mt-2">Gestionar la información de todos los partidos registrados.</p>
                        {/* Se puede dejar el enlace solo para accesibilidad, o quitar si toda la tarjeta es el botón */}
                        <span className="text-sm text-blue-500 mt-3 block">Ir a Partidos →</span>
                    </div>
                    
                    {/* Card 2: Usuarios del Sistema - SOLUCIÓN SOLICITADA */}
                    <div 
                        className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition duration-300 cursor-pointer"
                        onClick={() => navigate('/usuarios')} // ¡Navegación a /usuarios!
                    >
                        <h3 className="text-xl font-bold text-green-600">Usuarios del Sistema</h3>
                        <p className="text-gray-600 mt-2">Administrar cuentas de usuario y roles.</p>
                        
                        {/* 🎯 Enlace Visual para la Ruta /usuarios 🎯 */}
                        <span className="text-sm text-green-500 mt-3 block">Ir a Usuarios →</span>
                    </div>

                   

                </div>
            </main>
        </div>
    );
}

export default DashboardPage;