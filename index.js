'use strict';

import dotenv from 'dotenv';
import { initServer } from './configs/app.js';
dotenv.config();

console.log('Iniciando servidor');
initServer();