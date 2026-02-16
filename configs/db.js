'use strict';

import mongoose from 'mongoose';

export const dbConnection = async () => {
    try {
        mongoose.connection.on('error', () => {
            console.log('MongoDB | No se pudo conectar a MongoDB');
            mongoose.disconnect();
        });

        mongoose.connection.on('connecting', () => {
            console.log('MongoDB | Intentando conectar a MongoDB...');
        });

        mongoose.connection.on('connected', () => {
            console.log('MongoDB | Conectado a MongoDB');
        });

        mongoose.connection.on('open', () => {
            console.log('MongoDB | Conectado a la base de datos GESTOR-OPINIONES');
        });

        mongoose.connection.on('reconnected', () => {
            console.log('MongoDB | Reconectado a MongoDB');
        });
        
        mongoose.connection.on('disconnected', () => {
            console.log('MongoDB | Desconectado de MongoDB');
        });

        await mongoose.connect(process.env.URL_MONGODB, {
            serverSelectionTimeoutMS: 5000,
            maxPoolSize: 10,
        });

    } catch (error) {
        console.log(`Error al conectar la db: ${error}`);
        process.exit(1);
    }
};

const gracefulShutdown = async (signal) => {
    console.log(`\nMongoDB | Recibida señal ${signal}. Cerrando conexión...`);
    try {
        await mongoose.connection.close();
        console.log('MongoDB | Conexión cerrada exitosamente');
        process.exit(0); 
    } catch (error) {
        console.error('MongoDB | Error durante el cierre:', error.message);
        process.exit(1);
    }
};

process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));