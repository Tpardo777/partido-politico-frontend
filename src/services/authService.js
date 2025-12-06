import axios from 'axios';

// Define la URL base de tu API de autenticación en Spring Boot
const API_AUTH_URL = 'http://localhost:8080/auth'; 

/**
 * Intenta iniciar sesión y almacena el token JWT.
 * @param {string} email
 * @param {string} password
 * @returns {Promise<string>} El token JWT.
 */
export const login = async (email, password) => {
    try {
        // Llama al endpoint de login en tu Backend
        const response = await axios.post(`${API_AUTH_URL}/login`, { email, password });
        
        // Asume que el Backend devuelve un JSON con el token: { token: "..." }
        const { token } = response.data; 

        if (token) {
            // Almacena el token en el almacenamiento local (localStorage) 
            // para que sea accesible por PrivateRoute y otros servicios.
            localStorage.setItem('jwtToken', token);
            return token;
        }

    } catch (error) {
        // En caso de error (ej: 401/403 Credenciales inválidas), relanza el error
        throw error;
    }
};

/**
 * Cierra la sesión eliminando el token del almacenamiento local.
 */
export const logout = () => {
    localStorage.removeItem('jwtToken');
};

/**
 * Obtiene el token JWT del almacenamiento local para ser usado en los Headers (Bearer Token).
 */
export const getCurrentToken = () => {
    return localStorage.getItem('jwtToken');
};

/**
 * Verifica si el usuario está autenticado (solo revisa si existe un token).
 */
export const isAuthenticated = () => {
    return !!getCurrentToken();
};