'use strict';

import { Router } from 'express';
import {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    changeUserStatus
} from './controller-user.js';

import { validateJWT } from '../../middlewares/validator-user.js';

const router = Router();

/* =========================
   GET
========================= */
router.get('/', validateJWT, getUsers);
router.get('/:id', validateJWT, getUserById);

/* =========================
   POST
========================= */
router.post('/', validateJWT, createUser);

/* =========================
   PUT
========================= */
router.put('/:id', validateJWT, updateUser);
router.put('/:id/activate', validateJWT, changeUserStatus);
router.put('/:id/deactivate', validateJWT, changeUserStatus);

export default router;