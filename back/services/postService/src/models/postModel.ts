import mongoose from "mongoose";

const mediasSchema = new mongoose.Schema({
    pathMedia: {
        type: String,
        required: true
    },
    order: {
        type: Number,
        required: true
    }
});

const reportSchema = new mongoose.Schema({
    id_user: {
        type: Number,
        required: true
    },
    reason: {
        type: String,
        required: true
    }
});

const PostSchema = new mongoose.Schema({
    id_parent: {
        type: Number,
        required: false
    },
    id_user: {
        type: Number,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    tags: {
        type: [String],
        required: false
    },
    mentions: {
        type: [String],
        required: false
    },
    nbLike: {
        type: Number,
        required: false,
        default: 0
    },
    datePost: {
        type: Date,
        default: Date.now,
        required: true
    },
    dateLastModif: {
        type: Date,
        default: Date.now,
        required: false
    },
    isPublished: {
        type: Boolean,
        required: true,
    },
    medias: {
        type: [mediasSchema],
        required: false
    },
    reports: {
        type: [reportSchema],
        required: false
    }
});

const Post = mongoose.model('Post', PostSchema);

export default Post;