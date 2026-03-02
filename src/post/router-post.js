'use strict';

import { Router } from 'express';

import {
  getPosts,
  getPostById,
  createPost,
  updatePost,
  changePostStatus
} from './controller-post.js';

import { validateJWT } from '../../middlewares/validator-post.js';

const router = Router();

/* =========================
   GET
========================= */
router.get('/', getPosts);
router.get('/:id', getPostById);

/* =========================
   POST
========================= */
router.post(
  '/',
  validateJWT,
  createPost
);

/* =========================
   PUT
========================= */
router.put(
  '/:id',
  validateJWT,
  updatePost
);

router.put(
  '/:id/activate',
  validateJWT,
  changePostStatus
);

router.put(
  '/:id/deactivate',
  validateJWT,
  changePostStatus
);

export default router;