import React from 'react';
import { useNavigate } from 'react-router-dom'; // 👈 Importar hook para navegación

function Header() {
    // Inicializar useNavigate
    const navigate = useNavigate();

    const handleLogout = () => {
        // ➡️ Lógica de deslogueo: eliminar el token JWT
        localStorage.removeItem('jwtToken');
        // Usar navigate en lugar de window.location.href para la redirección
        navigate('/login'); 
    };

    const goToDashboard = () => {
        // Función para ir al Dashboard
        navigate('/dashboard');
    };
    
    return (
        <header className="bg-blue-700 p-4 text-white shadow-lg flex justify-between items-center">
            <h1 
                className="text-xl font-bold cursor-pointer hover:text-blue-200 transition duration-150"
                onClick={goToDashboard} // Clic en el título va al dashboard
            >
                Gestión Partido Politico
            </h1>
            <nav className="flex space-x-4 items-center"> 
                
                {/* 1. BOTÓN DASHBOARD */}
                <button
                    onClick={goToDashboard}
                    className="bg-blue-600 hover:bg-blue-800 text-white font-semibold py-2 px-4 rounded transition duration-150"
                >
                    Dashboard
                </button>
                
                {/* 2. BOTÓN CERRAR SESIÓN */}
                <button 
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded transition duration-150"
                >
                    Cerrar Sesión
                </button>
            </nav>
        </header>
    );
}

export default Header;