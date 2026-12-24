// Importar Mongoose para gestionar la conexión con MongoDB
const mongoose = require('mongoose');

// Función para establecer la conexión con la base de datos
const conectarDB = async () => {
    try {
        const conexion = await mongoose.connect(
            process.env.MONGODB_URI
        );

        console.log('Conexión exitosa a MongoDB');
        console.log(`Base de datos: ${conexion.connection.name}`);

    } catch (error) {
        console.error('Error de conexión:', error.message);
        process.exit(1);
    }
};

// Exportar la función de conexión
module.exports = conectarDB;