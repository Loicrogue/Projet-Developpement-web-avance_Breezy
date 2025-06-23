const mongoose = require('mongoose');

const LikesPostSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  postId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// permet d'éviter les doublons afin de ne pas avoir plus d'un like par post et par utilisateur
LikesPostSchema.index({ userId: 1, postId: 1 }, { unique: true });

const LikesPost = mongoose.model('LikesPost', LikesPostSchema);

export default LikesPost;