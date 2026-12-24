// Importar Mongoose
const mongoose = require('mongoose');

// Definir el esquema de los rescates
const rescateSchema = new mongoose.Schema({

    // Título del expediente
    titulo: {
        type: String,
        required: [true, 'El título es obligatorio'],
        trim: true,
        minLength: [5, 'El título debe tener al menos 5 caracteres'],
        maxLength: [150, 'El título no puede superar los 150 caracteres']
    },

    // Descripción del rescate
    descripcion: {
        type: String,
        required: [true, 'La descripción es obligatoria'],
        trim: true,
        minLength: [10, 'La descripción debe tener al menos 10 caracteres'],
        maxLength: [1500, 'La descripción no puede superar los 1500 caracteres']
    },

    // Categorías permitidas
    categoria: {
        type: String,
        required: [true, 'La categoría es obligatoria'],
        enum: {
            values: ['Perro', 'Gato', 'Silvestre'],
            message: 'Categoría no válida'
        }
    },

    // Niveles de urgencia permitidos
    urgencia: {
        type: String,
        required: [true, 'La urgencia es obligatoria'],
        enum: {
            values: ['Alta', 'Media', 'Baja'],
            message: 'Nivel de urgencia no válido'
        }
    },

    // Estados permitidos del expediente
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
    timestamps: true,
    versionKey: false,
    collection: 'rescates'
});

// Exportar el modelo
module.exports = mongoose.model('Rescate', rescateSchema);