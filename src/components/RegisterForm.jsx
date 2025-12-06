import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUsuario } from '../services/usuarioService'; // Función para crear el usuario
import { login } from '../services/authService'; // Se mantiene por si decides usarlo después, aunque el auto-login está comentado

const RegisterForm = () => {
    const [nombre, setNombre] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        // 1. Crear el objeto de datos del nuevo usuario
        const newUser = {
            nombre,
            email,
            password
            // Nota: El Backend debe asignar roles predeterminados
        };

        try {
            // 2. Llamar al servicio para crear el usuario (Ruta: POST /api/v1/usuarios)
            await createUsuario(newUser);
            
            // 3. Notificar éxito
            alert(`¡Registro exitoso! El usuario ${nombre} ha sido creado. Ahora inicia sesión.`);
            
            // 4. Redirigir directamente al Login (flujo solicitado)
            navigate('/login');
            
            /*
            // Bloque Opcional (Comentado): Auto-login
            try {
                await login(email, password);
                navigate('/dashboard'); 
            } catch (loginError) {
                alert("Usuario creado, por favor inicia sesión.");
                navigate('/login');
            }
            */

        } catch (error) {
            console.error("Error en el registro:", error.response?.data || error.message);
            
            let errorMessage = "Fallo el registro. Verifica que el Backend esté corriendo.";
            
            if (error.response && error.response.status === 409) {
                 // 409 Conflict es común si el email ya existe
                 errorMessage = "El email ya está registrado. Intenta iniciar sesión.";
            }
            
            alert(errorMessage);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center">Registro de Nuevo Usuario</h2>
                <form onSubmit={handleSubmit}>
                    
                    {/* Campo de Nombre */}
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="nombre">
                            Nombre
                        </label>
                        <input
                            type="text"
                            id="nombre"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            required
                        />
                    </div>
                    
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
                            className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
                        >
                            Registrarme
                        </button>
                    </div>
                    
                    {/* Enlace para volver al Login */}
                    <p className="mt-4 text-sm text-center">
                        ¿Ya tienes cuenta? <span className="text-blue-500 hover:text-blue-700 cursor-pointer" onClick={() => navigate('/login')}>Inicia Sesión</span>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default RegisterForm;