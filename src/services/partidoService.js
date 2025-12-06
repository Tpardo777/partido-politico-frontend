import axios from 'axios';

// Define la URL base de tu API de Spring Boot
// Asegúrate de que el puerto 8080 sea correcto
const API_BASE_URL = 'http://localhost:8080/api/v1/partidos'; 

// NOTA: Por ahora, las peticiones no llevan un token JWT, 
// ya que temporalmente hiciste las rutas públicas para el CRUD.
// Cuando actives la seguridad, deberás añadir el Header Authorization aquí.

// --- CRUD: READ ---

/**
 * Obtiene la lista de todos los partidos políticos.
 * @returns {Promise<Array>} Lista de partidos.
 */
export const getPartidos = async () => {
    try {
        const response = await axios.get(API_BASE_URL);
        return response.data; 
    } catch (error) {
        // Relanza el error para que PartidosPage.jsx pueda manejarlo con el alert
        throw error; 
    }
};

/**
 * Obtiene un partido por su ID (usado para cargar datos en el formulario de edición).
 * @param {number} id - ID del partido a obtener.
 * @returns {Promise<Object>} Datos del partido.
 */
export const getPartidoById = async (id) => {
    const response = await axios.get(`${API_BASE_URL}/${id}`);
    return response.data;
};

// --- CRUD: CREATE ---

/**
 * Crea un nuevo partido político.
 * @param {Object} partidoData - Datos del nuevo partido.
 * @returns {Promise<Object>} El partido recién creado.
 */
export const createPartido = async (partidoData) => {
    // Asegúrate de que los nombres de las propiedades coincidan con el DTO de tu Backend
    const response = await axios.post(API_BASE_URL, partidoData);
    return response.data;
};

// --- CRUD: UPDATE ---

/**
 * Actualiza un partido existente.
 * @param {number} id - ID del partido a actualizar.
 * @param {Object} partidoData - Datos del partido con las modificaciones.
 * @returns {Promise<Object>} El partido actualizado.
 */
export const updatePartido = async (id, partidoData) => {
    const response = await axios.put(`${API_BASE_URL}/${id}`, partidoData);
    return response.data;
};

// --- CRUD: DELETE ---

/**
 * Elimina un partido por su ID.
 * @param {number} id - ID del partido a eliminar.
 * @returns {Promise<void>}
 */
export const deletePartido = async (id) => {
    await axios.delete(`${API_BASE_URL}/${id}`);
};