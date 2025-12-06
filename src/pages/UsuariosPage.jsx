import React, { useState, useEffect } from 'react';
import Header from '../components/shared/Header'; // 👈 Importar el Header
import { 
    getUsuarios, 
    createUsuario, 
    updateUsuario, 
    deleteUsuario, 
    getUsuarioById 
} from '../services/usuarioService';

const initialFormState = {
    id: null,
    nombre: '',
    email: '',
    password: '',
};


function UsuariosPage() {
    const [usuarios, setUsuarios] = useState([]);
    const [formData, setFormData] = useState(initialFormState);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        fetchUsuarios();
    }, []);

    // --- MANEJO DE LECTURA (READ) ---
    const fetchUsuarios = async () => {
        try {
            const data = await getUsuarios();
            setUsuarios(data);
        } catch (error) {
            console.error("Error al cargar usuarios:", error.response?.data || error.message);
            // Mensaje de alerta útil para el usuario
            alert("Error al cargar la lista de usuarios. Esto puede ser un error 403 (Forbidden). Asegúrate de haber iniciado sesión y tener permisos de administrador.");
        }
    };

    // --- MANEJO DE FORMULARIO ---
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Validación básica: Si estamos creando y la clave está vacía
        if (!isEditing && !formData.password) {
             alert("La contraseña es requerida para un nuevo usuario.");
             return;
        }

        try {
            if (isEditing) {
                // UPDATE (PUT)
                await updateUsuario(formData.id, formData);
                alert("Usuario actualizado correctamente!");
            } else {
                // CREATE (POST)
                await createUsuario(formData);
                alert("Usuario creado correctamente!");
            }
            
            // Limpiar formulario y recargar lista
            setFormData(initialFormState);
            setIsEditing(false);
            fetchUsuarios();

        } catch (error) {
            console.error("Error al guardar el usuario:", error.response?.data || error.message);
            alert("Error al guardar: revisa la consola para ver los detalles del error del Backend.");
        }
    };

    // --- MANEJO DE ACCIONES ---

    // Editar (carga datos al formulario)
    const handleEdit = async (id) => {
        try {
            const usuarioToEdit = await getUsuarioById(id);
            // Cargar datos, pero NUNCA cargar el hash de la clave en el campo de texto.
            setFormData({
                ...usuarioToEdit,
                password: '' // Forzar clave vacía para que el usuario la reingrese si desea cambiarla
            });
            setIsEditing(true);
        } catch (error) {
            console.error("Error al cargar usuario para edición:", error);
            alert("Error al cargar el usuario para edición.");
        }
    };

    // Eliminar
    const handleDelete = async (id) => {
        if (window.confirm("¿Estás seguro de que quieres eliminar este usuario?")) {
            try {
                await deleteUsuario(id);
                setUsuarios(usuarios.filter(u => u.id !== id));
                alert("Usuario eliminado con éxito.");
            } catch (error) {
                console.error("Error al eliminar usuario:", error);
                alert("Error al eliminar. La ruta puede estar protegida por seguridad.");
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* 1. INTEGRAR EL HEADER */}
            <Header /> 
            
            {/* CONTENIDO PRINCIPAL CON CONTENEDOR Y PADDING */}
            <div className="container mx-auto py-10 px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">
                    Gestión de Usuarios (CRUD)
                </h1>
                
                {/* Formulario de Creación/Edición con estilos Tailwind */}
                <form onSubmit={handleSubmit} className="mb-10 p-6 bg-white border border-gray-200 rounded-lg shadow-md grid grid-cols-1 md:grid-cols-3 gap-6">
                    <h3 className="text-xl font-semibold text-blue-600 mb-4 col-span-full">
                        {isEditing ? `Editar Usuario (ID: ${formData.id})` : 'Crear Nuevo Usuario'}
                    </h3>
                    
                    {/* Campos de Input */}
                    <label className="block">
                        <span className="text-gray-700">Nombre:</span>
                        <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50" />
                    </label>
                    
                    <label className="block">
                        <span className="text-gray-700">Email:</span>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50" />
                    </label>
                    
                    <label className="block">
                        <span className="text-gray-700">Contraseña:</span>
                        <input 
                            type="password" 
                            name="password" 
                            value={formData.password} 
                            onChange={handleChange} 
                            required={!isEditing}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50" 
                        />
                        {isEditing && <small className="mt-1 text-sm text-gray-500 block">* Deja vacío si NO quieres cambiar la clave.</small>}
                    </label>
                    
                    {/* BOTONES */}
                    <div className="col-span-full mt-4 flex space-x-4">
                        <button type="submit" className={`py-2 px-4 rounded font-semibold text-white transition duration-200 ${isEditing ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-blue-600 hover:bg-blue-700'}`}>
                            {isEditing ? 'Guardar Cambios' : 'Crear Usuario'}
                        </button>
                        {isEditing && (
                            <button type="button" onClick={() => { setFormData(initialFormState); setIsEditing(false); }} className="py-2 px-4 rounded font-semibold text-gray-700 bg-gray-200 hover:bg-gray-300 transition duration-200">
                                Cancelar Edición
                            </button>
                        )}
                    </div>
                </form>

                {/* Tabla de Listado (READ) con estilos Tailwind */}
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Lista de Usuarios</h2>
                <div className="overflow-x-auto bg-white rounded-lg shadow-md">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                    
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {usuarios.map(usuario => (
                                <tr key={usuario.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{usuario.id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{usuario.nombre}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{usuario.email}</td>
                                   
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <button onClick={() => handleEdit(usuario.id)} className="text-indigo-600 hover:text-indigo-900 mr-2 p-1 border border-indigo-600 rounded">Editar</button>
                                        <button onClick={() => handleDelete(usuario.id)} className="text-red-600 hover:text-red-900 p-1 border border-red-600 rounded">Eliminar</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default UsuariosPage;