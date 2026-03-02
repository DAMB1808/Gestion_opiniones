import { Router } from 'express';
import {
  register,
  login,
  getProfile
} from './auth-controller.js';

import {
  validateRegister,
  validateLogin
} from '../../middlewares/auth-validation.js';

import { validateJWT } from '../../middlewares/validator-auth.js';

const router = Router();

// REGISTER
router.post(
  '/register',
  validateRegister,
  register
);

// LOGIN
router.post(
  '/login',
  validateLogin,
  login
);

// GET PROFILE (requiere token)
router.get(
  '/me',
  validateJWT,
  getProfile
);

export default router;