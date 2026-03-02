'use strict';

import User from './model-auth.js';
import jwt from 'jsonwebtoken';

/* =========================
   Generar JWT
========================= */
const generateJWT = (user) => {
  return jwt.sign(
    { uid: user._id, role: user.role },
    process.env.SECRET_KEY,
    { expiresIn: '4h' }
  );
};

/* =========================
   REGISTER
========================= */
export const register = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({
        success: false,
        message: 'El correo ya está registrado'
      });
    }

    const user = new User({ nombre, email, password });
    await user.save();

    const token = generateJWT(user);

    res.status(201).json({
      success: true,
      data: {
        user,
        token
      }
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* =========================
   LOGIN
========================= */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email, isActive: true });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Credenciales incorrectas'
      });
    }

    const validPassword = await user.comparePassword(password);
    if (!validPassword) {
      return res.status(400).json({
        success: false,
        message: 'Credenciales incorrectas'
      });
    }

    const token = generateJWT(user);

    res.json({
      success: true,
      data: {
        user,
        token
      }
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* =========================
   GET PROFILE
========================= */
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.uid);

    res.json({
      success: true,
      data: user
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};