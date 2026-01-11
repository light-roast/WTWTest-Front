// API Base URL
const API_BASE_URL = 'http://localhost:5000/api';

// DOM Elements
const personasTableBody = document.getElementById('personas-tbody');
const loadingIndicator = document.getElementById('loading');

/**
 * Load personas from the stored procedure endpoint
 * This function fetches all personas and displays them in the table
 */
async function loadPersonas() {
    try {
        // Show loading indicator
        showLoading(true);
        
        // Fetch personas from stored procedure endpoint
        const response = await fetch(`${API_BASE_URL}/personas/creadas`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const personas = await response.json();
        
        // Display personas in table
        displayPersonas(personas);
        
    } catch (error) {
        console.error('Error loading personas:', error);
        showError('No se pudieron cargar las personas. Verifique que la API esté funcionando.');
        personasTableBody.innerHTML = '<tr><td colspan="5" class="error-message">Error al cargar datos</td></tr>';
    } finally {
        showLoading(false);
    }
}

/**
 * Display personas in the table
 * @param {Array} personas - Array of persona objects
 */
function displayPersonas(personas) {
    // Clear table body
    personasTableBody.innerHTML = '';
    
    if (personas.length === 0) {
        personasTableBody.innerHTML = '<tr><td colspan="5" class="no-data">No hay personas registradas</td></tr>';
        return;
    }
    
    // Add each persona to the table
    personas.forEach(persona => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${persona.id}</td>
            <td>${persona.fullName}</td>
            <td>${persona.fullIdentificationNumber}</td>
            <td>${persona.email}</td>
            <td>${formatDate(persona.createdDate)}</td>
        `;
        personasTableBody.appendChild(row);
    });
}

/**
 * Format date to a readable format
 * @param {string} dateString - ISO date string
 * @returns {string} Formatted date string (dd/mm/yyyy hh:mm)
 */
function formatDate(dateString) {
    if (!dateString) return 'N/A';
    
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    
    return `${day}/${month}/${year} ${hours}:${minutes}`;
}

/**
 * Show or hide loading indicator
 * @param {boolean} show - Whether to show or hide the loading indicator
 */
function showLoading(show) {
    if (loadingIndicator) {
        loadingIndicator.style.display = show ? 'block' : 'none';
    }
}

/**
 * Show error message
 * @param {string} message - Error message to display
 */
function showError(message) {
    alert(message); // Will be replaced with toast notification in later commit
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Load personas automatically on page load
    loadPersonas();
});
