const mongoose = require('mongoose');
import { linkedUserSchema } from './postModel';

const LikesPostSchema = new mongoose.Schema({
    id_post: {
        type: String,
        required: false
    },
    likedBy: {
        type: linkedUserSchema,
        required: true
    }
});

// permet d'éviter les doublons afin de ne pas avoir plus d'un like par post et par utilisateur
LikesPostSchema.index({ userId: 1, postId: 1 }, { unique: true });

const LikesPost = mongoose.model('LikesPost', LikesPostSchema);

export default LikesPost;