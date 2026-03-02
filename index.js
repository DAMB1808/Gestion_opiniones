'use strict';

import dotenv from 'dotenv';
dotenv.config(); 

import { initServer } from './configs/app.js';

console.log('MONGODB_URI =', process.env.MONGODB_URI);
console.log('Iniciando servidor');
initServer();