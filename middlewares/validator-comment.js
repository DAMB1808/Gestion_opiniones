import { body, param } from "express-validator";
import { checkValidators } from "./check-validation.js";

// Validación para crear un comentario
export const validateCreateComment = [
    body('userId')
        .notEmpty()
        .withMessage('El ID del usuario es requerido')
        .isMongoId()
        .withMessage('El ID del usuario debe ser un ObjectId válido de MongoDB'),

    body('postId')
        .notEmpty()
        .withMessage('El ID del post es requerido')
        .isMongoId()
        .withMessage('El ID del post debe ser un ObjectId válido de MongoDB'),

    body('content')
        .trim()
        .notEmpty()
        .withMessage('El contenido del comentario es requerido')
        .isLength({ min: 1, max: 500 })
        .withMessage('El comentario debe tener entre 1 y 500 caracteres'),

    checkValidators,
];

// Validación para actualizar un comentario
export const validateUpdateComment = [
    param('id')
        .isMongoId()
        .withMessage('ID del comentario debe ser un ObjectId válido de MongoDB'),

    body('content')
        .optional()
        .trim()
        .isLength({ min: 1, max: 500 })
        .withMessage('El comentario debe tener entre 1 y 500 caracteres'),

    checkValidators,
];

// Validación para cambiar estado (activar / desactivar)
export const validateCommentStatusChange = [
    param('id')
        .isMongoId()
        .withMessage('ID del comentario debe ser un ObjectId válido de MongoDB'),

    body('status')
        .notEmpty()
        .withMessage('El estado es requerido')
        .isIn(['ACTIVE', 'INACTIVE'])
        .withMessage('Estado no válido'),

    checkValidators,
];

// Validación para obtener un comentario por ID
export const validateGetCommentById = [
    param('id')
        .isMongoId()
        .withMessage('ID del comentario debe ser un ObjectId válido de MongoDB'),

    checkValidators,
];
