'use strict';

import { Router } from 'express';

import {
  getComments,
  getCommentById,
  createComment,
  updateComment,
  changeCommentStatus
} from './controller-comment.js';

import { validateJWT } from '../../middlewares/validator-comment.js';

const router = Router();

/* =========================
   GET
========================= */
router.get('/', getComments);

router.get('/:id', getCommentById);

/* =========================
   POST
========================= */
router.post(
  '/',
  validateJWT, // solo usuarios autenticados pueden comentar
  createComment
);

/* =========================
   PUT
========================= */
router.put(
  '/:id',
  validateJWT,
  updateComment
);

router.put(
  '/:id/activate',
  validateJWT,
  changeCommentStatus
);

router.put(
  '/:id/deactivate',
  validateJWT,
  changeCommentStatus
);

export default router;