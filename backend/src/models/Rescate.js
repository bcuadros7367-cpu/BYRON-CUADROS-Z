// Importar Mongoose
const mongoose = require('mongoose');

// Definir el esquema de los rescates
const rescateSchema = new mongoose.Schema({

    // Título del caso de rescate
    titulo: {
        type: String,
        required: [true, 'El título es obligatorio'],
        trim: true
    },

    // Descripción del animal y su situación
    descripcion: {
        type: String,
        required: [true, 'La descripción es obligatoria'],
        trim: true
    },

    // Clasificación del animal
    categoria: {
        type: String,
        required: [true, 'La categoría es obligatoria'],
        enum: {
            values: ['Perro', 'Gato', 'Silvestre'],
            message: 'Categoría no válida'
        }
    },

    // Nivel de urgencia del rescate
    urgencia: {
        type: String,
        required: [true, 'La urgencia es obligatoria'],
        enum: {
            values: ['Alta', 'Media', 'Baja'],
            message: 'Nivel de urgencia no válido'
        }
    },

    // Estado actual del animal
    estado: {
        type: String,
        required: true,
        enum: {
            values: [
                'Rescatado',
                'En Tratamiento',
                'En Adopción',
                'Adoptado'
            ],
            message: 'Estado no válido'
        },
        default: 'Rescatado'
    }

}, {
    // Registrar fechas de creación y actualización
    timestamps: true,

    // Desactivar el campo de versión
    versionKey: false,

    // Especificar la colección de MongoDB
    collection: 'rescates'
});

// Crear y exportar el modelo
module.exports = mongoose.model('Rescate', rescateSchema);