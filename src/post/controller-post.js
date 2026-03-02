'use strict';

import Post from './model-post.js';

/* =========================
   GET POSTS (Paginado)
========================= */
export const getPosts = async (req, res) => {
  try {
    const { page = 1, limit = 10, isActive = true } = req.query;

    const filter = { isActive };

    const posts = await Post.find(filter)
      .populate('user', 'nombre email')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Post.countDocuments(filter);

    res.json({
      success: true,
      data: posts,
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
   GET POST BY ID
========================= */
export const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('user', 'nombre email');

    if (!post) return res.status(404).json({ success: false });

    res.json({ success: true, data: post });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* =========================
   CREATE POST
========================= */
export const createPost = async (req, res) => {
  try {
    const post = new Post({
      ...req.body,
      user: req.user.uid // viene del JWT
    });

    await post.save();

    res.status(201).json({
      success: true,
      data: post
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* =========================
   UPDATE POST
========================= */
export const updatePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!post) return res.status(404).json({ success: false });

    res.json({ success: true, data: post });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* =========================
   CHANGE POST STATUS
========================= */
export const changePostStatus = async (req, res) => {
  try {
    const isActive = req.url.includes('/activate');

    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { isActive },
      { new: true }
    );

    res.json({ success: true, data: post });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};