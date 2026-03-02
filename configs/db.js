'use strict';

import mongoose from 'mongoose';

export const dbConnection = async () => {
  const mongoUri = process.env.MONGODB_URI; // ⚡ asegúrate que tu .env tenga MONGODB_URI
  if (!mongoUri) {
    console.error('MongoDB | ERROR: No se encontró MONGODB_URI en el .env');
    process.exit(1);
  }

  // Eventos de conexión
  mongoose.connection.on('error', (err) => {
    console.error('MongoDB | Error de conexión:', err);
  });

  mongoose.connection.on('connecting', () => {
    console.log('MongoDB | Intentando conectar...');
  });

  mongoose.connection.on('connected', () => {
    console.log('MongoDB | Conectado correctamente');
  });

  mongoose.connection.on('open', () => {
    console.log('MongoDB | Base de datos lista: GESTOR-OPINIONES');
  });

  mongoose.connection.on('reconnected', () => {
    console.log('MongoDB | Reconectado a la base de datos');
  });

  mongoose.connection.on('disconnected', () => {
    console.log('MongoDB | Desconectado de la base de datos');
  });

  try {
  await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 5000,
    maxPoolSize: 10,
  });
  } catch (error) {
    console.error('MongoDB | Error al conectar la base de datos:', error);
    process.exit(1);
  }
};

// Cierre de conexión seguro
const gracefulShutdown = async (signal) => {
  console.log(`\nMongoDB | Recibida señal ${signal}. Cerrando conexión...`);
  try {
    await mongoose.connection.close();
    console.log('MongoDB | Conexión cerrada exitosamente');
    process.exit(0);
  } catch (error) {
    console.error('MongoDB | Error durante el cierre:', error);
    process.exit(1);
  }
};

process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));