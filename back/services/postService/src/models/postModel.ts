import mongoose from "mongoose";
export { linkedUserSchema };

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
    id_authentication: {
        type: Number,
        required: true
    },
    reason: {
        type: String,
        required: true
    }
});

const linkedUserSchema = new mongoose.Schema({
    id_authentication: {
        type: Number,
        required: true
    },
    at: {
        type: String,
        required: true
    },
    pathProfilPicture: {
        type: String,
        required: false
    },
    pseudo: {
        type: String,
        required: true
    },
}); 

const PostSchema = new mongoose.Schema({
    id_parent: {
        type: String,
        required: false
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
    creator: {
        type: linkedUserSchema,
        required: true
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