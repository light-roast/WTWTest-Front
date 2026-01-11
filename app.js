// API Base URL
const API_BASE_URL = 'http://localhost:5241/api';

// DOM Elements
const personasTableBody = document.getElementById('personas-tbody');
const loadingIndicator = document.getElementById('loading');
const personaForm = document.getElementById('persona-form');
const personaMessage = document.getElementById('persona-message');
const usuarioForm = document.getElementById('usuario-form');
const usuarioMessage = document.getElementById('usuario-message');

/**
 * Load personas from the stored procedure endpoint
 * This function fetches all personas and displays them in the table
 */
async function loadPersonas() {
    try {
        // Show loading indicator
        showLoading(true);
        
        // Fetch personas from stored procedure endpoint
        const response = await fetch(`${API_BASE_URL}/personas/created`);
        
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
            <td data-label="ID">${persona.id}</td>
            <td data-label="Nombre Completo">${persona.fullName}</td>
            <td data-label="Identificación">${persona.fullIdentificationNumber}</td>
            <td data-label="Email">${persona.email}</td>
            <td data-label="Fecha de Creación">${formatDate(persona.createdDate)}</td>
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
    showToast(message, 'error');
}

/**
 * Show toast notification
 * @param {string} message - Message to display
 * @param {string} type - Type of notification ('success' or 'error')
 */
function showToast(message, type = 'success') {
    const toastContainer = document.getElementById('toast-container');
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    // Add icon based on type
    const icon = type === 'success' ? '✅' : '❌';
    
    toast.innerHTML = `
        <span class="toast-icon">${icon}</span>
        <span class="toast-message">${message}</span>
    `;
    
    // Add toast to container
    toastContainer.appendChild(toast);
    
    // Remove toast after 5 seconds
    setTimeout(() => {
        toast.style.animation = 'toastSlideOut 0.3s ease';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 5000);
}

/**
 * Handle persona form submission
 * @param {Event} event - Form submit event
 */
async function handlePersonaFormSubmit(event) {
    event.preventDefault();
    
    // Get form data
    const formData = {
        firstName: document.getElementById('firstName').value.trim(),
        lastName: document.getElementById('lastName').value.trim(),
        identificationNumber: document.getElementById('identificationNumber').value.trim(),
        identificationType: document.getElementById('identificationType').value,
        email: document.getElementById('email').value.trim()
    };
    
    // Validate form data
    if (!validatePersonaForm(formData)) {
        return;
    }
    
    try {
        // Disable submit button
        const submitButton = personaForm.querySelector('button[type="submit"]');
        submitButton.disabled = true;
        submitButton.textContent = 'Agregando...';
        
        // Send POST request
        const response = await fetch(`${API_BASE_URL}/personas`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({ message: 'Error desconocido' }));
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
        
        const newPersona = await response.json();
        
        // Show success message
        showMessage(personaMessage, '✅ Persona agregada exitosamente', 'success');
        
        // Clear form
        personaForm.reset();
        
        // Reload personas table
        await loadPersonas();
        
    } catch (error) {
        console.error('Error creating persona:', error);
        showMessage(personaMessage, `❌ Error al agregar persona: ${error.message}`, 'error');
    } finally {
        // Re-enable submit button
        const submitButton = personaForm.querySelector('button[type="submit"]');
        submitButton.disabled = false;
        submitButton.textContent = 'Agregar Persona';
    }
}

/**
 * Validate persona form data
 * @param {Object} formData - Form data object
 * @returns {boolean} True if valid, false otherwise
 */
function validatePersonaForm(formData) {
    // Check all required fields
    if (!formData.firstName || !formData.lastName || !formData.identificationNumber || 
        !formData.identificationType || !formData.email) {
        showMessage(personaMessage, '❌ Todos los campos son obligatorios', 'error');
        return false;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        showMessage(personaMessage, '❌ El formato del email no es válido', 'error');
        return false;
    }
    
    // Validate lengths
    if (formData.firstName.length > 100) {
        showMessage(personaMessage, '❌ El nombre no puede exceder 100 caracteres', 'error');
        return false;
    }
    
    if (formData.lastName.length > 100) {
        showMessage(personaMessage, '❌ El apellido no puede exceder 100 caracteres', 'error');
        return false;
    }
    
    if (formData.identificationNumber.length > 50) {
        showMessage(personaMessage, '❌ El número de identificación no puede exceder 50 caracteres', 'error');
        return false;
    }
    
    return true;
}

/**
 * Show message to user
 * @param {HTMLElement} element - Element to show message in
 * @param {string} message - Message to display
 * @param {string} type - Message type ('success' or 'error')
 */
function showMessage(element, message, type) {
    // Show inline message
    element.textContent = message;
    element.className = `message ${type}`;
    element.style.display = 'block';
    
    // Also show toast notification for better visibility
    showToast(message, type);
    
    // Hide inline message after 5 seconds
    setTimeout(() => {
        element.style.display = 'none';
    }, 5000);
}

/**
 * Handle usuario validation form submission
 * @param {Event} event - Form submit event
 */
async function handleUsuarioFormSubmit(event) {
    event.preventDefault();
    
    // Get form data
    const formData = {
        username: document.getElementById('username').value.trim(),
        password: document.getElementById('password').value
    };
    
    // Validate form data
    if (!formData.username || !formData.password) {
        showMessage(usuarioMessage, '❌ Usuario y contraseña son obligatorios', 'error');
        return;
    }
    
    try {
        // Disable submit button
        const submitButton = usuarioForm.querySelector('button[type="submit"]');
        submitButton.disabled = true;
        submitButton.textContent = 'Validando...';
        
        // Send POST request to login endpoint
        const response = await fetch(`${API_BASE_URL}/usuarios/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        if (response.ok) {
            // Success - credentials are correct
            const userData = await response.json();
            showMessage(usuarioMessage, '✅ Usuario debidamente registrado y contraseña correcta', 'success');
            
            // Clear form
            usuarioForm.reset();
            
        } else if (response.status === 401) {
            // Unauthorized - incorrect credentials
            showMessage(usuarioMessage, '❌ Usuario o contraseña incorrectos', 'error');
            
        } else {
            // Other error
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
    } catch (error) {
        console.error('Error validating usuario:', error);
        showMessage(usuarioMessage, '❌ Error al validar usuario. Verifique que la API esté funcionando.', 'error');
    } finally {
        // Re-enable submit button
        const submitButton = usuarioForm.querySelector('button[type="submit"]');
        submitButton.disabled = false;
        submitButton.textContent = 'Validar Usuario';
    }
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Load personas automatically on page load
    loadPersonas();
    
    // Setup form event listeners
    personaForm.addEventListener('submit', handlePersonaFormSubmit);
    usuarioForm.addEventListener('submit', handleUsuarioFormSubmit);
});
