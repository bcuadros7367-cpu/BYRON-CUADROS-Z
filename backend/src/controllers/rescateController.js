// Importar Mongoose y el modelo Rescate
const mongoose = require('mongoose');
const Rescate = require('../models/Rescate');

// Seleccionar únicamente los campos permitidos
const obtenerCampos = (body) => {
    const campos = [
        'titulo',
        'descripcion',
        'categoria',
        'urgencia',
        'estado'
    ];

    const datos = {};

    for (const campo of campos) {
        if (Object.hasOwn(body, campo)) {
            datos[campo] = body[campo];
        }
    }

    return datos;
};

// Gestionar errores de validación y del servidor
const manejarError = (res, error) => {
    if (error.name === 'ValidationError') {
        return res.status(400).json({
            mensaje: 'Datos no válidos',
            errores: Object.values(error.errors)
                .map(e => e.message)
        });
    }

    console.error(error);

    return res.status(500).json({
        mensaje: 'Error interno del servidor'
    });
};

// 1. Obtener todos los rescates
const obtenerRescates = async (req, res) => {
    try {
        const rescates = await Rescate.find()
            .sort({ createdAt: -1 });

        res.status(200).json(rescates);

    } catch (error) {
        manejarError(res, error);
    }
};

// 2. Obtener un rescate mediante su ID
const obtenerRescatePorId = async (req, res) => {
    try {
        const { id } = req.params;

        // Validar el identificador
        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                mensaje: 'ID no válido'
            });
        }

        const rescate = await Rescate.findById(id);

        if (!rescate) {
            return res.status(404).json({
                mensaje: 'Rescate no encontrado'
            });
        }

        res.status(200).json(rescate);

    } catch (error) {
        manejarError(res, error);
    }
};

// 3. Registrar un nuevo rescate
const crearRescate = async (req, res) => {
    try {
        const datos = obtenerCampos(req.body || {});

        const nuevoRescate = new Rescate(datos);

        // Guardar el registro en MongoDB
        await nuevoRescate.save();

        res.status(201).json({
            mensaje: 'Rescate registrado correctamente',
            rescate: nuevoRescate
        });

    } catch (error) {
        manejarError(res, error);
    }
};

// 4. Actualizar los datos de un rescate
const actualizarRescate = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                mensaje: 'ID no válido'
            });
        }

        const datos = obtenerCampos(req.body || {});

        if (Object.keys(datos).length === 0) {
            return res.status(400).json({
                mensaje: 'No se enviaron campos para actualizar'
            });
        }

        // Actualizar y aplicar las validaciones del modelo
        const rescate = await Rescate.findByIdAndUpdate(
            id,
            { $set: datos },
            {
                returnDocument: 'after',
                runValidators: true
            }
        );

        if (!rescate) {
            return res.status(404).json({
                mensaje: 'Rescate no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Rescate actualizado correctamente',
            rescate
        });

    } catch (error) {
        manejarError(res, error);
    }
};

// 5. Eliminar un rescate
const eliminarRescate = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                mensaje: 'ID no válido'
            });
        }

        const rescate = await Rescate.findByIdAndDelete(id);

        if (!rescate) {
            return res.status(404).json({
                mensaje: 'Rescate no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Rescate eliminado correctamente',
            rescate
        });

    } catch (error) {
        manejarError(res, error);
    }
};

// Exportar las funciones del controlador
module.exports = {
    obtenerRescates,
    obtenerRescatePorId,
    crearRescate,
    actualizarRescate,
    eliminarRescate
};