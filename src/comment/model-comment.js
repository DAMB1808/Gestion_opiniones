'use strict';

import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema({
    contenido: {
        type: String,
        required: [true, 'El contenido del comentario es obligatorio'],
        trim: true,
        maxLength: [500, 'El comentario no puede exceder los 500 caracteres']
    },

    // Relación con usuario
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'El usuario es obligatorio']
    },

    // Relación con evento
    evento: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Evento',
        required: [true, 'El evento es obligatorio']
    },

    isActive: {
        type: Boolean,
        default: true
    }

}, {
    timestamps: true
});

/* =========================
   Índices para rendimiento
========================= */
commentSchema.index({ user: 1 });
commentSchema.index({ evento: 1 });
commentSchema.index({ isActive: 1 });
commentSchema.index({ createdAt: -1 });

export default mongoose.model('Comment', commentSchema);