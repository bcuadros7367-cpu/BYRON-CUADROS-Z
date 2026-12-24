// Cargar las variables de entorno
require('dotenv').config();

// Importar dependencias
const express = require('express');
const cors = require('cors');
const conectarDB = require('./config/database');

// Importar las rutas de rescates
const rescateRoutes = require('./routes/rescateRoutes');

// Inicializar la aplicación Express
const app = express();

// Configuración de middlewares
// Permitir conexiones desde el frontend local y de producción
const origenesPermitidos = [
    'http://localhost:4200',
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: origenesPermitidos
}));
app.use(express.json());

// Configurar el puerto del servidor
const PORT = process.env.PORT || 3000;

// Ruta principal de comprobación
app.get('/', (req, res) => {
    res.status(200).json({
        mensaje: 'Sistema de Control de Rescate de Animales',
        estado: 'Servidor funcionando correctamente',
        version: '1.0.0'
    });
});

// Registrar las rutas de la API REST
app.use('/rescates', rescateRoutes);

// Gestionar rutas inexistentes
app.use((req, res) => {
    res.status(404).json({
        mensaje: 'Ruta no encontrada'
    });
});

// Iniciar el servidor después de conectar con MongoDB
const iniciarServidor = async () => {
    await conectarDB();

    app.listen(PORT, () => {
        console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
    });
};

// Ejecutar el servidor
iniciarServidor();