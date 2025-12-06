import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/authService'; // Función de Login

const LoginForm = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Llama a la función de login del servicio.
            // Esta función maneja la comunicación con el Backend y guarda el JWT en localStorage.
            const token = await login(email, password);
            
            if (token) {
                alert("¡Inicio de sesión exitoso!");
                // Redirige al Dashboard o a la página principal después del login
                navigate('/dashboard'); 
            }
        } catch (error) {
            console.error("Error de login:", error.response?.data || error.message);
            // Muestra un mensaje amigable en caso de credenciales incorrectas o error de red
            alert("Fallo el inicio de sesión. Por favor, verifica tu correo y contraseña.");
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center">Iniciar Sesión</h2>
                <form onSubmit={handleSubmit}>
                    
                    {/* Campo de Email */}
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            required
                        />
                    </div>
                    
                    {/* Campo de Contraseña */}
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                            Contraseña
                        </label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            required
                        />
                    </div>
                    
                    {/* Botón de Submit */}
                    <div className="flex items-center justify-between">
                        <button
                            type="submit"
                            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
                        >
                            Ingresar
                        </button>
                    </div>
                    
                    {/* Enlace opcional a Registro */}
                    <p className="mt-4 text-sm text-center">
                        ¿No tienes cuenta? <span className="text-blue-500 hover:text-blue-700 cursor-pointer" onClick={() => navigate('/register')}>Regístrate</span>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default LoginForm;