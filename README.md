Web application built with **vanilla JavaScript, HTML, and CSS** (no frameworks) to consume a .NET 10 REST API for managing Personas and Usuarios.

## � Project Origin

This repository was built based on the specifications provided in [UI_VANILLA_JS_PROMPT.md](UI_VANILLA_JS_PROMPT.md) and then complemented with functional fixes to ensure full compatibility with the backend API and improve user experience.

## �📋 Table of Contents

- [Features](#-features)
- [Prerequisites](#-prerequisites)
- [Project Structure](#-project-structure)
- [Installation & Setup](#-installation--setup)
- [Usage](#-usage)
- [API Endpoints](#-api-endpoints)
- [Test Credentials](#-test-credentials)
- [Technologies Used](#-technologies-used)
- [Screenshots](#-screenshots)

## ✨ Features

### 1. **Personas Management**
- ✅ View all registered personas in a responsive table
- ✅ Display computed fields: `fullName` and `fullIdentificationNumber`
- ✅ Add new personas through a validated form
- ✅ Automatic table refresh after adding a persona
- ✅ Data fetched from stored procedure endpoint

### 2. **Usuario Validation**
- ✅ Validate user credentials (username/password)
- ✅ Inline feedback messages (success/error)
- ✅ No login/logout system - just validation
- ✅ Clear visual feedback with color-coded messages

### 3. **UX Enhancements**
- ✅ Loading spinner while fetching data
- ✅ Toast notifications for better user feedback
- ✅ Smooth animations and transitions
- ✅ Date formatting (dd/mm/yyyy hh:mm)
- ✅ Form validation with visual feedback
- ✅ Responsive design (mobile-first)
- ✅ Disabled buttons during API requests

## 📦 Prerequisites

Before running this application, ensure you have:

1. **Modern Web Browser** (Chrome, Firefox, Safari, Edge)
   - JavaScript enabled
   - Support for ES6+ features

2. **.NET 10 API** running on `http://localhost:5241`
   - The API must be running and accessible

3. **Local Web Server** (optional but recommended)
   - Live Server (VS Code extension)
   - Python HTTP server
   - Node.js http-server
   - Any other local web server
   - Or just open the index.html file in your browser, it works almost all the times.

## 📁 Project Structure

```
TechnicalTestWTWFront/
│
├── index.html          # Main HTML structure
├── styles.css          # All application styles
├── app.js              # Application logic and API calls
└── README.md           # This file
```

### File Descriptions

- **`index.html`**: Contains the complete HTML structure with 3 main sections:
  1. Personas table (auto-loads on page load)
  2. Add persona form
  3. Usuario validation form

- **`styles.css`**: Modern, responsive CSS with:
  - CSS custom properties (variables)
  - Flexbox/Grid layouts
  - Smooth animations
  - Mobile-first responsive design

- **`app.js`**: JavaScript logic including:
  - Fetch API calls
  - Form validation
  - DOM manipulation
  - Toast notifications
  - Error handling

## 🚀 Installation & Setup

### Option 1: Using VS Code Live Server

1. Clone or download this repository
2. Open the project folder in VS Code
3. Install the "Live Server" extension if not already installed
4. Right-click on `index.html` and select "Open with Live Server"
5. The application will open in your default browser

### Option 2: Using Python HTTP Server

```bash
# Navigate to project directory
cd TechnicalTestWTWFront

# Python 3
python -m http.server 8080

# Open browser and navigate to:
# http://localhost:8080
```

### Option 3: Using Node.js http-server

```bash
# Install http-server globally (if not installed)
npm install -g http-server

# Navigate to project directory
cd TechnicalTestWTWFront

# Start server
http-server -p 8080

# Open browser and navigate to:
# http://localhost:8080
```

### Option 4: Direct File Opening (Not Recommended)

You can open `index.html` directly in your browser, but this may cause CORS issues with API requests.

## 💡 Usage

### 1. View Personas

- The table loads automatically when you open the application
- Displays: ID, Full Name, Full Identification Number, Email, and Creation Date
- Data is fetched from the stored procedure endpoint

### 2. Add New Persona

1. Scroll to the "Agregar Nueva Persona" section
2. Fill in all required fields:
   - **Nombres** (First Name)
   - **Apellidos** (Last Name)
   - **Número de Identificación** (Identification Number)
   - **Tipo de Identificación** (Identification Type: CC, TI, CE, Pasaporte)
   - **Email**
3. Click "Agregar Persona"
4. You'll see a success message and the table will refresh automatically

### 3. Validate Usuario

1. Scroll to the "Validar Usuario" section
2. Enter credentials:
   - **Usuario** (Username)
   - **Contraseña** (Password)
3. Click "Validar Usuario"
4. You'll see one of two messages:
   - ✅ **Success**: "Usuario debidamente registrado y contraseña correcta"
   - ❌ **Error**: "Usuario o contraseña incorrectos"

## 🔌 API Endpoints

The application consumes the following endpoints from the .NET 10 API:

### Base URL
```
http://localhost:5000/api
```

### Endpoints Used

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| `GET` | `/personas/creadas` | Get all personas (stored procedure in Back end) | N/A |
| `POST` | `/personas` | Create new persona | `{ firstName, lastName, identificationNumber, identificationType, email }` |
| `POST` | `/usuarios/login` | Validate user credentials | `{ username, password }` |

### Example Responses

#### GET /personas/creadas
```json
[
  {
    "id": 1,
    "firstName": "Daniel",
    "lastName": "Echeverri",
    "fullName": "Daniel Echeverri",
    "identificationNumber": "1088315344",
    "identificationType": "CC",
    "fullIdentificationNumber": "1088315344-CC",
    "email": "echeverri121@gmail.com",
    "createdDate": "2024-01-15T10:30:00Z"
  }
]
```

#### POST /personas
**Request:**
```json
{
  "firstName": "Juan",
  "lastName": "Pérez",
  "identificationNumber": "123456789",
  "identificationType": "CC",
  "email": "juan@example.com"
}
```

**Response (201 Created):**
```json
{
  "id": 2,
  "firstName": "Juan",
  "lastName": "Pérez",
  "fullName": "Juan Pérez",
  "identificationNumber": "123456789",
  "identificationType": "CC",
  "fullIdentificationNumber": "123456789-CC",
  "email": "juan@example.com",
  "createdDate": "2024-01-15T11:00:00Z"
}
```

#### POST /usuarios/login
**Request:**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "username": "admin",
  "password": "admin123",
  "createdDate": "2024-01-01T00:00:00Z"
}
```

**Response (401 Unauthorized):**
```json
{
  "message": "Incorrect user or password"
}
```

## 🔑 Test Credentials

### Usuario Validation
Use these credentials to test the usuario validation feature:

- **Username**: `admin`
- **Password**: `admin123`
or
- **Username**: `doublevpartners`
- **Password**: `doublev123`

### Default Persona in Database
The database should have at least one persona for testing:

- **Name**: Daniel Echeverri
- **Identification**: CC-1088315344
- **Email**: echeverri121@gmail.com

## 🛠 Technologies Used

- **HTML5**: Semantic markup with accessibility features
- **CSS3**: 
  - CSS Custom Properties (variables)
  - Flexbox & Grid
  - Animations & Transitions
  - Mobile-first responsive design
- **JavaScript ES6+**:
  - Fetch API for HTTP requests
  - Async/Await for asynchronous operations
  - DOM manipulation
  - Event handling
  - Form validation
- **Git**: Version control with descriptive commits

## 📱 Screenshots

### Desktop View
The application displays a clean, modern interface with:
- Header with gradient background
- Responsive table showing all personas
- Two forms below the table for adding personas and validating users

### Mobile View
- Fully responsive design
- Horizontal scroll for table on small screens
- Full-width buttons for better touch targets
- Optimized toast notifications

## 🧪 Testing the Application

### Test 1: Load Personas
1. Open the application
2. Verify that the table loads with existing personas
3. Check that dates are formatted correctly (dd/mm/yyyy hh:mm)

### Test 2: Add Persona
1. Fill in the "Agregar Nueva Persona" form
2. Try submitting with empty fields (should show validation error)
3. Fill all fields correctly and submit
4. Verify success message appears
5. Check that the table refreshes with the new persona

### Test 3: Validate Usuario
1. Fill in the "Validar Usuario" form with correct credentials
2. Verify success message: "Usuario debidamente registrado y contraseña correcta"
3. Fill in incorrect credentials
4. Verify error message: "Usuario o contraseña incorrectos"

### Test 4: Error Handling
1. Stop the .NET API
2. Try to load personas or submit forms
3. Verify that appropriate error messages are displayed

## 🐛 Troubleshooting

### Issue: Table shows "Error al cargar datos"
**Solution**: Ensure the .NET API is running on `http://localhost:5000` and CORS is properly configured.

### Issue: CORS Error in Browser Console
**Solution**: Verify that the API has CORS configured with `AllowAnyOrigin()` policy.

### Issue: Forms not submitting
**Solution**: Check browser console for JavaScript errors. Ensure all required fields are filled.

### Issue: Toast notifications not appearing
**Solution**: Check that the `toast-container` div exists in the HTML and CSS is properly loaded.

## 📝 Development Notes

- No external libraries or frameworks used (pure vanilla JavaScript)
- All code is well-commented for maintainability
- Modern ES6+ features used throughout
- Follows best practices for accessibility (ARIA labels, semantic HTML)
- Responsive design tested on multiple screen sizes

## 🤝 Contributing

This is a technical test project. For any questions or improvements, please contact the project maintainer.

## 📄 License

This project is for educational and evaluation purposes.

---

**Developed by**: Daniel Echeverri  
**Date**: January 2026  
**Technology Stack**: Vanilla JavaScript + HTML5 + CSS3
