import React, { useState, useEffect } from 'react';
import { 
    getPartidos, 
    createPartido, 
    updatePartido, 
    deletePartido, 
    getPartidoById 
} from '../services/partidoService';
// 1. IMPORTAR EL HEADER
import Header from '../components/shared/Header'; 


// Estado inicial ajustado (basado en tu última estructura)
const initialFormState = {
    id: null,
    nombre: '',
    eslogan: '',
    presidente: '',
    secretario: '',
    tesorero: '',
    pais: '', 
    // Nota: Aunque los campos numéricos no están en el formulario, se incluyen aquí para consistencia con el backend si los usas.
    // num_presidentes: 0, 
    // num_gobernadores: 0,
    // num_alcaldes: 0,
    // num_concejales: 0,
    // num_congresistas: 0
};


function PartidosPage() {
    const [partidos, setPartidos] = useState([]);
    const [formData, setFormData] = useState(initialFormState);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        fetchPartidos();
    }, []);

    // --- MANEJO DE LECTURA (READ) ---
    const fetchPartidos = async () => {
        try {
            // Asegúrate de haber iniciado sesión para evitar el error 403 Forbidden
            const data = await getPartidos();
            setPartidos(data);
        } catch (error) {
            console.error("Error al cargar partidos:", error);
            // Mensaje de alerta útil para el usuario sobre el error de conexión
            alert("Error al cargar la lista de partidos. Por favor, verifica tu conexión y que hayas iniciado sesión.");
        }
    };

    // --- MANEJO DE FORMULARIO ---
    const handleChange = (e) => {
        const { name, value } = e.target;
        // La lógica de parsing para campos numéricos es correcta si los incluyes.
        const finalValue = name.startsWith('num_') ? parseInt(value) || 0 : value;
        setFormData(prev => ({ ...prev, [name]: finalValue }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await updatePartido(formData.id, formData);
                alert("Partido actualizado correctamente!");
            } else {
                await createPartido(formData);
                alert("Partido creado correctamente!");
            }
            
            // Limpiar formulario y recargar lista
            setFormData(initialFormState);
            setIsEditing(false);
            fetchPartidos();

        } catch (error) {
            console.error("Error al guardar el partido:", error.response?.data || error.message);
            alert("Error al guardar: revisa la consola para ver los detalles del error del Backend. Asegúrate de tener la anotación @Transactional en tu Service.");
        }
    };

    // --- MANEJO DE ACCIONES ---
    const handleEdit = async (id) => {
        try {
            const partidoToEdit = await getPartidoById(id);
            setFormData(partidoToEdit);
            setIsEditing(true);
        } catch (error) {
            console.error("Error al cargar partido para edición:", error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("¿Estás seguro de que quieres eliminar este partido?")) {
            try {
                await deletePartido(id);
                setPartidos(partidos.filter(p => p.id !== id));
                alert("Partido eliminado con éxito.");
            } catch (error) {
                console.error("Error al eliminar partido:", error);
                alert("Error al eliminar. La ruta de DELETE puede requerir un token de seguridad.");
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* 2. INTEGRAR EL HEADER */}
            <Header /> 
            
            {/* CONTENIDO PRINCIPAL CON CONTENEDOR Y PADDING */}
            <div className="container mx-auto py-10 px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">
                    Gestión de Partidos Políticos (CRUD)
                </h1>
                
                {/* Formulario de Creación/Edición con estilos Tailwind */}
                <form onSubmit={handleSubmit} className="mb-10 p-6 bg-white border border-gray-200 rounded-lg shadow-md">
                    <h3 className="text-xl font-semibold text-blue-600 mb-6 col-span-3">
                        {isEditing ? `Editar Partido (ID: ${formData.id})` : 'Crear Nuevo Partido'}
                    </h3>
                    
                    {/* Contenedor de Inputs con Grid Tailwind */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* CAMPOS DE TEXTO */}
                        <label className="block">
                            <span className="text-gray-700">Nombre:</span>
                            <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50" />
                        </label>
                        <label className="block">
                            <span className="text-gray-700">Eslogan:</span>
                            <input type="text" name="eslogan" value={formData.eslogan} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50" />
                        </label>
                        <label className="block">
                            <span className="text-gray-700">Presidente:</span>
                            <input type="text" name="presidente" value={formData.presidente} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50" />
                        </label>
                        <label className="block">
                            <span className="text-gray-700">Secretario:</span>
                            <input type="text" name="secretario" value={formData.secretario} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50" />
                        </label>
                        <label className="block">
                            <span className="text-gray-700">Tesorero:</span>
                            <input type="text" name="tesorero" value={formData.tesorero} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50" />
                        </label>
                        <label className="block">
                            <span className="text-gray-700">País:</span>
                            <input type="text" name="pais" value={formData.pais} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50" />
                        </label>
                    </div>
                    
                    {/* BOTONES */}
                    <div className="col-span-3 mt-8 flex space-x-4">
                        <button type="submit" className={`py-2 px-4 rounded font-semibold text-white transition duration-200 ${isEditing ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-blue-600 hover:bg-blue-700'}`}>
                            {isEditing ? 'Guardar Cambios' : 'Crear Partido'}
                        </button>
                        {isEditing && (
                            <button type="button" onClick={() => { setFormData(initialFormState); setIsEditing(false); }} className="py-2 px-4 rounded font-semibold text-gray-700 bg-gray-200 hover:bg-gray-300 transition duration-200">
                                Cancelar Edición
                            </button>
                        )}
                    </div>
                </form>

                {/* Tabla de Listado (READ) con estilos Tailwind */}
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Lista de Partidos</h2>
                <div className="overflow-x-auto bg-white rounded-lg shadow-md">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Eslogan</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Presidente</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Secretario</th> 
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tesorero</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">País</th>
                                {/* Nota: Si usas campos numéricos, agrega los encabezados aquí (Ej: <th ...>Nº Presid.</th>) */}
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {partidos.map(partido => (
                                <tr key={partido.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{partido.id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{partido.nombre}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{partido.eslogan}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{partido.presidente}</td>
                                    
                                    {/* ✅ CORREGIDO: Celda de Secretario muestra el campo 'secretario' */}
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{partido.secretario}</td>
                                    
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{partido.tesorero}</td>
                                    
                                    {/* ✅ CORREGIDO: Celda de País muestra el campo 'pais' */}
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{partido.pais}</td>
                                    
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <button onClick={() => handleEdit(partido.id)} className="text-indigo-600 hover:text-indigo-900 mr-2 p-1 border border-indigo-600 rounded">Editar</button>
                                        <button onClick={() => handleDelete(partido.id)} className="text-red-600 hover:text-red-900 p-1 border border-red-600 rounded">Eliminar</button>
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

export default PartidosPage;