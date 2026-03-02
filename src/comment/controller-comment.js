'use strict';

import Comment from './model-comment.js';

/* =========================
   GET COMMENTS (Paginado)
========================= */
export const getComments = async (req, res) => {
  try {
    const { page = 1, limit = 10, isActive = true } = req.query;

    const filter = { isActive };

    const comments = await Comment.find(filter)
      .populate('user', 'nombre email')
      .populate('evento', 'nombreEvento fecha')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Comment.countDocuments(filter);

    res.json({
      success: true,
      data: comments,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(total / limit),
        totalRecords: total
      }
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* =========================
   GET COMMENT BY ID
========================= */
export const getCommentById = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id)
      .populate('user', 'nombre email')
      .populate('evento', 'nombreEvento');

    if (!comment) {
      return res.status(404).json({ success: false });
    }

    res.json({ success: true, data: comment });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* =========================
   CREATE COMMENT
========================= */
export const createComment = async (req, res) => {
  try {
    const comment = new Comment({
      ...req.body,
      user: req.user.uid   // viene del JWT
    });

    await comment.save();

    res.status(201).json({
      success: true,
      data: comment
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* =========================
   UPDATE COMMENT
========================= */
export const updateComment = async (req, res) => {
  try {
    const comment = await Comment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!comment) {
      return res.status(404).json({ success: false });
    }

    res.json({ success: true, data: comment });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* =========================
   CHANGE COMMENT STATUS
========================= */
export const changeCommentStatus = async (req, res) => {
  try {
    const isActive = req.url.includes('/activate');

    const comment = await Comment.findByIdAndUpdate(
      req.params.id,
      { isActive },
      { new: true }
    );

    res.json({ success: true, data: comment });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};