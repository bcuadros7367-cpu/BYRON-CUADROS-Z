// Importar Express
const express = require('express');

// Crear el enrutador
const router = express.Router();

// Importar las funciones del controlador
const {
    obtenerRescates,
    obtenerRescatePorId,
    crearRescate,
    actualizarRescate,
    eliminarRescate
} = require('../controllers/rescateController');

// Definir las rutas de la API REST

// Listar todos los rescates
router.get('/', obtenerRescates);

// Buscar un rescate mediante su ID
router.get('/:id', obtenerRescatePorId);

// Registrar un nuevo rescate
router.post('/', crearRescate);

// Actualizar un rescate existente
router.put('/:id', actualizarRescate);

// Eliminar un rescate
router.delete('/:id', eliminarRescate);

// Exportar las rutas
module.exports = router;