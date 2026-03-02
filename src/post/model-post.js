'use strict';

import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: [true, 'El título es obligatorio'],
        trim: true,
        maxLength: [150, 'El título no puede exceder los 150 caracteres']
    },

    contenido: {
        type: String,
        required: [true, 'El contenido es obligatorio'],
        trim: true
    },

    // Relación con usuario (autor)
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'El usuario es obligatorio']
    },

    isActive: {
        type: Boolean,
        default: true
    }

}, {
    timestamps: true
});

/* =========================
   Índices
========================= */
postSchema.index({ titulo: 1 });
postSchema.index({ user: 1 });
postSchema.index({ isActive: 1 });
postSchema.index({ createdAt: -1 });

export default mongoose.model('Post', postSchema);