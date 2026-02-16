import { body, param } from "express-validator";
import { checkValidators } from "./check-validation.js";

// Validaciones para registro de usuario
export const validateRegisterUser = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('El nombre es requerido')
        .isLength({ min: 2, max: 100 })
        .withMessage('El nombre debe tener entre 2 y 100 caracteres'),

    body('email')
        .trim()
        .notEmpty()
        .withMessage('El email es requerido')
        .isEmail()
        .withMessage('Debe ser un email válido'),

    body('password')
        .notEmpty()
        .withMessage('La contraseña es requerida')
        .isLength({ min: 6 })
        .withMessage('La contraseña debe tener al menos 6 caracteres'),

    checkValidators,
];

// Validaciones para login
export const validateLoginUser = [
    body('email')
        .trim()
        .notEmpty()
        .withMessage('El email es requerido')
        .isEmail()
        .withMessage('Debe ser un email válido'),

    body('password')
        .notEmpty()
        .withMessage('La contraseña es requerida'),

    checkValidators,
];

// Validaciones para cambio de contraseña
export const validateChangePassword = [
    body('oldPassword')
        .notEmpty()
        .withMessage('La contraseña actual es requerida'),

    body('newPassword')
        .notEmpty()
        .withMessage('La nueva contraseña es requerida')
        .isLength({ min: 6 })
        .withMessage('La nueva contraseña debe tener al menos 6 caracteres'),

    checkValidators,
];

// Validación para obtener usuario por ID (ej: token o perfil)
export const validateGetUserById = [
    param('id')
        .isMongoId()
        .withMessage('ID debe ser un ObjectId válido de MongoDB'),

    checkValidators,
];