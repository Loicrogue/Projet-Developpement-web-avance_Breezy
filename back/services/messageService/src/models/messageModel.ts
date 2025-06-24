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

const MessageSchema = new mongoose.Schema({
    id_conversation: {
        type: String,
        required: true
    },
    content: {
        type: [String],
        required: true
    },
    medias: {
        type: [mediasSchema],
        required: false
    },
    dateMessage: {
        type: Date,
        default: Date.now,
        required: true
    },
    dateLastModif: {
        type: Date,
        default: Date.now,
        required: false
    },
    id_user: {
        type: String,
        required: true
    },
})

const Message = mongoose.model('Message', MessageSchema);

export default Message;