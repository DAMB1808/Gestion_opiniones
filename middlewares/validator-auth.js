import { body } from "express-validator";
import { checkValidators } from "./check-validation.js";

// Validación para registro de usuario (POST /auth/register)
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

// Validación para login de usuario (POST /auth/login)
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

// Validación para cambio de contraseña (POST /auth/change-password)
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

// Validación para olvidar contraseña / solicitar reset (POST /auth/forgot-password)
export const validateForgotPassword = [
    body('email')
        .trim()
        .notEmpty()
        .withMessage('El email es requerido')
        .isEmail()
        .withMessage('Debe ser un email válido'),

    checkValidators,
];

// Validación para resetear contraseña (POST /auth/reset-password)
export const validateResetPassword = [
    body('token')
        .notEmpty()
        .withMessage('El token de recuperación es requerido'),

    body('newPassword')
        .notEmpty()
        .withMessage('La nueva contraseña es requerida')
        .isLength({ min: 6 })
        .withMessage('La nueva contraseña debe tener al menos 6 caracteres'),

    checkValidators,
];