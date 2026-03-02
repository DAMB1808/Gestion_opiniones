import { body } from "express-validator";
import { checkValidators } from "./check-validation.js";

// Validaciones para crear un post
export const validateCreatePost = [
    body('title')
        .trim()
        .notEmpty()
        .withMessage('El título es requerido')
        .isLength({ min: 5, max: 150 })
        .withMessage('El título debe tener entre 5 y 150 caracteres'),

    body('content')
        .trim()
        .notEmpty()
        .withMessage('El contenido es requerido')
        .isLength({ min: 20 })
        .withMessage('El contenido debe tener al menos 20 caracteres'),

    body('authorId')
        .notEmpty()
        .withMessage('El ID del autor es requerido')
        .isMongoId()
        .withMessage('El ID del autor debe ser un ObjectId válido de MongoDB'),

    body('tags')
        .optional()
        .isArray()
        .withMessage('Las etiquetas deben ser un arreglo de strings'),

    body('tags.*')
        .optional()
        .isString()
        .withMessage('Cada etiqueta debe ser un string'),

    checkValidators,
];

// Validaciones para actualizar un post
export const validateUpdatePost = [
    body('title')
        .optional()
        .trim()
        .isLength({ min: 5, max: 150 })
        .withMessage('El título debe tener entre 5 y 150 caracteres'),

    body('content')
        .optional()
        .trim()
        .isLength({ min: 20 })
        .withMessage('El contenido debe tener al menos 20 caracteres'),

    body('tags')
        .optional()
        .isArray()
        .withMessage('Las etiquetas deben ser un arreglo de strings'),

    body('tags.*')
        .optional()
        .isString()
        .withMessage('Cada etiqueta debe ser un string'),

    checkValidators,
];