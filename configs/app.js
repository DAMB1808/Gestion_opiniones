'use strict';

// Importaciones
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet'; // Seguridad adicional
import { corsOptions } from './cors-configuration.js';
import { dbConnection } from './db.js';

// Importación de rutas (Ajustadas al Laboratorio) 
import authRoutes from '../src/auth/auth.routes.js';
import postRoutes from '../src/post/post.routes.js';
import commentRoutes from '../src/comment/comment.routes.js';
import userRoutes from '../src/user/user.routes.js';

const BASE_URL = '/gestorOpiniones/v1'; // Ajustado al proyecto actual

// Configuración de los middlewares
const middlewares = (app) => {
    app.use(helmet()); // Protección de encabezados 
    app.use(express.urlencoded({ extended: false, limit: '10mb' }));
    app.use(express.json({ limit: '10mb' }));
    app.use(cors(corsOptions)); // Aplicación de tu configuración de CORS segura
    app.use(morgan('dev')); // Monitorización de peticiones
}

// Integración de las rutas del sistema 
const routes = (app) => {
    app.use(`${BASE_URL}/auth`, authRoutes);       // Login y Registro
    app.use(`${BASE_URL}/user`, userRoutes);       // Perfil (Editar, no eliminar)
    app.use(`${BASE_URL}/post`, postRoutes);       // Publicaciones (Título, Categoría, Texto)
    app.use(`${BASE_URL}/comment`, commentRoutes); // Comentarios
}

// Función para iniciar el servidor
export const initServer = async () => {
    const app = express(); // Creamos la instancia aquí para mayor claridad
    const PORT = process.env.PORT || 3001;

    try {
        await dbConnection(); // Esperamos a que la DB conecte antes de seguir
        middlewares(app);
        routes(app);
        
        // Ruta de salud/estado
        app.get(`${BASE_URL}/health`, (req, res) => { 
            res.status(200).json({
                status: 'ok',
                service: 'Gestor de Opiniones API',
                version: '1.0.0'
            });
        });

        app.listen(PORT, () => {
            console.log(`Servidor corriendo en el puerto ${PORT}`);
            console.log(`Base URL: http://localhost:${PORT}${BASE_URL}`);
        });

    } catch (error) {
        console.error('Error al iniciar el servidor:', error);
    }
}