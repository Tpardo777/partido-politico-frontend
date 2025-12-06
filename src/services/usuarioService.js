import axios from 'axios';
// Asegúrate de que esta importación sea correcta para obtener el token
import { getCurrentToken } from './authService'; 

const API_BASE_URL = 'http://localhost:8080/api/v1/usuarios'; 

/**
 * Función auxiliar para obtener el objeto de headers con el token JWT.
 */
const getAuthHeaders = () => {
    const token = getCurrentToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
};

// --- CRUD: READ (Requiere token) ---
export const getUsuarios = async () => {
    try {
        // Incluir el token en la petición
        const response = await axios.get(API_BASE_URL, { headers: getAuthHeaders() });
        return response.data;
    } catch (error) {
        throw error;
    }
};

// --- CRUD: READ (ById, Requiere token) ---
export const getUsuarioById = async (id) => {
    // Incluir el token en la petición
    const response = await axios.get(`${API_BASE_URL}/${id}`, { headers: getAuthHeaders() });
    return response.data;
};

// --- CRUD: CREATE (POST - SOLO SE DEBE HACER PÚBLICO O ESTO SERÁ UNA RUTA PROTEGIDA) ---
// La creación de un nuevo usuario (registro) no necesita token si es una ruta abierta de registro. 
// Si la estás protegiendo, también necesita token. Lo dejaremos sin token por si es un registro público:
export const createUsuario = async (userData) => {
    const response = await axios.post(API_BASE_URL, userData);
    return response.data;
};


// --- CRUD: UPDATE (PUT - ¡CORRECCIÓN CLAVE!) ---
/**
 * Actualiza un usuario existente, enviando el JWT para autorización.
 */
export const updateUsuario = async (id, userData) => {
    // Incluir el token en la petición
    const response = await axios.put(`${API_BASE_URL}/${id}`, userData, { headers: getAuthHeaders() });
    return response.data;
};

// --- CRUD: DELETE (¡CORRECCIÓN CLAVE!) ---
/**
 * Elimina un usuario por su ID, enviando el JWT para autorización.
 */
export const deleteUsuario = async (id) => {
    // Incluir el token en la petición
    await axios.delete(`${API_BASE_URL}/${id}`, { headers: getAuthHeaders() });
};