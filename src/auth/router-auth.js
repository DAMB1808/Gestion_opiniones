import { Router } from 'express';
import {
  register,
  login,
  getProfile
} from './controller-auth.js';

// Importa los validadores correctos
import {
  validateRegisterUser,
  validateLoginUser
} from '../../middlewares/validator-auth.js';

// Importa el middleware JWT desde un archivo dedicado
import { validateJWT } from '../../middlewares/validate-jwt.js';

const router = Router();

// REGISTER
router.post('/register', validateRegisterUser, register);

// LOGIN
router.post('/login', validateLoginUser, login);

// GET PROFILE (requiere token)
router.get('/me', validateJWT, getProfile);

export default router;