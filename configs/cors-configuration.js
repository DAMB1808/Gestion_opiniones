'use strict';

import cors from 'cors';
import helmet from 'helmet';

export const configureSecurity = (app) => {
    // Helmet ayuda a proteger la app configurando varios encabezados HTTP de seguridad 
    app.use(helmet());
    const corsOptions = {
        origin: (origin, callback) => {
            // Permitimos peticiones sin origen (como Postman o herramientas de terminal)
            // O peticiones desde localhost (donde probarás tu backend)
            if (!origin || origin.includes('localhost') || origin.includes('127.0.0.1')) {
                callback(null, true);
            } else {
                callback(new Error('No permitido por CORS - Acceso denegado'));
            }
        },
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization'],
        credentials: true, // Permitir cookies o encabezados de autenticación si fuera necesario
        optionsSuccessStatus: 200
    };

    app.use(cors(corsOptions));
};